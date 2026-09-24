from pathlib import Path
import shutil

from PIL import Image as PILImage
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Flowable,
    Image,
    KeepTogether,
    ListFlowable,
    ListItem,
    PageBreak as ReportLabPageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
LOGO = ROOT / "public" / "mmc-logo-transparent.png"
SOURCE_IMAGE = Path("C:/Users/WIN 10/Downloads/ChatGPT Image 6 de set. de 2026, 11_06_57.png")
TMP_DIR = ROOT / "tmp" / "pdfs"
VISUAL_IMAGE = TMP_DIR / "emergencias-ep02-visual-grayscale.png"
OUTPUT_DIR = ROOT / "output" / "pdf"
PUBLIC_DIR = ROOT / "public" / "resources" / "mmc-academia"
OUTPUT = OUTPUT_DIR / "emergencias-campo-misionero-ep02-es-realmente-una-emergencia.pdf"
PUBLIC_OUTPUT = PUBLIC_DIR / OUTPUT.name

PAGE_W, PAGE_H = A4
BLACK = colors.HexColor("#111111")
TEXT = colors.HexColor("#2B2B2B")
GRAY = colors.HexColor("#666666")
MID_GRAY = colors.HexColor("#BDBDBD")
LIGHT_GRAY = colors.HexColor("#F1F1F1")
PALE_GRAY = colors.HexColor("#F8F8F8")
WHITE = colors.white


def register_fonts():
    font_dir = Path("C:/Windows/Fonts")
    regular = font_dir / "arial.ttf"
    bold = font_dir / "arialbd.ttf"
    if regular.exists() and bold.exists():
        pdfmetrics.registerFont(TTFont("MMCRegular", str(regular)))
        pdfmetrics.registerFont(TTFont("MMCBold", str(bold)))
        return "MMCRegular", "MMCBold"
    return "Helvetica", "Helvetica-Bold"


FONT, BOLD = register_fonts()

_page_breaks_remaining = 2


def PageBreak():
    global _page_breaks_remaining
    if _page_breaks_remaining > 0:
        _page_breaks_remaining -= 1
        return ReportLabPageBreak()
    return Spacer(1, 0.1 * cm)


class Rule(Flowable):
    def __init__(self, color=MID_GRAY, width=0.7):
        super().__init__()
        self.color = color
        self.width = width
        self.height = 0.16 * cm
        self.available_width = 0

    def wrap(self, availWidth, availHeight):
        self.available_width = availWidth
        return availWidth, self.height

    def draw(self):
        self.canv.setStrokeColor(self.color)
        self.canv.setLineWidth(self.width)
        self.canv.line(0, 0, self.available_width, 0)


def get_styles():
    base = getSampleStyleSheet()
    return {
        "cover_label": ParagraphStyle(
            "cover_label",
            parent=base["Normal"],
            fontName=BOLD,
            fontSize=10,
            leading=13,
            textColor=GRAY,
            alignment=TA_LEFT,
            spaceAfter=12,
        ),
        "cover_title": ParagraphStyle(
            "cover_title",
            parent=base["Title"],
            fontName=BOLD,
            fontSize=42,
            leading=46,
            textColor=BLACK,
            alignment=TA_LEFT,
            spaceAfter=14,
        ),
        "cover_subtitle": ParagraphStyle(
            "cover_subtitle",
            parent=base["Normal"],
            fontName=BOLD,
            fontSize=22,
            leading=27,
            textColor=TEXT,
            alignment=TA_LEFT,
            spaceAfter=18,
        ),
        "cover_body": ParagraphStyle(
            "cover_body",
            parent=base["Normal"],
            fontName=FONT,
            fontSize=14.5,
            leading=22,
            textColor=TEXT,
            alignment=TA_LEFT,
            spaceAfter=10,
        ),
        "eyebrow": ParagraphStyle(
            "eyebrow",
            parent=base["Normal"],
            fontName=BOLD,
            fontSize=9,
            leading=12,
            textColor=GRAY,
            spaceAfter=8,
        ),
        "h2": ParagraphStyle(
            "h2",
            parent=base["Heading2"],
            fontName=BOLD,
            fontSize=21,
            leading=25,
            textColor=BLACK,
            spaceBefore=8,
            spaceAfter=8,
        ),
        "h3": ParagraphStyle(
            "h3",
            parent=base["Heading3"],
            fontName=BOLD,
            fontSize=14,
            leading=18,
            textColor=BLACK,
            spaceBefore=6,
            spaceAfter=5,
        ),
        "body": ParagraphStyle(
            "body",
            parent=base["BodyText"],
            fontName=FONT,
            fontSize=11.2,
            leading=16.5,
            textColor=TEXT,
            spaceAfter=7,
        ),
        "body_big": ParagraphStyle(
            "body_big",
            parent=base["BodyText"],
            fontName=FONT,
            fontSize=13,
            leading=20,
            textColor=TEXT,
            spaceAfter=9,
        ),
        "strong": ParagraphStyle(
            "strong",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=12.5,
            leading=18,
            textColor=BLACK,
            spaceAfter=7,
        ),
        "box": ParagraphStyle(
            "box",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=12.5,
            leading=18,
            textColor=BLACK,
            borderColor=MID_GRAY,
            borderWidth=0.8,
            borderPadding=9,
            backColor=PALE_GRAY,
            spaceBefore=7,
            spaceAfter=10,
        ),
        "small": ParagraphStyle(
            "small",
            parent=base["BodyText"],
            fontName=FONT,
            fontSize=8,
            leading=11,
            textColor=GRAY,
        ),
        "table_header": ParagraphStyle(
            "table_header",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=10.5,
            leading=13.5,
            textColor=WHITE,
            alignment=TA_CENTER,
        ),
        "table_left": ParagraphStyle(
            "table_left",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=10.8,
            leading=14.5,
            textColor=BLACK,
        ),
    }


S = get_styles()


def p(text, style="body"):
    return Paragraph(text, S[style])


def bullets(items):
    return ListFlowable(
        [ListItem(p(item), leftIndent=8) for item in items],
        bulletType="bullet",
        leftIndent=15,
        bulletFontName=FONT,
        bulletFontSize=6,
        bulletColor=BLACK,
        spaceAfter=7,
    )


def draw_watermark(canvas):
    canvas.saveState()
    if hasattr(canvas, "setFillAlpha"):
        canvas.setFillAlpha(0.24)
    canvas.setFillColor(colors.HexColor("#F1F1F1"))
    canvas.setFont(BOLD, 46)
    canvas.translate(PAGE_W / 2, PAGE_H / 2)
    canvas.rotate(35)
    canvas.drawCentredString(0, 0, "MMC ACADEMIA")
    canvas.restoreState()


def draw_footer(canvas, doc):
    draw_watermark(canvas)
    canvas.saveState()
    canvas.setStrokeColor(MID_GRAY)
    canvas.line(1.7 * cm, 1.32 * cm, PAGE_W - 1.7 * cm, 1.32 * cm)
    canvas.setFont(FONT, 8)
    canvas.setFillColor(GRAY)
    canvas.drawString(1.7 * cm, 0.88 * cm, "MMC Academia - Emergencias en el Campo Misionero")
    canvas.drawRightString(PAGE_W - 1.7 * cm, 0.88 * cm, f"Página {doc.page}")
    canvas.restoreState()


def draw_cover(canvas, doc):
    draw_watermark(canvas)
    canvas.saveState()
    canvas.setStrokeColor(BLACK)
    canvas.setLineWidth(1.4)
    canvas.line(1.7 * cm, PAGE_H - 1.7 * cm, PAGE_W - 1.7 * cm, PAGE_H - 1.7 * cm)
    canvas.line(1.7 * cm, 1.45 * cm, PAGE_W - 1.7 * cm, 1.45 * cm)
    canvas.restoreState()


def simple_table(rows, col_widths, header=False):
    table = Table(rows, colWidths=col_widths, repeatRows=1 if header else 0)
    style = [
        ("BOX", (0, 0), (-1, -1), 0.8, BLACK),
        ("INNERGRID", (0, 0), (-1, -1), 0.5, MID_GRAY),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
        ("BACKGROUND", (0, 0), (-1, -1), WHITE),
    ]
    if header:
        style.extend(
            [
                ("BACKGROUND", (0, 0), (-1, 0), BLACK),
                ("TEXTCOLOR", (0, 0), (-1, 0), WHITE),
            ]
        )
    table.setStyle(TableStyle(style))
    return table


def prepare_visual_image():
    if not SOURCE_IMAGE.exists():
        return None
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    image = PILImage.open(SOURCE_IMAGE).convert("L")
    image = image.point(lambda x: 255 if x > 246 else x)
    image.save(VISUAL_IMAGE)
    return VISUAL_IMAGE


def cover_logo():
    if not LOGO.exists():
        return Spacer(1, 0.1 * cm)
    logo = Image(str(LOGO), width=4.0 * cm, height=4.0 * cm, kind="proportional")
    return logo


def build_story():
    visual = prepare_visual_image()
    story = []

    story.extend(
        [
            Spacer(1, 0.7 * cm),
            cover_logo(),
            Spacer(1, 0.4 * cm),
            p("MISSIONARY MEDICAL CARE", "cover_label"),
            p("MMC ACADEMIA", "cover_title"),
            Rule(BLACK, 1),
            Spacer(1, 0.8 * cm),
            p("Emergencias en el Campo<br/>Misionero", "cover_title"),
            p("Episodio 2 - ¿Es realmente una emergencia?", "cover_subtitle"),
            p(
                "Guía práctica para reconocer señales de alarma, describir lo que se observa y buscar ayuda sin esperar un diagnóstico.",
                "cover_body",
            ),
            Spacer(1, 0.7 * cm),
            p(
                "Una señal de alarma no es un diagnóstico. Es una razón para detenerse, observar con cuidado y buscar el nivel de atención necesario.",
                "box",
            ),
            Spacer(1, 1.6 * cm),
            p(
                "Este material es educativo. No evalúa síntomas individuales, no ofrece diagnósticos ni tratamientos y no sustituye una evaluación médica.",
                "small",
            ),
            p(
                "Si estás ante una emergencia, busca inmediatamente el servicio de emergencias, hospital o profesional de salud disponible en tu localidad.",
                "small",
            ),
            PageBreak(),
        ]
    )

    if visual:
        visual_img = Image(str(visual), width=12.3 * cm, height=21.8 * cm, kind="proportional")
        story.extend(
            [
                p("MAPA VISUAL", "eyebrow"),
                p("Reconoce señales de alarma", "h2"),
                p(
                    "Imagen de apoyo convertida a escala de grises para facilitar impresión. Úsala como resumen visual, no como diagnóstico.",
                    "body",
                ),
                Spacer(1, 0.15 * cm),
                visual_img,
                PageBreak(),
            ]
        )

    story.extend(
        [
            p("GUÍA DE REPASO", "eyebrow"),
            p("La pregunta correcta no es primero el nombre de la enfermedad", "h2"),
            p(
                "En el campo misionero muchas veces hay información incompleta. Puede no haber laboratorio, radiografía, ambulancia cercana o un profesional al lado.",
                "body_big",
            ),
            p(
                "Por eso, la primera tarea no es adivinar el diagnóstico. La primera tarea es reconocer si hay peligro, describir lo que vemos y pedir ayuda a tiempo.",
                "box",
            ),
            p("Es diferente decir:", "strong"),
            simple_table(
                [
                    [p("Evita afirmar sin evaluación", "table_header"), p("Prefiere describir lo observado", "table_header")],
                    [
                        p("“Está teniendo un infarto.”"),
                        p("“Tiene presión en el pecho, está sudando, está muy débil y está empeorando.”"),
                    ],
                ],
                [7.5 * cm, 7.5 * cm],
                header=True,
            ),
            Spacer(1, 0.5 * cm),
            p(
                "La segunda frase ayuda más porque entrega información concreta a quien puede evaluar y decidir.",
                "body_big",
            ),
            PageBreak(),
            p("SEÑALES DE ALARMA", "eyebrow"),
            p("Cambios que deben llamar la atención", "h2"),
            p(
                "No todas las molestias son emergencias, pero algunos cambios merecen ayuda urgente, especialmente si aparecen de forma intensa o empeoran.",
                "body_big",
            ),
            simple_table(
                [
                    [p("Señal", "table_header"), p("Qué observar", "table_header"), p("Qué hacer", "table_header")],
                    [
                        p("Dificultad importante para respirar", "table_left"),
                        p("No puede hablar con normalidad, respira con mucho esfuerzo, cambia de color o se agota."),
                        p("Busca ayuda urgente. No esperes a que deje de hablar por completo."),
                    ],
                    [
                        p("Cambio importante en la respuesta", "table_left"),
                        p("Confusión, somnolencia extrema, desmayo, convulsión o no responde como de costumbre."),
                        p("Protege a la persona de peligros cercanos y busca ayuda. No metas objetos en la boca ni sujetes por la fuerza."),
                    ],
                    [
                        p("Sangrado importante o que no se controla", "table_left"),
                        p("Sangrado persistente, palidez, piel fría, debilidad intensa, confusión o empeoramiento."),
                        p("Aplica solo medidas básicas para las que estás entrenado y busca atención profesional."),
                    ],
                    [
                        p("Dolor intenso o combinación preocupante", "table_left"),
                        p("Dolor en el pecho con falta de aire, sudor frío, desmayo o malestar intenso; dolor fuerte tras trauma; dolor de cabeza repentino con cambios neurológicos."),
                        p("No pierdas tiempo buscando un nombre. Describe lo observado y pide ayuda."),
                    ],
                    [
                        p("Fiebre o malestar con deterioro rápido", "table_left"),
                        p("La persona empeora, no bebe, respira mal, se confunde, queda muy débil o aparecen manchas preocupantes."),
                        p("Busca ayuda con prontitud, especialmente en niños, embarazadas o personas con enfermedades previas."),
                    ],
                ],
                [4.2 * cm, 5.6 * cm, 5.2 * cm],
                header=True,
            ),
            PageBreak(),
            p("PRIMEROS MINUTOS", "eyebrow"),
            p("Qué hacer sin improvisar", "h2"),
            p(
                "Cuando alguien empeora, la ansiedad puede llevarnos a medicar, discutir diagnósticos o enviar mensajes vagos. Lo más útil es ordenar la observación.",
                "body_big",
            ),
            p("Usa estas preguntas sencillas:", "strong"),
            bullets(
                [
                    "¿Qué está ocurriendo?",
                    "¿Qué cambio me preocupa?",
                    "¿Está empeorando?",
                    "¿Qué puedo describir sin suponer?",
                    "¿Qué servicio local puede ayudar ahora?",
                ]
            ),
            p("Cinco errores frecuentes", "h2"),
            simple_table(
                [
                    [p("Error", "table_header"), p("Por qué es peligroso", "table_header")],
                    [p("Esperar porque la persona todavía camina o conversa", "table_left"), p("Alguien puede parecer estable y empeorar después.")],
                    [p("Buscar primero un medicamento", "table_left"), p("Puede no corresponder, causar daño o retrasar la atención adecuada.")],
                    [p("Discutir demasiado el nombre de la enfermedad", "table_left"), p("El diagnóstico completo requiere evaluación profesional.")],
                    [p("Enviar mensajes vagos", "table_left"), p("“Está muy mal” ayuda menos que explicar qué cambió y cuándo comenzó.")],
                    [p("Pensar que pedir ayuda es fracasar", "table_left"), p("Pedir ayuda temprano es una decisión de cuidado.")],
                ],
                [6.5 * cm, 8.5 * cm],
                header=True,
            ),
            PageBreak(),
            p("COMUNICACIÓN", "eyebrow"),
            p("Cómo pedir ayuda con claridad", "h2"),
            p(
                "La información clara puede ayudar al servicio local, al centro de salud o al profesional disponible a tomar mejores decisiones.",
                "body_big",
            ),
            simple_table(
                [
                    [p("Pregunta", "table_header"), p("Respuesta esperada", "table_header")],
                    [p("¿Quién necesita ayuda?", "table_left"), p("Identifica a la persona solo de manera apropiada para el servicio que la atenderá.")],
                    [p("¿Dónde está?", "table_left"), p("Lugar actual y cómo llegar.")],
                    [p("¿Qué ocurrió?", "table_left"), p("Problema principal contado con palabras simples.")],
                    [p("¿Cuándo comenzó?", "table_left"), p("Hora aproximada o tiempo desde el inicio.")],
                    [p("¿Cómo está ahora?", "table_left"), p("Respira, responde, habla, está pálida, sangra, tiene dolor o empeora.")],
                    [p("¿Qué se hizo?", "table_left"), p("Solo medidas ya realizadas, sin exagerar ni ocultar.")],
                    [p("¿Qué no sabes?", "table_left"), p("Si no sabes algo, di: “No lo sé”.")],
                ],
                [5.0 * cm, 10.2 * cm],
                header=True,
            ),
            Spacer(1, 0.55 * cm),
            p(
                "No conviertas una sospecha en un hecho. Describe lo que observas.",
                "box",
            ),
            PageBreak(),
            p("PRIVACIDAD Y CUIDADO", "eyebrow"),
            p("Busca ayuda sin exponer a la persona", "h2"),
            p(
                "En una emergencia, cuidar también significa proteger la privacidad y la seguridad de la persona, su familia y el equipo.",
                "body_big",
            ),
            bullets(
                [
                    "No publiques nombres, fotos, ubicaciones, documentos ni historias clínicas en redes o comentarios.",
                    "No uses los canales de MMC para emergencias.",
                    "Usa los servicios sanitarios disponibles en la localidad.",
                    "Comparte datos personales solo con quien participa legítimamente en la atención.",
                    "Si hay contexto sensible, reduce la exposición innecesaria.",
                ]
            ),
            p("Actividad para familia o equipo", "h2"),
            p(
                "Conversen sobre tres cambios que les harían buscar ayuda con urgencia: dificultad importante para respirar, alteración marcada de la respuesta o sangrado que no se controla.",
                "body_big",
            ),
            p(
                "Después definan qué servicio local usarían y quién puede ayudar con idioma, comunicación o transporte. No intenten crear un diagnóstico ni enviar información a MMC.",
                "body_big",
            ),
            p("Recuerda estas tres ideas", "h2"),
            simple_table(
                [
                    [p("1", "table_header"), p("Una señal de alarma no es un diagnóstico.")],
                    [p("2", "table_header"), p("Un cambio que empeora merece atención.")],
                    [p("3", "table_header"), p("Pedir ayuda temprano también es cuidar.")],
                ],
                [1.2 * cm, 13.8 * cm],
                header=False,
            ),
        ]
    )
    return story


def build_pdf():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        rightMargin=1.7 * cm,
        leftMargin=1.7 * cm,
        topMargin=1.7 * cm,
        bottomMargin=1.85 * cm,
        title="Emergencias en el Campo Misionero - Episodio 2",
        author="Missionary Medical Care",
        subject="MMC Academia",
    )
    doc.build(build_story(), onFirstPage=draw_cover, onLaterPages=draw_footer)
    shutil.copyfile(OUTPUT, PUBLIC_OUTPUT)
    print(OUTPUT)
    print(PUBLIC_OUTPUT)


if __name__ == "__main__":
    build_pdf()
