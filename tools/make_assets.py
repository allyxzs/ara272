"""Gera print.png, demo.gif e logo.svg do ARA 272 (PIL, offline).

O print reflete a UI real: azul vidro profundo, cartões de par de troca.
"""
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(RAIZ, "assets")
FUNDO, AZUL, CLARO, TEXTO, SUAVE = "#04121f", "#38bdf8", "#bae6fd", "#f0f9ff", "#7dd3fc"


def fonte(tamanho, negrito=False):
    nome = ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito
            else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
    return ImageFont.truetype(nome, tamanho) if os.path.exists(nome) \
        else ImageFont.load_default()


def cena(largura, altura, progresso=1.0):
    img = Image.new("RGB", (largura, altura), FUNDO)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([largura * .55, -altura * .45, largura * 1.25, altura * .35],
              fill=(7, 89, 133, 170))
    d.ellipse([-largura * .25, altura * .65, largura * .35, altura * 1.3],
              fill=(8, 47, 73, 160))
    m = int(largura * .045)
    d.rounded_rectangle([m, m, m + 64, m + 64], 16, fill=AZUL)
    d.text((m + 10, m + 18), "272", font=fonte(24, True), fill="#04121f")
    d.text((m + 84, m + 2), "Idiomas em Conversação", font=fonte(32, True), fill=TEXTO)
    d.text((m + 84, m + 44), "prática oral com parceiros de troca",
           font=fonte(17), fill=SUAVE)
    for i, rotulo in enumerate(["pares", "sessões", "temas", "idiomas"]):
        x = largura - m - 440 + i * 112
        d.rounded_rectangle([x, m + 8, x + 100, m + 46], 19,
                            fill=AZUL if i == 0 else (56, 189, 248, 45))
        d.text((x + 14, m + 17), rotulo, font=fonte(14, i == 0),
               fill="#04121f" if i == 0 else TEXTO)
    y = m + 100
    d.rounded_rectangle([m, y, largura * .34, y + 180], 26,
                        fill=(186, 230, 253, 16), outline=(125, 211, 252, 90))
    d.text((m + 26, y + 20), "PARES FORMADOS", font=fonte(13, True), fill=SUAVE)
    d.text((m + 26, y + 44), str(round(4 * progresso)), font=fonte(80, True), fill=AZUL)
    d.text((m + 26, y + 138), "9 aprendizes · 1 aguardando par",
           font=fonte(14), fill=SUAVE)
    idiomas = [("português", 7), ("inglês", 4), ("alemão", 2),
               ("espanhol", 2), ("francês", 2), ("japonês", 1)]
    x0 = largura * .38
    d.rounded_rectangle([x0, y, largura - m, y + 180], 26,
                        fill=(186, 230, 253, 14), outline=(255, 255, 255, 30))
    for i, (nome, total) in enumerate(idiomas):
        yy = y + 18 + i * 26
        d.text((x0 + 24, yy), nome, font=fonte(15), fill=TEXTO)
        bx = x0 + 150
        d.rounded_rectangle([bx, yy + 3, largura - m - 70, yy + 15], 6, fill="#0c2a42")
        d.rounded_rectangle([bx, yy + 3,
                             bx + (largura - m - 70 - bx) * total / 7 * progresso,
                             yy + 15], 6, fill=AZUL)
        d.text((largura - m - 52, yy), str(total), font=fonte(15, True), fill=CLARO)
    pares = [("Gabi", "Hugo", "português ↔ francês", 90, "sex 18h · culinária"),
             ("Ana", "Ben", "português ↔ inglês", 70, "seg 19h · cinema"),
             ("Eva", "Finn", "alemão ↔ inglês", 70, "qui 19h · tecnologia"),
             ("Clara", "Diego", "espanhol ↔ português", 60, "ter 20h · trabalho")]
    y += 215
    cw = (largura - 2 * m - 16) / 2
    for i, (a, b, idiomas_par, pontos, sessao) in enumerate(pares):
        x = m + (i % 2) * (cw + 16)
        yy = y + (i // 2) * 185
        d.rounded_rectangle([x, yy, x + cw, yy + 169], 24,
                            fill=(56, 189, 248, 36), outline=(125, 211, 252, 80))
        for k, nome in enumerate([a, b]):
            cx = x + cw * (0.25 + 0.5 * k)
            d.ellipse([cx - 28, yy + 20, cx + 28, yy + 76], fill=CLARO)
            d.text((cx - 9, yy + 34), nome[0], font=fonte(24, True), fill="#04121f")
            d.text((cx - 24, yy + 84), nome, font=fonte(16, True), fill=TEXTO)
        d.text((x + cw / 2 - 16, yy + 30), "⇄", font=fonte(30, True), fill=AZUL)
        d.text((x + 24, yy + 118), f"{idiomas_par} · {pontos} pts",
               font=fonte(15, True), fill=CLARO)
        d.text((x + 24, yy + 142), f"sessão: {sessao}", font=fonte(14), fill=SUAVE)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    cena(1280, 800).save(os.path.join(ASSETS, "print.png"))
    quadros = [cena(800, 500, p / 11) for p in range(12)]
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    logo = ('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" '
            'viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" y1="0" '
            'x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/>'
            '<stop offset="1" stop-color="#2563eb"/></linearGradient></defs>'
            '<rect width="160" height="160" rx="38" fill="url(#g)"/>'
            '<path d="M38 58 H104 M88 40 L106 58 L88 76" stroke="#04121f" '
            'stroke-width="11" fill="none" stroke-linecap="round" '
            'stroke-linejoin="round"/>'
            '<path d="M122 102 H56 M72 84 L54 102 L72 120" stroke="#f0f9ff" '
            'stroke-width="11" fill="none" stroke-linecap="round" '
            'stroke-linejoin="round"/></svg>\n')
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(logo)
    print("assets gerados: print.png, demo.gif, logo.svg")


if __name__ == "__main__":
    main()
