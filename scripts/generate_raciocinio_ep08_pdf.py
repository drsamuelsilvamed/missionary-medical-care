from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Image, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "raciocinio-biblico-ep08.pdf"
PUBLIC = ROOT / "public" / "resources" / "mmc-academia" / "raciocinio-biblico-ep08.pdf"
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
    "title": ParagraphStyle("title", fontName=BOLD, fontSize=20, leading=23, textColor=INK, alignment=TA_CENTER, spaceAfter=5),
    "subtitle": ParagraphStyle("subtitle", fontName=REG, fontSize=9, leading=12, textColor=MUTED, alignment=TA_CENTER, spaceAfter=8),
    "section": ParagraphStyle("section", fontName=BOLD, fontSize=9.2, leading=11, textColor=INK, spaceAfter=3),
    "body": ParagraphStyle("body", fontName=REG, fontSize=8.3, leading=11.2, textColor=INK),
    "quote": ParagraphStyle("quote", fontName=BOLD, fontSize=9, leading=12, textColor=INK, alignment=TA_CENTER),
    "label": ParagraphStyle("label", fontName=BOLD, fontSize=8, leading=10, textColor=TEAL, alignment=TA_CENTER, spaceAfter=3),
    "rx": ParagraphStyle("rx", fontName=BOLD, fontSize=8.2, leading=11, textColor=INK, alignment=TA_CENTER),
    "footer": ParagraphStyle("footer", fontName=REG, fontSize=7, leading=9, textColor=MUTED, alignment=TA_CENTER),
}


def section(title, text):
    content = [Paragraph(title, styles["section"]), Paragraph(text, styles["body"])]
    table = Table([[content]], colWidths=[172 * mm])
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.white),
        ("BOX", (0, 0), (-1, -1), 0.45, colors.HexColor("#D9DEDC")),
        ("LINEBEFORE", (0, 0), (0, -1), 2.1, TEAL),
        ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    return table


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#D7E0DE"))
    canvas.setLineWidth(0.6)
    canvas.line(18 * mm, 13 * mm, A4[0] - 18 * mm, 13 * mm)
    canvas.restoreState()


OUTPUT.parent.mkdir(parents=True, exist_ok=True)
PUBLIC.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=19 * mm, leftMargin=19 * mm, topMargin=11 * mm, bottomMargin=18 * mm, title="¿La ciencia dejó a Dios fuera? | Raciocinio Bíblico 8", author="Missionary Medical Care")
story = []
logo = ROOT / "public" / "mmc-logo-transparent.png"
if logo.exists():
    image = Image(str(logo), width=29 * mm, height=16 * mm, kind="proportional")
    image.hAlign = "CENTER"
    story.extend([image, Spacer(1, 2 * mm)])
story.extend([
    Paragraph("RACIOCINIO BÍBLICO · EPISODIO 8", styles["eyebrow"]),
    Paragraph("¿La ciencia dejó a Dios fuera?", styles["title"]),
    Paragraph("Un resumen sobre ciencia, creación, Escritura y el Logos", styles["subtitle"]),
])

items = [
    ("1. Explicar cómo no responde por sí solo a todas las preguntas", "La ciencia estudia y describe el funcionamiento de la naturaleza. El episodio invita a no confundir una explicación de mecanismos con la conclusión filosófica de que Dios no existe. La analogía del automóvil ilustra esta distinción; no pretende ser una demostración científica de Dios."),
    ("2. La pregunta sobre el origen de la vida", "Se distingue entre estudiar células vivas y explicar el origen de la primera vida. El episodio presenta los desafíos químicos señalados por James Tour como preguntas abiertas para la investigación; esa perspectiva se ofrece como argumento del autor citado, no como consenso científico ni como asunto ya resuelto."),
    ("3. Naturaleza y Escrituras", "La creación y la Biblia se presentan como dos fuentes que, bien comprendidas, no tienen por qué enfrentarse: la naturaleza invita a investigar y maravillarse; las Escrituras revelan quién es Dios y su propósito. Salmo 19:1 y Romanos 1:20 enmarcan esta reflexión."),
    ("4. El Logos y Jesucristo", "Juan 1 presenta al Logos como Dios, origen de todo lo creado y hecho carne en Jesucristo (Juan 1:1, 14). El episodio conecta el conocimiento del universo con la fe cristiana: estudiar la creación no reemplaza la necesidad de perdón y salvación en Cristo."),
    ("5. Una fe que piensa e investiga", "La invitación es a examinar evidencias, hacer preguntas difíciles y distinguir observaciones científicas de inferencias filosóficas. La ciencia puede ampliar nuestro conocimiento de la naturaleza; la esperanza de salvación, según el Evangelio, está en Jesucristo."),
]
for heading, text in items:
    story.extend([section(heading, text), Spacer(1, 2.2 * mm)])

story.extend([
    Spacer(1, 1 * mm),
    Paragraph("«Los cielos cuentan la gloria de Dios»", styles["quote"]),
    Paragraph("Salmo 19:1 · RVR1960", styles["footer"]),
    Spacer(1, 3 * mm),
])
rx = Table([[Paragraph("PRESCRIPCIÓN DEL DÍA", styles["label"])], [Paragraph("Investiga con rigor y humildad. Distingue lo que la evidencia muestra de lo que cada argumento interpreta; estudia la creación y busca en Cristo al Salvador.", styles["rx"])]], colWidths=[172 * mm])
rx.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), PALE), ("BOX", (0, 0), (-1, -1), 0.8, TEAL), ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5), ("LEFTPADDING", (0, 0), (-1, -1), 9), ("RIGHTPADDING", (0, 0), (-1, -1), 9)]))
story.extend([rx, Spacer(1, 2 * mm), Paragraph("Material educativo y de reflexión bíblica · Missionary Medical Care", styles["footer"])])
doc.build(story, onFirstPage=footer)
PUBLIC.write_bytes(OUTPUT.read_bytes())
print(OUTPUT)
print(PUBLIC)
