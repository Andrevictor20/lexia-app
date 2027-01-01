#!/usr/bin/env node
// Prova local da atualização automática (0.2.1), sem publicar nada:
// sobe a partir de um servidor local servindo o app web exportado e um
// pacote simulado em /pacote, abre com ?pacote=<url> e confere que o
// app baixa só manifest + lei alterada, aplica, mostra antes/depois
// no Diário, persiste ao recarregar e abre offline sem o pacote.
//
// Uso:
//   python3 pipeline/simular_pacote.py --saida /tmp/pacote-simulado
//   python3 pipeline/publicar.py --data-dir /tmp/pacote-simulado \
//       --saida /tmp/lexia-prova/pacote --anterior data
//   (servir /tmp/lexia-prova com app web + pacote/ na porta 8942)
//   PW_PATH=~/workspace/toolchain/pw/node_modules/playwright-core \
//     node scripts/prova-atualizacao.mjs
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const pwPath = process.env.PW_PATH;
if (!pwPath) throw new Error("defina PW_PATH para o playwright-core local");
const { chromium } = await import(`file://${join(pwPath, "index.mjs")}`);

const base = process.env.PROVA_URL || "http://lexia.local";
const chrome = process.env.CHROME_PATH || "/opt/meta-chromium/chrome";
const saida = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "screenshots-0.2.1");
mkdirSync(saida, { recursive: true });

const browser = await chromium.launch({ executablePath: chrome, args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
// O Chromium sandboxado não alcança o localhost do host: a rota
// intercepta e serve os arquivos locais (app exportado + pacote
// simulado) como um servidor estático faria. O caminho de rede do
// app (fetch manifest -> baixa só a lei alterada) é exercitado igual.
const raizProva = process.env.PROVA_DIR || "/tmp/lexia-prova";
const tipos = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".ico": "image/x-icon", ".ttf": "font/ttf" };
await page.route("http://lexia.local/**", async (route) => {
  const caminho = new URL(route.request().url()).pathname;
  const arquivo = join(raizProva, caminho === "/" ? "index.html" : caminho);
  if (!existsSync(arquivo)) return route.fulfill({ status: 404, body: "não encontrado" });
  const ext = arquivo.slice(arquivo.lastIndexOf("."));
  return route.fulfill({ status: 200, contentType: tipos[ext] || "application/octet-stream", body: readFileSync(arquivo) });
});
const pedidosPacote = [];
const erros = [];
page.on("request", (r) => {
  const url = r.url();
  if (url.includes("/pacote/")) pedidosPacote.push(url.split("/pacote/")[1]);
});
page.on("pageerror", (e) => erros.push(String(e)));

await page.goto(`${base}/?pacote=${base}/pacote`, { waitUntil: "networkidle" });
await page.getByText("artigo mudou").waitFor({ timeout: 20000 });
console.log("pedidos ao pacote:", pedidosPacote.join(", "));
if (JSON.stringify(pedidosPacote) !== JSON.stringify(["manifest.json", "leis/cdc.json"]))
  throw new Error(`baixou além do alterado: ${pedidosPacote}`);

await page.screenshot({ path: join(saida, "01-inicio.png") });
await page.getByText("artigo mudou").scrollIntoViewIfNeeded();
await page.getByText("artigo mudou").click();
await page.getByText("redação simulada").waitFor({ timeout: 10000 });
await page.getByText("Antes", { exact: true }).scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await page.screenshot({ path: join(saida, "09-antes-depois.png") });
console.log("antes/depois visível no Diário");

// Persistência: recarrega sem parâmetro e a atualização continua.
await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.getByText("artigo mudou").waitFor({ timeout: 20000 });
console.log("persistiu ao recarregar");

// Offline/sem pacote: URL morta não bloqueia nem apaga o pacote atual.
await page.goto(`${base}/?pacote=http://127.0.0.1:9/pacote`, { waitUntil: "networkidle" });
await page.getByText("O que você precisa").waitFor({ timeout: 20000 });
console.log("abriu sem rede do pacote, sem tela de erro");

for (const [aba, arquivo] of [
  ["Leis", "02-leis.png"], ["Estudar", "03-estudar.png"], ["Salvos", "04-salvos.png"],
]) {
  await page.getByText(aba, { exact: true }).last().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(saida, arquivo) });
}
await page.getByText("Início", { exact: true }).last().click();
await page.waitForTimeout(700);
const busca = page.getByPlaceholder(/Situação/);
await busca.fill("educacao");
await page.waitForTimeout(700);
await page.screenshot({ path: join(saida, "05-busca.png") });
await page.getByText(/Art\. 6/).first().click();
await page.waitForTimeout(900);
await page.screenshot({ path: join(saida, "06-leitor.png") });

await page.getByLabel("Perguntar à IA sobre esta tela").click();
await page.waitForTimeout(900);
await page.screenshot({ path: join(saida, "07-spark.png") });
await page.getByLabel("Fechar folha da IA").click();
await page.waitForTimeout(600);
await page.goBack().catch(() => {});
await page.getByLabel(/Fase de teste/).click().catch(async () => {
  await page.getByText("TESTE · TUDO LIBERADO").click();
});
await page.waitForTimeout(900);
await page.screenshot({ path: join(saida, "08-plano.png") });

if (erros.length) throw new Error(`erros de página: ${erros.join(" | ")}`);
await browser.close();
console.log("PROVA OK");
