import json
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
from reportlab.pdfgen.canvas import Canvas

root = Path(__file__).resolve().parent
assets = root / 'preview' / 'assets'
pdfmetrics.registerFont(UnicodeCIDFont('HeiseiKakuGo-W5'))
font = 'HeiseiKakuGo-W5'
ink = HexColor('#232e40')
rust = HexColor('#963725')
line = HexColor('#b5a99a')

def text(pdf, value, x, y, size=13, fill=ink):
    pdf.setFont(font, size)
    pdf.setFillColor(fill)
    pdf.drawString(x, y, value)

def para(pdf, value, y, size=13, width=490):
    row = ''
    for char in value:
        if pdfmetrics.stringWidth(row + char, font, size) > width:
            text(pdf, row, 50, y, size)
            row = ''
            y -= 22
        row += char
    text(pdf, row, 50, y, size)
    return y - 22

def frame(pdf, page, kind, title, audience):
    pdf.setFillColor(rust)
    pdf.rect(0, 816, A4[0], 26, fill=1, stroke=0)
    text(pdf, 'FUSION LAB.  /  ' + kind, 50, 779, 12, rust)
    text(pdf, title, 50, 733, 25)
    text(pdf, audience, 50, 695, 11)
    pdf.setStrokeColor(line)
    pdf.line(50, 677, 545, 677)
    pdf.line(50, 59, 545, 59)
    text(pdf, '科学・教育監修前の確認用教材', 50, 39, 10)
    text(pdf, str(page) + ' / 2', 505, 39, 10)

source_urls = {
    'nasa': 'https://science.nasa.gov/sun/',
    'orbit': 'https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field',
    'faq': 'https://www.iter.org/faqs',
}
for ident, title, audience, source, prompts, answer, related in json.loads((assets/'materials.json').read_text()):
    target = assets / (ident + '.pdf')
    pdf = Canvas(str(target), pagesize=A4)
    pdf.setTitle(title)
    pdf.setAuthor('FUSION LAB.')
    frame(pdf, 1, '学習者用', title, audience)
    for i, prompt in enumerate(prompts):
        y = 635 - i * 179
        text(pdf, ['予想する', '観察する・考える', '説明する'][i], 50, y, 15, rust)
        bottom = para(pdf, prompt, y-31)
        for j in range(3):
            y_line = bottom - 19 - j*24
            pdf.line(50, y_line, 545, y_line)
    pdf.showPage()
    frame(pdf, 2, '教員向け指導案・解答例', title, audience)
    text(pdf, '授業の進め方', 50, 638, 15, rust)
    y = 608
    for item in ['導入：学習者が個人で予想し、その理由を一言で書く。', '観察：対応する学習ページを参照し、予想と比べて分かったことを記録する。', '考察：ペアで記録を読み合い、どの観察が考えの根拠かを確かめる。', '評価：操作の成否と、理由を自分のことばで説明できるかを別々に見る。']:
        y = para(pdf,item,y) - 12
    text(pdf, '解答例', 50, y-16, 15, rust)
    y = para(pdf,answer,y-46)
    text(pdf,'出典を開く',50,y-27,13,rust)
    pdf.linkURL(source_urls[source],(49,y-32,137,y-12),relative=0)
    pdf.save()
    body = '\n'.join(f'{i}. {q}\n\n   回答：\n' for i,q in enumerate(prompts,1))
    (assets/(ident+'.md')).write_text(f'# {title}\n\n{audience} · 科学・教育監修前\n\n## 学習者用\n\n{body}\n## 教員向け指導案\n\n個人で予想し、対応ページで観察する。ペアで根拠を確認し、最後に考察を記入する。\n\n## 解答例\n\n{answer}\n\n## 出典\n\n{source_urls[source]}\n\n対応ページ：{related}\n',encoding='utf-8')
