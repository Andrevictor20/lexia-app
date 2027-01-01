#!/usr/bin/env python3
"""Gera o icone da Lexia (0.2.0) e os derivados.

Identidade: secao (§) em Source Serif 4 ExtraBold (a fonte do texto da
lei) sobre marinho, faixa de marca-texto amarelo atravessando a metade
inferior — sobre a faixa o glyph vira marinho, como a palavra com
marca-texto no app — e ponto dourado discreto. Sem emoji, sem letra crua.

Uso: python3 scripts/gerar-icone.py   (precisa de Pillow e node_modules)
Saidas: assets/icon.png, adaptive-icon.png, splash-icon.png, favicon.png
e os mipmaps webp do android/ nativo (se existir).
"""
import os
from PIL import Image, ImageChops, ImageDraw, ImageFont

EXPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SERIF_XB = f"{EXPO}/node_modules/@expo-google-fonts/source-serif-4/SourceSerif4_800ExtraBold.ttf"
INTER_XB = f"{EXPO}/node_modules/@expo-google-fonts/inter/Inter_800ExtraBold.ttf"

MARINHO = (11, 36, 71)        # #0b2447
MARINHO_FUNDO = (7, 24, 49)   # #071831
TINTA = (11, 30, 58)          # #0b1e3a
CREME = (247, 243, 232)
MARCA = (255, 228, 92)        # #ffe45c
DOURADO = (184, 145, 47)      # #b8912f
DOURADO_TINTA = (122, 92, 29)  # #7a5c1d


def fundo_marinho(S):
    img = Image.new("RGB", (S, S), MARINHO)
    d = ImageDraw.Draw(img)
    for y in range(S):
        t = y / S
        d.line([(0, y), (S, y)],
               fill=tuple(int(MARINHO[i] + (MARINHO_FUNDO[i] - MARINHO[i]) * t) for i in range(3)))
    return img.convert("RGBA")


def marca(S, escala=0.68, cor_glyph=CREME, cor_sobre_faixa=MARINHO, dy=-0.035):
    """Camada transparente S x S: § + faixa marca-texto + ponto dourado."""
    camada = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    f = ImageFont.truetype(SERIF_XB, int(S * escala))
    caixa = ImageDraw.Draw(camada).textbbox((0, 0), "§", font=f)
    gw, gh = caixa[2] - caixa[0], caixa[3] - caixa[1]
    gx = (S - gw) / 2 - caixa[0]
    gy = (S - gh) / 2 - caixa[1] + S * dy

    faixa_img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    fw, fh = gw * 1.45, gh * 0.27
    fx, fy = (S - fw) / 2, gy + caixa[1] + gh * 0.60
    ImageDraw.Draw(faixa_img).rounded_rectangle(
        [fx, fy, fx + fw, fy + fh], radius=fh * 0.32, fill=MARCA + (255,))
    faixa_img = faixa_img.rotate(1.6, resample=Image.BICUBIC, center=(S / 2, fy + fh / 2))
    camada.alpha_composite(faixa_img)

    mascara_glyph = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mascara_glyph).text((gx, gy), "§", font=f, fill=255)
    camada.paste(Image.new("RGBA", (S, S), cor_glyph + (255,)), (0, 0), mascara_glyph)
    cruzamento = ImageChops.multiply(mascara_glyph, faixa_img.split()[3])
    camada.paste(Image.new("RGBA", (S, S), cor_sobre_faixa + (255,)), (0, 0), cruzamento)

    d = ImageDraw.Draw(camada)
    r = S * 0.030
    cx, cy = gx + caixa[0] + gw + S * 0.075, gy + caixa[1] + gh - r
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=DOURADO + (255,))
    return camada


def render(S, montar):
    ss = 4
    img = montar(S * ss)
    return img.resize((S, S), Image.LANCZOS)


def icone(S=1024):
    def montar(T):
        img = fundo_marinho(T)
        img.alpha_composite(marca(T))
        return img
    return render(S, montar).convert("RGB")


def adaptativo(S=1024):
    # Foreground transparente com respiro: conteudo dentro da zona segura
    # central (circulo de ~66%), o fundo marinho vem do app.json.
    return render(S, lambda T: marca(T, escala=0.56, dy=-0.02))


def splash(S=1024):
    # Transparente (fundo papel vem do app.json): marca marinho + wordmark.
    def montar(T):
        img = Image.new("RGBA", (T, T), (0, 0, 0, 0))
        camada = marca(T, escala=0.52, cor_glyph=TINTA, cor_sobre_faixa=TINTA, dy=-0.13)
        img.alpha_composite(camada)
        f = ImageFont.truetype(INTER_XB, int(T * 0.115))
        d = ImageDraw.Draw(img)
        largura = d.textlength("Lexia", font=f)
        x, y = (T - largura) / 2, T * 0.70
        d.text((x, y), "Lex", font=f, fill=TINTA + (255,))
        d.text((x + d.textlength("Lex", font=f), y), "ia", font=f, fill=DOURADO_TINTA + (255,))
        return img
    return render(S, montar)


def main():
    assets = os.path.join(EXPO, "assets")
    os.makedirs(assets, exist_ok=True)
    base = icone(1024)
    base.save(f"{assets}/icon.png")
    adaptativo(1024).save(f"{assets}/adaptive-icon.png")
    splash(1024).save(f"{assets}/splash-icon.png")
    base.resize((96, 96), Image.LANCZOS).save(f"{assets}/favicon.png")
    print("assets:", sorted(os.listdir(assets)))

    # android/ nativo ja existe: atualiza os mipmaps webp na mao, para o
    # build direto (sem prebuild) ja sair com o icone novo. Com prebuild,
    # o Expo regenera tudo a partir do app.json + assets/.
    res = os.path.join(EXPO, "android/app/src/main/res")
    if os.path.isdir(res):
        for pasta, tamanho in [("mipmap-mdpi", 48), ("mipmap-hdpi", 72),
                               ("mipmap-xhdpi", 96), ("mipmap-xxhdpi", 144),
                               ("mipmap-xxxhdpi", 192)]:
            destino = os.path.join(res, pasta)
            if not os.path.isdir(destino):
                continue
            quadrado = base.resize((tamanho, tamanho), Image.LANCZOS).convert("RGBA")
            quadrado.save(f"{destino}/ic_launcher.webp", "WEBP", lossless=True)
            mascara = Image.new("L", (tamanho * 4, tamanho * 4), 0)
            ImageDraw.Draw(mascara).ellipse([0, 0, tamanho * 4, tamanho * 4], fill=255)
            redondo = quadrado.copy()
            redondo.putalpha(mascara.resize((tamanho, tamanho), Image.LANCZOS))
            redondo.save(f"{destino}/ic_launcher_round.webp", "WEBP", lossless=True)
            print("mipmap", pasta, tamanho)


if __name__ == "__main__":
    main()
