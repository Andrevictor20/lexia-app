#!/usr/bin/env python3
"""Gera o ícone da Lexia e todos os derivados (logo nova, 2027-01-02).

Identidade "margem L§" (mesma geometria de
src/componentes/LogoLexia.tsx, viewBox 100×100): haste com braço
superior = L de Lexia e margem/colchete do artigo; curva do §
desenhada (não glyph de fonte), gancho superior menor e inferior
maior; pé do L = marca-texto amarelo estrutural; terminal superior
dourado no lugar do ponto solto da logo anterior (§ creme de fonte
serifada + faixa + ponto, genérica). Fundo marinho chapado, sem
gradiente decorativo (P3 da skill aprendizagem_design_motion).

Uso: python3 scripts/gerar-icone.py   (precisa de Pillow e node_modules)
Saídas: assets/icon.png (1024), adaptive-icon.png (1024, foreground
transparente na zona segura), splash-icon.png (1024), favicon.png
(96) e, no android/ nativo, mipmaps ic_launcher/ic_launcher_round
(48–192), ic_launcher_foreground (108–432) e splashscreen_logo
(288–1152) — todos os tamanhos que Expo/Android exigem, para o
build direto (sem prebuild) já sair com a logo nova.
"""
import os
from PIL import Image, ImageDraw, ImageFont

EXPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INTER_XB = f"{EXPO}/node_modules/@expo-google-fonts/inter/Inter_800ExtraBold.ttf"

MARINHO = (11, 36, 71)        # #0b2447, tile do tema claro
TINTA = (11, 30, 58)          # #0b1e3a
CREME = (247, 242, 230)       # #f7f2e6
MARCA = (255, 228, 92)        # #ffe45c, marca-texto
DOURADO = (201, 161, 59)      # #c9a13b, terminal da curva
DOURADO_TINTA = (122, 92, 29)  # #7a5c1d, "ia" do wordmark claro

# Curva do §: mesmos segmentos cúbicos do LogoLexia.tsx.
CURVA = [
    ((70, 31), (67, 22), (56, 19.5), (49, 24.5)),
    ((49, 24.5), (42, 29.5), (43, 37), (51, 41)),
    ((51, 41), (60, 45), (69, 48), (68.5, 57)),
    ((68.5, 57), (68, 66), (57, 70), (48.5, 65.5)),
    ((48.5, 65.5), (43, 62.5), (42, 56), (46, 52)),
]
TERMINAL = [((70, 31), (69.6, 29), (69, 27.6), (68.2, 26.4))]


def _cubic(p0, p1, p2, p3, n=160):
    pontos = []
    for i in range(n + 1):
        t = i / n
        mt = 1 - t
        pontos.append((
            mt**3 * p0[0] + 3 * mt**2 * t * p1[0] + 3 * mt * t**2 * p2[0] + t**3 * p3[0],
            mt**3 * p0[1] + 3 * mt**2 * t * p1[1] + 3 * mt * t**2 * p2[1] + t**3 * p3[1],
        ))
    return pontos


def _traco(desenho, segmentos, largura, cor, k):
    """Traço de largura constante com pontas redondas (círculos densos)."""
    r = largura * k / 2
    for segmento in segmentos:
        for x, y in _cubic(*segmento):
            cx, cy = x * k, y * k
            desenho.ellipse([cx - r, cy - r, cx + r, cy + r], fill=cor + (255,))


def simbolo(S):
    """Camada transparente S×S com o símbolo na geometria 100×100."""
    camada = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(camada)
    k = S / 100
    # Pé do L = marca-texto estrutural.
    d.rounded_rectangle([23 * k, 73.5 * k, 79 * k, 83 * k],
                        radius=3.5 * k, fill=MARCA + (255,))
    # Braço superior da margem.
    d.rounded_rectangle([23 * k, 19 * k, 45 * k, 28.5 * k],
                        radius=3 * k, fill=CREME + (255,))
    # Haste do L / margem (cobre a junção com o pé).
    d.rounded_rectangle([23 * k, 19 * k, 33 * k, 83 * k],
                        radius=3.5 * k, fill=CREME + (255,))
    # Curva do § desenhada + terminal dourado.
    _traco(d, CURVA, 9.5, CREME, k)
    _traco(d, TERMINAL, 9.5, DOURADO, k)
    return camada


def _render(S, montar):
    """Supersampling 4× para borda limpa em qualquer tamanho."""
    return montar(S * 4).resize((S, S), Image.LANCZOS)


def icone(S=1024):
    def montar(T):
        img = Image.new("RGBA", (T, T), MARINHO + (255,))
        img.alpha_composite(simbolo(T))
        return img
    return _render(S, montar).convert("RGB")


def adaptativo(S=1024):
    # Foreground transparente: símbolo a 84% centrado, conteúdo
    # dentro da zona segura central do adaptive icon; o fundo
    # marinho vem do app.json / colors.xml (iconBackground).
    def montar(T):
        img = Image.new("RGBA", (T, T), (0, 0, 0, 0))
        lado = int(T * 0.84)
        img.alpha_composite(simbolo(lado), ((T - lado) // 2, (T - lado) // 2))
        return img
    return _render(S, montar)


def splash(S=1024):
    # Transparente (fundo papel vem do app.json): tile marinho com o
    # símbolo + wordmark, igual à assinatura do login.
    def montar(T):
        img = Image.new("RGBA", (T, T), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        tile = int(T * 0.46)
        tx, ty = (T - tile) // 2, int(T * 0.16)
        d.rounded_rectangle([tx, ty, tx + tile, ty + tile],
                            radius=int(tile * 0.3), fill=MARINHO + (255,))
        lado = int(tile * 1.12)
        img.alpha_composite(simbolo(lado), (tx + (tile - lado) // 2, ty + (tile - lado) // 2))
        f = ImageFont.truetype(INTER_XB, int(T * 0.115))
        largura = d.textlength("Lexia", font=f)
        x, y = (T - largura) / 2, T * 0.68
        d.text((x, y), "Lex", font=f, fill=TINTA + (255,))
        d.text((x + d.textlength("Lex", font=f), y), "ia", font=f,
               fill=DOURADO_TINTA + (255,))
        return img
    return _render(S, montar)


def main():
    assets = os.path.join(EXPO, "assets")
    os.makedirs(assets, exist_ok=True)
    base = icone(1024)
    base.save(f"{assets}/icon.png")
    adaptativo(1024).save(f"{assets}/adaptive-icon.png")
    splash(1024).save(f"{assets}/splash-icon.png")
    base.resize((96, 96), Image.LANCZOS).save(f"{assets}/favicon.png")
    print("assets:", sorted(os.listdir(assets)))

    # android/ nativo já existe: atualiza mipmaps e splash na mão,
    # para o build direto (sem prebuild) já sair com a logo nova.
    # Com prebuild, o Expo regenera tudo de app.json + assets/.
    res = os.path.join(EXPO, "android/app/src/main/res")
    if os.path.isdir(res):
        for pasta, launcher, foreground in [
            ("mipmap-mdpi", 48, 108), ("mipmap-hdpi", 72, 162),
            ("mipmap-xhdpi", 96, 216), ("mipmap-xxhdpi", 144, 324),
            ("mipmap-xxxhdpi", 192, 432),
        ]:
            destino = os.path.join(res, pasta)
            if not os.path.isdir(destino):
                continue
            quadrado = base.resize((launcher, launcher), Image.LANCZOS).convert("RGBA")
            quadrado.save(f"{destino}/ic_launcher.webp", "WEBP", lossless=True)
            mascara = Image.new("L", (launcher * 4, launcher * 4), 0)
            ImageDraw.Draw(mascara).ellipse(
                [0, 0, launcher * 4, launcher * 4], fill=255)
            redondo = quadrado.copy()
            redondo.putalpha(mascara.resize((launcher, launcher), Image.LANCZOS))
            redondo.save(f"{destino}/ic_launcher_round.webp", "WEBP", lossless=True)
            adaptativo(foreground).save(
                f"{destino}/ic_launcher_foreground.webp", "WEBP", lossless=True)
            print("mipmap", pasta, launcher, foreground)
        for pasta, tamanho in [
            ("drawable-mdpi", 288), ("drawable-hdpi", 432),
            ("drawable-xhdpi", 576), ("drawable-xxhdpi", 864),
            ("drawable-xxxhdpi", 1152),
        ]:
            destino = os.path.join(res, pasta)
            if not os.path.isdir(destino):
                continue
            splash(tamanho).save(f"{destino}/splashscreen_logo.png")
            print("splash", pasta, tamanho)


if __name__ == "__main__":
    main()
