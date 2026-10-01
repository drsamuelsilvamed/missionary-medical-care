from pathlib import Path
import shutil

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER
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
OUTPUT = OUTPUT_DIR / "emergencias-campo-misionero-ep05-cuando-la-sangre-no-para.pdf"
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

    def wrap(self, avail_width, avail_height):
        self.available_width = avail_width
        return avail_width, self.height

    def draw(self):
        self.canv.setStrokeColor(self.color)
        self.canv.setLineWidth(self.width)
        self.canv.line(0, 0, self.available_width, 0)


def make_styles():
    base = getSampleStyleSheet()
    return {
        "cover_label": ParagraphStyle("cover_label", parent=base["Normal"], fontName=BOLD, fontSize=10, leading=13, textColor=GRAY, alignment=TA_LEFT, spaceAfter=12),
        "cover_title": ParagraphStyle("cover_title", parent=base["Title"], fontName=BOLD, fontSize=30, leading=32, textColor=BLACK, alignment=TA_LEFT, spaceAfter=8),
        "cover_subtitle": ParagraphStyle("cover_subtitle", parent=base["Normal"], fontName=BOLD, fontSize=15, leading=18, textColor=TEXT, alignment=TA_LEFT, spaceAfter=9),
        "cover_body": ParagraphStyle("cover_body", parent=base["Normal"], fontName=FONT, fontSize=10.5, leading=14, textColor=TEXT, alignment=TA_LEFT, spaceAfter=6),
        "eyebrow": ParagraphStyle("eyebrow", parent=base["Normal"], fontName=BOLD, fontSize=7.5, leading=9, textColor=GRAY, spaceAfter=3),
        "h2": ParagraphStyle("h2", parent=base["Heading2"], fontName=BOLD, fontSize=15, leading=17, textColor=BLACK, spaceBefore=4, spaceAfter=4),
        "body": ParagraphStyle("body", parent=base["BodyText"], fontName=FONT, fontSize=9, leading=11.5, textColor=TEXT, spaceAfter=3),
        "body_big": ParagraphStyle("body_big", parent=base["BodyText"], fontName=FONT, fontSize=10, leading=13, textColor=TEXT, spaceAfter=4),
        "strong": ParagraphStyle("strong", parent=base["BodyText"], fontName=BOLD, fontSize=9.5, leading=12, textColor=BLACK, spaceAfter=3),
        "box": ParagraphStyle("box", parent=base["BodyText"], fontName=BOLD, fontSize=9.5, leading=12, textColor=BLACK, borderColor=MID_GRAY, borderWidth=0.8, borderPadding=5, backColor=PALE_GRAY, spaceBefore=3, spaceAfter=5),
        "small": ParagraphStyle("small", parent=base["BodyText"], fontName=FONT, fontSize=6.8, leading=8.5, textColor=GRAY),
        "table_header": ParagraphStyle("table_header", parent=base["BodyText"], fontName=BOLD, fontSize=8.2, leading=10, textColor=WHITE, alignment=TA_CENTER),
        "table_left": ParagraphStyle("table_left", parent=base["BodyText"], fontName=BOLD, fontSize=8.5, leading=10.5, textColor=BLACK),
    }


S = make_styles()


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
    result += [Spacer(1, 0.35 * cm), p("MISSIONARY MEDICAL CARE", "cover_label"), p("MMC ACADEMIA", "cover_title"), Rule(BLACK, 1), Spacer(1, 0.75 * cm), p("Emergencias en el Campo<br/>Misionero", "cover_title"), p("Episodio 5 - Cuando la sangre no para", "cover_subtitle"), p("Heridas y sangrado abundante", "cover_subtitle"), p("Cómo controlar una hemorragia, reconocer señales de peligro, proteger a la persona y organizar ayuda a tiempo.", "cover_body"), Spacer(1, 0.6 * cm), p("La prioridad no es adivinar qué se lesionó. Es hacer presión, observar a la persona y poner en marcha la ayuda.", "box"), Spacer(1, 1.1 * cm), p("Este material es educativo. No evalúa síntomas individuales, no ofrece diagnósticos ni tratamientos y no sustituye la atención profesional ni los servicios de emergencia locales.", "small"), PageBreak()]
    result += [p("LA SITUACIÓN", "eyebrow"), p("Cuando un corte puede poner la vida en riesgo", "h2"), p("En una comunidad rural, lejos de un hospital, un compañero se corta profundamente el brazo con una herramienta. La sangre sale rápido y el equipo se pone nervioso.", "body_big"), p("La pregunta es sencilla: ¿es un corte que podemos controlar aquí o es un sangrado importante que necesita ayuda y traslado sin demora?", "box"), p("En este episodio aprenderás a:", "strong"), bullets(["Hacer presión directa sobre una herida que sangra.", "Reconocer cuándo la pérdida de sangre puede ser peligrosa.", "Proteger a la persona del frío y evitar errores comunes.", "Organizar comunicación y transporte desde el comienzo."]), p("Un sangrado abundante es una urgencia real aunque la persona todavía pueda hablar.", "box")]
    result += [p("PRIMERO", "eyebrow"), p("Haz seguro el lugar y organiza al equipo", "h2"), p("Antes de acercarte, mira si todavía existe peligro. Si la herramienta sigue funcionando, el terreno es inestable o hay otra amenaza, resuelve ese riesgo primero. Quien ayuda no debe convertirse en otra persona herida.", "body_big"), p("Después, reparte tareas:", "strong"), table([[p("Una persona", "table_left"), p("Se queda junto al herido y mantiene la presión sobre la herida.", "body")], [p("Otra persona", "table_left"), p("Busca teléfono, radio o cualquier forma de pedir orientación y ayuda.", "body")], [p("Otra persona", "table_left"), p("Averigua qué vehículo, lancha u otra forma de transporte está disponible.", "body")]], [4.0 * cm, 11.0 * cm]), Spacer(1, 0.55 * cm), p("Actuar con orden reduce el miedo y evita que todos hagan lo mismo mientras se pierde tiempo.", "box")]
    result += [p("CONTROLAR LA SANGRE", "eyebrow"), p("Presión directa, firme y continua", "h2"), p("Busca un paño limpio, una toalla, gasas o la ropa más limpia que encuentres. Colócala justo encima del punto donde sale la sangre y aprieta con fuerza usando las dos manos.", "body_big"), bullets(["Mantén la presión sin soltar.", "No levantes el paño para comprobar si ya paró.", "Si se empapa, no lo retires: coloca otro paño encima y aprieta más fuerte.", "Continúa hasta que llegue ayuda o el equipo pueda realizar el siguiente paso indicado por un profesional."]), p("La presión firme ayuda al cuerpo a formar un coágulo. Levantar el paño repetidamente puede deshacerlo y reiniciar el sangrado.", "box")]
    result += [p("OBJETOS CLAVADOS", "eyebrow"), p("No retires un objeto incrustado", "h2"), p("Si hay un cuchillo, clavo, metal, astilla grande u otro objeto clavado, déjalo quieto. Puede estar tapando por dentro la salida de sangre.", "body_big"), table([[p("Haz", "table_header"), p("No hagas", "table_header")], [p("Presiona a los lados del objeto, sin moverlo.", "table_left"), p("No tires del objeto ni intentes sacarlo.", "table_left")], [p("Protege la zona y busca ayuda médica.", "table_left"), p("No presiones directamente encima del objeto.", "table_left")]], [7.5 * cm, 7.5 * cm], header=True), Spacer(1, 0.55 * cm), p("Tampoco pongas tierra, ceniza, café, hierbas machacadas ni remedios caseros. Ensucian la herida, dañan los tejidos y aumentan el riesgo de infección.", "box")]
    result += [p("MIRA A LA PERSONA COMPLETA", "eyebrow"), p("Señales de que está perdiendo demasiada sangre", "h2"), p("Una persona puede empezar hablando bien y empeorar poco a poco. Observa si aparece:", "body_big"), bullets(["Palidez intensa.", "Piel fría, húmeda o pegajosa.", "Mucha sed.", "Mareo, debilidad o respuesta lenta.", "Somnolencia, confusión o desmayo."]), p("Estos signos pueden indicar que el cuerpo ya no tiene suficiente sangre circulando. Es una situación grave: necesita orientación médica y traslado a un hospital sin perder tiempo.", "box"), p("La persona que sangra también pierde calor con facilidad. Sécala si está mojada, evita que permanezca sobre un suelo frío y cúbrela con una manta o chaqueta.", "body")]
    result += [p("COMUNICACIÓN Y TRASLADO", "eyebrow"), p("Pide ayuda temprano y describe lo que ves", "h2"), p("Al llamar o escribir a un médico o servicio local, usa palabras concretas:", "body_big"), bullets(["Edad aproximada.", "Qué herramienta o accidente causó la herida.", "Si la sangre empapa los paños rápidamente.", "Si la persona está pálida, fría, mareada o responde más lento.", "En qué comunidad están y qué vehículo utilizarán."]), p("No esperes a que un sangrado fuerte se corte solo. No pierdas tiempo buscando medicamentos que no hacen falta y no envíes a la persona sola por el camino.", "box"), p("Tres ideas para recordar", "h2"), table([[p("1", "table_header"), p("Un sangrado abundante es una urgencia aunque la persona todavía hable.", "strong")], [p("2", "table_header"), p("Mantén la presión firme, no retires el paño y protege al herido del frío.", "strong")], [p("3", "table_header"), p("En lugares aislados, pedir ayuda y comenzar el traslado a tiempo salva vidas.", "strong")]], [1.2 * cm, 13.8 * cm]), Spacer(1, 0.5 * cm), p("Este material enseña principios generales de seguridad. Sigue siempre las indicaciones de los servicios locales y de los profesionales que te orienten.", "small")]
    return result


def compact_story():
    result = [Spacer(1, 0.2 * cm)]
    if LOGO.exists():
        result.append(Image(str(LOGO), width=2.4 * cm, height=2.4 * cm, kind="proportional"))
    result += [Spacer(1, 0.08 * cm), p("MISSIONARY MEDICAL CARE", "cover_label"), p("MMC ACADEMIA", "cover_title"), Rule(BLACK, 0.8), Spacer(1, 0.22 * cm), p("Emergencias en el Campo Misionero", "cover_title"), p("Episodio 5 - Cuando la sangre no para", "cover_subtitle"), p("Heridas y sangrado abundante", "cover_subtitle"), p("Cómo controlar una hemorragia, reconocer señales de peligro, proteger a la persona y organizar ayuda a tiempo.", "cover_body"), p("La prioridad no es adivinar qué se lesionó: es hacer presión, observar a la persona y poner en marcha la ayuda.", "box")]
    result += [p("PRIMERO", "eyebrow"), p("Haz seguro el lugar y organiza al equipo", "h2"), p("Antes de acercarte, mira si todavía existe peligro. Si la herramienta sigue funcionando o el terreno es inestable, resuelve ese riesgo primero. Después, reparte tareas: una persona mantiene la presión, otra pide ayuda y otra prepara el transporte.", "body"), p("Un sangrado abundante es una urgencia real aunque la persona todavía pueda hablar.", "box")]
    result += [p("CONTROLAR LA SANGRE", "eyebrow"), p("Presión directa, firme y continua", "h2"), p("Coloca un paño limpio, una toalla, gasas o la ropa más limpia justo encima de la herida. Aprieta con las dos manos y mantén la presión sin soltar.", "body_big"), bullets(["No levantes el paño para comprobar si ya paró.", "Si se empapa, no lo retires: coloca otro encima y aprieta más fuerte.", "La presión firme ayuda al cuerpo a formar un coágulo."]), p("No pongas tierra, ceniza, café, hierbas machacadas ni remedios caseros: aumentan el daño y el riesgo de infección.", "box"), Spacer(1, 0.2 * cm), p("Este material es educativo. No sustituye la atención profesional ni los servicios de emergencia locales.", "small"), PageBreak()]
    result += [p("OBJETOS CLAVADOS", "eyebrow"), p("No retires un objeto incrustado", "h2"), p("Si hay un cuchillo, clavo, metal, astilla grande u otro objeto clavado, déjalo quieto. Puede estar tapando por dentro la salida de sangre.", "body"), table([[p("Haz", "table_header"), p("No hagas", "table_header")], [p("Presiona a los lados, sin moverlo. Protege la zona y busca ayuda.", "table_left"), p("No tires del objeto ni presiones directamente encima.", "table_left")]], [7.5 * cm, 7.5 * cm], header=True), Spacer(1, 0.3 * cm)]
    result += [p("MIRA A LA PERSONA COMPLETA", "eyebrow"), p("Señales de pérdida importante de sangre", "h2"), p("Observa si aparece palidez intensa, piel fría o pegajosa, mucha sed, mareo, debilidad, respuesta lenta, somnolencia, confusión o desmayo.", "body_big"), p("Estos signos pueden indicar que el cuerpo ya no tiene suficiente sangre circulando. Es grave: necesita orientación médica y traslado sin perder tiempo.", "box"), p("La persona que sangra también pierde calor. Sécala si está mojada, evita el suelo frío y cúbrela con una manta o chaqueta.", "body")]
    result += [p("COMUNICACIÓN Y TRASLADO", "eyebrow"), p("Pide ayuda temprano y describe lo que ves", "h2"), bullets(["Edad aproximada y qué causó la herida.", "Si la sangre empapa los paños rápidamente.", "Si está pálida, fría, mareada o responde más lento.", "En qué comunidad están y qué transporte utilizarán."]), p("No esperes a que un sangrado fuerte se corte solo. No pierdas tiempo buscando medicamentos que no hacen falta y no envíes a la persona sola.", "box")]
    result += [p("TRES IDEAS PARA RECORDAR", "eyebrow"), table([[p("1", "table_header"), p("Un sangrado abundante es una urgencia aunque la persona todavía hable.", "strong")], [p("2", "table_header"), p("Mantén la presión firme, no retires el paño y protege del frío.", "strong")], [p("3", "table_header"), p("En lugares aislados, pedir ayuda y comenzar el traslado a tiempo salva vidas.", "strong")]], [1.2 * cm, 13.8 * cm]), Spacer(1, 0.4 * cm), p("Sigue siempre las indicaciones de los servicios locales y de los profesionales que te orienten.", "small")]
    return result


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=1.25 * cm, leftMargin=1.25 * cm, topMargin=1.15 * cm, bottomMargin=1.45 * cm, title="Emergencias en el Campo Misionero - Episodio 5", author="Missionary Medical Care", subject="MMC Academia")
    doc.build(compact_story(), onFirstPage=cover_page, onLaterPages=footer)
    shutil.copyfile(OUTPUT, PUBLIC_OUTPUT)
    print(OUTPUT)
    print(PUBLIC_OUTPUT)


if __name__ == "__main__":
    main()
