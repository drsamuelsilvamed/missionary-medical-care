from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Image, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "raciocinio-biblico-ep07.pdf"
PUBLIC = ROOT / "public" / "resources" / "mmc-academia" / "raciocinio-biblico-ep07.pdf"
INK = colors.HexColor("#161616")
TEAL = colors.HexColor("#287B78")
PALE = colors.HexColor("#F2F7F6")
MUTED = colors.HexColor("#676767")

font_dir = Path("C:/Windows/Fonts")
if (font_dir / "arial.ttf").exists() and (font_dir / "arialbd.ttf").exists():
    pdfmetrics.registerFont(TTFont("MMC", str(font_dir / "arial.ttf")))
    pdfmetrics.registerFont(TTFont("MMCB", str(font_dir / "arialbd.ttf")))
    REG, BOLD = "MMC", "MMCB"
else:
    REG, BOLD = "Helvetica", "Helvetica-Bold"

styles = {
    "eyebrow": ParagraphStyle("eyebrow", fontName=BOLD, fontSize=8, leading=10, textColor=TEAL, alignment=TA_CENTER, spaceAfter=5),
    "title": ParagraphStyle("title", fontName=BOLD, fontSize=19, leading=22, textColor=INK, alignment=TA_CENTER, spaceAfter=5),
    "subtitle": ParagraphStyle("subtitle", fontName=REG, fontSize=9, leading=12, textColor=MUTED, alignment=TA_CENTER, spaceAfter=8),
    "section": ParagraphStyle("section", fontName=BOLD, fontSize=9.2, leading=11, textColor=INK, spaceAfter=3),
    "body": ParagraphStyle("body", fontName=REG, fontSize=8.25, leading=11, textColor=INK),
    "quote": ParagraphStyle("quote", fontName=BOLD, fontSize=9, leading=12, textColor=INK, alignment=TA_CENTER),
    "label": ParagraphStyle("label", fontName=BOLD, fontSize=8, leading=10, textColor=TEAL, alignment=TA_CENTER, spaceAfter=3),
    "rx": ParagraphStyle("rx", fontName=BOLD, fontSize=8.2, leading=11, textColor=INK, alignment=TA_CENTER),
    "footer": ParagraphStyle("footer", fontName=REG, fontSize=7, leading=9, textColor=MUTED, alignment=TA_CENTER),
}


def block(title, body):
    return [Paragraph(title, styles["section"]), Paragraph(body, styles["body"])]


def page(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#D7E0DE"))
    canvas.setLineWidth(0.6)
    canvas.line(18 * mm, 13 * mm, A4[0] - 18 * mm, 13 * mm)
    canvas.restoreState()


OUTPUT.parent.mkdir(parents=True, exist_ok=True)
PUBLIC.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=19 * mm, leftMargin=19 * mm, topMargin=11 * mm, bottomMargin=18 * mm, title="La patología de las ideologías seculares | Raciocinio Bíblico 7", author="Missionary Medical Care")
story = []
logo_path = ROOT / "public" / "mmc-logo-transparent.png"
if logo_path.exists():
    logo = Image(str(logo_path), width=29 * mm, height=16 * mm, kind="proportional")
    logo.hAlign = "CENTER"
    story.extend([logo, Spacer(1, 2 * mm)])
story.extend([
    Paragraph("RACIOCINIO BÍBLICO · EPISODIO 7", styles["eyebrow"]),
    Paragraph("La patología de las ideologías seculares", styles["title"]),
    Paragraph("Un resumen para discernir ideas con verdad, humildad y esperanza en Cristo", styles["subtitle"]),
])

sections = [
    block("1. No aceptes una idea sin examinarla", "Las promesas de libertad, justicia o una sociedad mejor deben evaluarse, no aceptarse solo porque las repite una autoridad o la mayoría. Como en un diagnóstico, conviene preguntar por la causa antes de proponer una respuesta."),
    block("2. Personas e ideas no son lo mismo", "Una idea puede ser falsa o dañina; la persona que la sostiene conserva su dignidad. El llamado cristiano es combatir la mentira sin odiar ni humillar a quien la cree."),
    block("3. Cuatro preguntas para analizar una ideología", "<b>Ser humano:</b> ¿de dónde procede su dignidad? <b>Libertad:</b> ¿libertad para qué y con qué consecuencias? <b>Justicia:</b> ¿qué criterio define lo justo? <b>Problema humano:</b> ¿dónde sitúa su raíz? La Biblia presenta a cada persona como creada a imagen de Dios y nos llama a examinar también nuestro propio corazón."),
    block("4. Un diagnóstico que también nos incluye", "La injusticia, la corrupción y el abuso de poder son reales y no deben ignorarse. Pero el mal no pertenece únicamente a “ellos”: el pecado alcanza a todos. Por eso no basta dividir el mundo entre buenos y malos; todos necesitamos la gracia de Dios."),
    block("5. La esperanza no es una ideología", "Leyes, gobiernos, educación y tecnología pueden contribuir al bien, pero no transforman por sí solos el corazón. La esperanza cristiana está en Jesucristo, que ofrece perdón, reconciliación y transformación."),
]
for item in sections:
    cell = Table([[item]], colWidths=[172 * mm])
    cell.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.white),
        ("BOX", (0, 0), (-1, -1), 0.45, colors.HexColor("#D9DEDC")),
        ("LINEBEFORE", (0, 0), (0, -1), 2.1, TEAL),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    story.extend([cell, Spacer(1, 2.2 * mm)])

story.extend([
    Spacer(1, 1 * mm),
    Paragraph("«Porque no tenemos lucha contra sangre y carne…»", styles["quote"]),
    Paragraph("Efesios 6:12 · RVR1960", styles["footer"]),
    Spacer(1, 3 * mm),
])
rx = Table([[Paragraph("PRESCRIPCIÓN DEL DÍA", styles["label"])], [Paragraph("Examina las ideas con verdad y humildad. Combate la mentira sin odiar a quien la cree: todos necesitamos la gracia de Dios.", styles["rx"])]], colWidths=[172 * mm])
rx.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), PALE), ("BOX", (0, 0), (-1, -1), 0.8, TEAL), ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5), ("LEFTPADDING", (0, 0), (-1, -1), 9), ("RIGHTPADDING", (0, 0), (-1, -1), 9)]))
story.extend([rx, Spacer(1, 2 * mm), Paragraph("Material educativo y de reflexión bíblica · Missionary Medical Care", styles["footer"])])
doc.build(story, onFirstPage=page)
PUBLIC.write_bytes(OUTPUT.read_bytes())
print(OUTPUT)
print(PUBLIC)
