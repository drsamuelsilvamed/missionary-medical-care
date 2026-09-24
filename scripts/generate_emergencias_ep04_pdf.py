from pathlib import Path
import shutil

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Flowable, Image, ListFlowable, ListItem, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
LOGO = ROOT / "public" / "mmc-logo-transparent.png"
OUTPUT_DIR = ROOT / "output" / "pdf"
PUBLIC_DIR = ROOT / "public" / "resources" / "mmc-academia"
OUTPUT = OUTPUT_DIR / "emergencias-campo-misionero-ep04-cuando-falta-el-aire.pdf"
PUBLIC_OUTPUT = PUBLIC_DIR / OUTPUT.name
PAGE_W, PAGE_H = A4
BLACK = colors.HexColor("#111111")
TEXT = colors.HexColor("#2B2B2B")
GRAY = colors.HexColor("#666666")
MID_GRAY = colors.HexColor("#BDBDBD")
PALE_GRAY = colors.HexColor("#F8F8F8")
WHITE = colors.white


def register_fonts():
    regular = Path("C:/Windows/Fonts/arial.ttf")
    bold = Path("C:/Windows/Fonts/arialbd.ttf")
    if regular.exists() and bold.exists():
        pdfmetrics.registerFont(TTFont("MMCRegular", str(regular)))
        pdfmetrics.registerFont(TTFont("MMCBold", str(bold)))
        return "MMCRegular", "MMCBold"
    return "Helvetica", "Helvetica-Bold"


FONT, BOLD = register_fonts()


class Rule(Flowable):
    def __init__(self, color=MID_GRAY, width=0.7):
        super().__init__()
        self.color, self.width, self.height, self.available_width = color, width, 0.16 * cm, 0

    def wrap(self, availWidth, availHeight):
        self.available_width = availWidth
        return availWidth, self.height

    def draw(self):
        self.canv.setStrokeColor(self.color)
        self.canv.setLineWidth(self.width)
        self.canv.line(0, 0, self.available_width, 0)


def styles():
    base = getSampleStyleSheet()
    return {
        "cover_label": ParagraphStyle("cover_label", parent=base["Normal"], fontName=BOLD, fontSize=10, leading=13, textColor=GRAY, alignment=TA_LEFT, spaceAfter=12),
        "cover_title": ParagraphStyle("cover_title", parent=base["Title"], fontName=BOLD, fontSize=39, leading=43, textColor=BLACK, alignment=TA_LEFT, spaceAfter=14),
        "cover_subtitle": ParagraphStyle("cover_subtitle", parent=base["Normal"], fontName=BOLD, fontSize=20, leading=25, textColor=TEXT, alignment=TA_LEFT, spaceAfter=18),
        "cover_body": ParagraphStyle("cover_body", parent=base["Normal"], fontName=FONT, fontSize=14.5, leading=22, textColor=TEXT, alignment=TA_LEFT, spaceAfter=10),
        "eyebrow": ParagraphStyle("eyebrow", parent=base["Normal"], fontName=BOLD, fontSize=9, leading=12, textColor=GRAY, spaceAfter=8),
        "h2": ParagraphStyle("h2", parent=base["Heading2"], fontName=BOLD, fontSize=21, leading=25, textColor=BLACK, spaceBefore=8, spaceAfter=8),
        "body": ParagraphStyle("body", parent=base["BodyText"], fontName=FONT, fontSize=11.2, leading=16.5, textColor=TEXT, spaceAfter=7),
        "body_big": ParagraphStyle("body_big", parent=base["BodyText"], fontName=FONT, fontSize=13, leading=20, textColor=TEXT, spaceAfter=9),
        "strong": ParagraphStyle("strong", parent=base["BodyText"], fontName=BOLD, fontSize=12.5, leading=18, textColor=BLACK, spaceAfter=7),
        "box": ParagraphStyle("box", parent=base["BodyText"], fontName=BOLD, fontSize=12.5, leading=18, textColor=BLACK, borderColor=MID_GRAY, borderWidth=0.8, borderPadding=9, backColor=PALE_GRAY, spaceBefore=7, spaceAfter=10),
        "small": ParagraphStyle("small", parent=base["BodyText"], fontName=FONT, fontSize=8, leading=11, textColor=GRAY),
        "table_header": ParagraphStyle("table_header", parent=base["BodyText"], fontName=BOLD, fontSize=10.5, leading=13.5, textColor=WHITE, alignment=TA_CENTER),
        "table_left": ParagraphStyle("table_left", parent=base["BodyText"], fontName=BOLD, fontSize=10.8, leading=14.5, textColor=BLACK),
    }


S = styles()


def p(text, style="body"):
    return Paragraph(text, S[style])


def bullets(items):
    return ListFlowable([ListItem(p(item), leftIndent=8) for item in items], bulletType="bullet", leftIndent=15, bulletFontName=FONT, bulletFontSize=6, bulletColor=BLACK, spaceAfter=7)


def table(rows, widths, header=False):
    result = Table(rows, colWidths=widths, repeatRows=1 if header else 0)
    rules = [("BOX", (0, 0), (-1, -1), 0.8, BLACK), ("INNERGRID", (0, 0), (-1, -1), 0.5, MID_GRAY), ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8), ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7), ("BACKGROUND", (0, 0), (-1, -1), WHITE)]
    if header:
        rules += [("BACKGROUND", (0, 0), (-1, 0), BLACK), ("TEXTCOLOR", (0, 0), (-1, 0), WHITE)]
    result.setStyle(TableStyle(rules))
    return result


def watermark(canvas):
    canvas.saveState()
    if hasattr(canvas, "setFillAlpha"):
        canvas.setFillAlpha(0.23)
    canvas.setFillColor(colors.HexColor("#F1F1F1"))
    canvas.setFont(BOLD, 46)
    canvas.translate(PAGE_W / 2, PAGE_H / 2)
    canvas.rotate(35)
    canvas.drawCentredString(0, 0, "MMC ACADEMIA")
    canvas.restoreState()


def cover_page(canvas, doc):
    watermark(canvas)
    canvas.saveState()
    canvas.setStrokeColor(BLACK)
    canvas.setLineWidth(1.4)
    canvas.line(1.7 * cm, PAGE_H - 1.7 * cm, PAGE_W - 1.7 * cm, PAGE_H - 1.7 * cm)
    canvas.line(1.7 * cm, 1.45 * cm, PAGE_W - 1.7 * cm, 1.45 * cm)
    canvas.restoreState()


def footer(canvas, doc):
    watermark(canvas)
    canvas.saveState()
    canvas.setStrokeColor(MID_GRAY)
    canvas.line(1.7 * cm, 1.32 * cm, PAGE_W - 1.7 * cm, 1.32 * cm)
    canvas.setFont(FONT, 8)
    canvas.setFillColor(GRAY)
    canvas.drawString(1.7 * cm, 0.88 * cm, "MMC Academia - Emergencias en el Campo Misionero")
    canvas.drawRightString(PAGE_W - 1.7 * cm, 0.88 * cm, f"Página {doc.page}")
    canvas.restoreState()


def story():
    result = [Spacer(1, 0.7 * cm)]
    if LOGO.exists():
        result.append(Image(str(LOGO), width=4.0 * cm, height=4.0 * cm, kind="proportional"))
    result += [Spacer(1, 0.35 * cm), p("MISSIONARY MEDICAL CARE", "cover_label"), p("MMC ACADEMIA", "cover_title"), Rule(BLACK, 1), Spacer(1, 0.75 * cm), p("Emergencias en el Campo<br/>Misionero", "cover_title"), p("Episodio 4 - Cuando falta el aire", "cover_subtitle"), p("Vía aérea y respiración", "cover_subtitle"), p("Guía práctica para observar si el aire puede pasar, reconocer dificultad respiratoria y pedir ayuda a tiempo.", "cover_body"), Spacer(1, 0.6 * cm), p("La prioridad no es adivinar la enfermedad. Es mirar cómo está la persona y actuar con seguridad.", "box"), Spacer(1, 1.1 * cm), p("Este material es educativo. No evalúa síntomas individuales, no ofrece diagnósticos ni tratamientos y no sustituye la atención profesional ni los servicios de emergencia locales.", "small"), PageBreak()]
    result += [p("LA SITUACIÓN", "eyebrow"), p("Cuando una simple picadura cambia rápidamente", "h2"), p("En un lugar aislado, un compañero entra muy agitado después de una picadura en el cuello. Su voz está ronca, siente la garganta apretada, respira rápido y se oye un silbido al intentar tomar aire.", "body_big"), p("No hay una ambulancia en la puerta y el centro de salud está lejos. La pregunta es: ¿qué hago ahora?", "box"), p("En este episodio aprenderás a observar dos partes del ABCDE:", "strong"), table([[p("A", "table_header"), p("Vía aérea", "table_left"), p("¿El aire puede pasar libremente?", "body")], [p("B", "table_header"), p("Respiración", "table_left"), p("¿Cómo están trabajando los pulmones y el pecho?", "body")]], [1.2 * cm, 4.2 * cm, 9.6 * cm]), Spacer(1, 0.55 * cm), p("Si una persona no puede hablar o respirar normalmente, actúa con urgencia y organiza la ayuda disponible.", "box"), PageBreak()]
    result += [p("A - VÍA AÉREA", "eyebrow"), p("¿El aire puede pasar?", "h2"), p("La vía aérea es el camino por donde el aire entra desde la boca y la nariz hasta la garganta. Para observarla en el campo, habla con la persona.", "body_big"), p("Una persona que responde con frases completas y voz clara probablemente permite que el aire pase en ese momento. Pero la situación puede cambiar, así que continúa observando.", "body"), p("Señales de peligro", "h2"), bullets(["No puede hablar o sus palabras se apagan.", "Hace un ruido áspero al intentar tomar aire.", "La voz cambia de forma repentina y suena muy ronca.", "Se hinchan los labios o la lengua, especialmente después de una picadura o alimento.", "Parece ahogarse o deja de responder normalmente."]), p("Estas señales indican que la entrada de aire puede estar en peligro. Busca ayuda urgente y no esperes a que el problema se resuelva solo.", "box"), PageBreak()]
    result += [p("B - RESPIRACIÓN", "eyebrow"), p("Mira el esfuerzo, la velocidad y el estado de la persona", "h2"), p("La respiración muestra cómo están trabajando los pulmones y el pecho. No necesitas aparatos complejos para empezar a observar.", "body_big"), table([[p("1. Esfuerzo", "table_left"), p("¿Usa mucho los músculos del cuello? ¿Se hunde la piel entre las costillas? ¿Parece agotarse?", "body")], [p("2. Velocidad", "table_left"), p("Cuenta las respiraciones durante un minuto. Una respiración demasiado rápida, demasiado lenta o muy débil preocupa.", "body")], [p("3. Color y lucidez", "table_left"), p("Mira labios y uñas. Observa si está confusa, muy adormilada, mareada o responde peor.", "body")]], [4.0 * cm, 11.0 * cm]), Spacer(1, 0.6 * cm), p("El problema puede aparecer por asma, humo, polvo, moho, infección, fiebre, una picadura o un golpe en el pecho. No necesitas saber el nombre de la causa para reconocer que la persona está en peligro.", "box"), PageBreak()]
    result += [p("PRIMEROS PASOS", "eyebrow"), p("Qué puedes hacer con seguridad", "h2"), p("En un contexto aislado, la calma del equipo ayuda a la persona a usar menos energía y a pensar mejor.", "body_big"), bullets(["Mantén la calma y habla con voz tranquila.", "Ayuda a la persona a sentarse o permanecer semi-sentada si así respira mejor.", "No la obligues a acostarse boca arriba si le cuesta respirar.", "Afloja la ropa apretada en el cuello y el pecho.", "Lleva a la persona a un ambiente ventilado y sin humo ni polvo.", "Organiza temprano el transporte disponible si hay señales de peligro."]), p("Si hay teléfono o radio, pide apoyo médico mientras otra persona organiza el traslado. En lugares remotos, comenzar pronto puede ahorrar un tiempo importante.", "box"), PageBreak()]
    result += [p("QUÉ EVITAR", "eyebrow"), p("No aumentes el riesgo mientras intentas ayudar", "h2"), table([[p("No hagas esto", "table_header"), p("Por qué importa", "table_header")], [p("Dar líquidos o pastillas a alguien que no respira bien o tiene la garganta cerrada.", "table_left"), p("Puede atragantarse y empeorar.", "body")], [p("Meter los dedos a ciegas en la garganta.", "table_left"), p("Puedes empujar algo más adentro o lesionar la boca.", "body")], [p("Esperar para ver si mejora cuando ya hay señales de alarma.", "table_left"), p("El traslado y la ayuda pueden comenzar demasiado tarde.", "body")], [p("Discutir el nombre de la enfermedad antes de describir lo que ves.", "table_left"), p("La ayuda necesita datos concretos, no una suposición.", "body")]], [7.5 * cm, 7.5 * cm], header=True), Spacer(1, 0.55 * cm), p("No necesitas saberlo todo para comenzar. Observa, describe, respeta tus límites y busca ayuda.", "box"), PageBreak()]
    result += [p("COMUNICACIÓN", "eyebrow"), p("Describe lo que ves y pide ayuda temprano", "h2"), p("Al llamar o escribir a un profesional o servicio local, informa con palabras sencillas:", "body_big"), bullets(["Edad aproximada y qué ocurrió.", "Cuánto tiempo ha pasado desde el inicio.", "Si puede hablar con frases completas.", "Qué esfuerzo hace para respirar y si se escucha algún ruido.", "Si hay hinchazón de labios o lengua, cambio de color o confusión.", "Qué transporte y comunicación están disponibles y hacia dónde se dirigen."]), p("Frase útil: “La persona no puede hablar normalmente, respira con mucho esfuerzo y está empeorando. Estamos organizando el traslado”.", "box"), p("Tres ideas para recordar", "h2"), table([[p("1", "table_header"), p("Si no puede hablar o respirar normalmente, actúa con urgencia.", "strong")], [p("2", "table_header"), p("Observa el esfuerzo, la velocidad, el color y la lucidez.", "strong")], [p("3", "table_header"), p("En lugares difíciles, pedir ayuda temprano también es cuidar.", "strong")]], [1.2 * cm, 13.8 * cm]), Spacer(1, 0.65 * cm), Rule(BLACK, 1), Spacer(1, 0.4 * cm), p("MMC Academia - Missionary Medical Care", "strong"), p("Aprende, prepárate, observa con responsabilidad y reconoce cuándo hace falta un nivel superior de atención.", "small")]
    return result


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=1.7 * cm, leftMargin=1.7 * cm, topMargin=1.7 * cm, bottomMargin=1.85 * cm, title="Emergencias en el Campo Misionero - Episodio 4", author="Missionary Medical Care", subject="MMC Academia")
    doc.build(story(), onFirstPage=cover_page, onLaterPages=footer)
    shutil.copyfile(OUTPUT, PUBLIC_OUTPUT)
    print(OUTPUT)
    print(PUBLIC_OUTPUT)


if __name__ == "__main__":
    main()
