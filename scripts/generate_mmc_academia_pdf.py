from pathlib import Path
import shutil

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
OUTPUT_DIR = ROOT / "output" / "pdf"
PUBLIC_DIR = ROOT / "public" / "resources" / "mmc-academia"
OUTPUT = OUTPUT_DIR / "emergencias-campo-misionero-ep01.pdf"
PUBLIC_OUTPUT = PUBLIC_DIR / "emergencias-campo-misionero-ep01.pdf"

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

_page_breaks_remaining = 1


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
            fontSize=45,
            leading=49,
            textColor=BLACK,
            alignment=TA_LEFT,
            spaceAfter=16,
        ),
        "cover_subtitle": ParagraphStyle(
            "cover_subtitle",
            parent=base["Normal"],
            fontName=BOLD,
            fontSize=22,
            leading=27,
            textColor=TEXT,
            alignment=TA_LEFT,
            spaceAfter=22,
        ),
        "cover_body": ParagraphStyle(
            "cover_body",
            parent=base["Normal"],
            fontName=FONT,
            fontSize=15,
            leading=23,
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
            spaceBefore=10,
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
            spaceAfter=6,
        ),
        "body": ParagraphStyle(
            "body",
            parent=base["BodyText"],
            fontName=FONT,
            fontSize=11.5,
            leading=17,
            textColor=TEXT,
            spaceAfter=8,
        ),
        "body_big": ParagraphStyle(
            "body_big",
            parent=base["BodyText"],
            fontName=FONT,
            fontSize=13,
            leading=20,
            textColor=TEXT,
            spaceAfter=10,
        ),
        "strong": ParagraphStyle(
            "strong",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=12.5,
            leading=18,
            textColor=BLACK,
            spaceAfter=8,
        ),
        "box": ParagraphStyle(
            "box",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=13,
            leading=18,
            textColor=BLACK,
            borderColor=MID_GRAY,
            borderWidth=0.8,
            borderPadding=9,
            backColor=PALE_GRAY,
            spaceBefore=8,
            spaceAfter=12,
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
            fontSize=11,
            leading=14,
            textColor=WHITE,
            alignment=TA_CENTER,
        ),
        "table_left": ParagraphStyle(
            "table_left",
            parent=base["BodyText"],
            fontName=BOLD,
            fontSize=11,
            leading=15,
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
        spaceAfter=8,
    )


def draw_watermark(canvas):
    canvas.saveState()
    if hasattr(canvas, "setFillAlpha"):
        canvas.setFillAlpha(0.28)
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
    table = Table(rows, colWidths=col_widths)
    style = [
        ("BOX", (0, 0), (-1, -1), 0.8, BLACK),
        ("INNERGRID", (0, 0), (-1, -1), 0.5, MID_GRAY),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
    ]
    if header:
        style.extend(
            [
                ("BACKGROUND", (0, 0), (-1, 0), BLACK),
                ("TEXTCOLOR", (0, 0), (-1, 0), WHITE),
            ]
        )
    else:
        style.append(("BACKGROUND", (0, 0), (-1, -1), WHITE))
    table.setStyle(TableStyle(style))
    return table


def build_story():
    story = []

    story.extend(
        [
            Spacer(1, 1.4 * cm),
            p("MISSIONARY MEDICAL CARE", "cover_label"),
            p("MMC ACADEMIA", "cover_title"),
            Rule(BLACK, 1),
            Spacer(1, 1.0 * cm),
            p("Emergencias en el Campo<br/>Misionero", "cover_title"),
            p("Episodio 1 - Cuando la ayuda está lejos", "cover_subtitle"),
            p(
                "Medicina práctica para reconocer gravedad, actuar con seguridad, organizar recursos y decidir cuándo consultar, referir o trasladar.",
                "cover_body",
            ),
            Spacer(1, 1.0 * cm),
            p("Preparación simple para misioneros, familias y equipos en lugares donde la ayuda puede estar lejos.", "box"),
            Spacer(1, 2.3 * cm),
            p(
                "Este material es educativo. No reemplaza a un médico, a los servicios de emergencia ni a un hospital cuando sean necesarios.",
                "small",
            ),
            PageBreak(),
        ]
    )

    story.extend(
        [
            p("GUÍA DE REPASO", "eyebrow"),
            p("¿Qué hacer cuando ocurre una emergencia?", "h2"),
            p(
                "Cuando algo grave ocurre en un lugar remoto, no siempre podemos resolver todo. Pero sí podemos dar pasos seguros.",
                "body_big",
            ),
            p(
                "La primera meta no es encontrar un diagnóstico perfecto. La primera meta es reconocer si hay peligro, hacer lo básico con calma y pedir ayuda a tiempo.",
                "box",
            ),
            p("En una emergencia recuerda estas ideas:", "strong"),
            bullets(
                [
                    "Mira primero si la persona está despierta, respira y puede hablar.",
                    "No hagas procedimientos para los que no tienes preparación.",
                    "No des medicamentos por costumbre o por presión.",
                    "Organiza temprano la ayuda, la comunicación y el transporte.",
                    "Si la persona puede empeorar, no esperes demasiado.",
                ]
            ),
            p("En el campo, el tiempo y la distancia también importan.", "box"),
            p("Antes de decidir, pregunta:", "strong"),
            bullets(
                [
                    "¿Dónde estamos?",
                    "¿A qué distancia está el lugar con más ayuda?",
                    "¿Tenemos transporte?",
                    "¿Podemos llamar o escribir a un profesional de salud?",
                    "¿Qué recursos tenemos ahora mismo?",
                    "¿La persona puede empeorar si esperamos?",
                ]
            ),
            PageBreak(),
            p("PASOS BÁSICOS", "eyebrow"),
            p("Tres pasos para pensar con claridad", "h2"),
        ]
    )

    flow = simple_table(
        [
            [p("1. RECONOCER", "table_header"), p("2. HACER LO SEGURO", "table_header"), p("3. DECIDIR", "table_header")],
            [
                p("Ver si hay peligro inmediato para la vida."),
                p("Hacer solo lo que sabes hacer y puedes hacer con seguridad."),
                p("Decidir si puede quedarse, si debes consultar o si necesita traslado."),
            ],
        ],
        [5.0 * cm, 5.0 * cm, 5.0 * cm],
        header=True,
    )
    story.extend(
        [
            flow,
            Spacer(1, 0.5 * cm),
            p("1. Reconocer", "h3"),
            p("Observa. ¿Está consciente? ¿Respira? ¿Puede hablar? ¿Está empeorando? ¿Hay algo que amenaza su vida ahora?"),
            p("2. Hacer lo seguro", "h3"),
            p("Haz solo medidas necesarias, posibles y seguras. Si algo supera tu entrenamiento, pide ayuda. Reconocer límites también protege al paciente."),
            p("3. Decidir", "h3"),
            p("Pregunta con calma: ¿esta persona puede permanecer aquí con seguridad o necesita atención en otro lugar?"),
            p("A veces la mejor ayuda es organizar bien y a tiempo el camino hacia un nivel superior de atención.", "box"),
            PageBreak(),
            p("PREGUNTAS PRÁCTICAS", "eyebrow"),
            p("Cinco preguntas ante una emergencia", "h2"),
        ]
    )

    questions = [
        ("1", "¿Es una emergencia?", "¿Hay señales de gravedad o de empeoramiento?"),
        ("2", "¿Qué amenaza la vida primero?", "Piensa en lo más urgente antes de buscar explicaciones difíciles."),
        ("3", "¿Qué puedo hacer ahora con seguridad?", "Haz solo lo compatible con tu preparación y recursos."),
        ("4", "¿A quién necesito consultar?", "Busca ayuda profesional cuando la situación lo requiere."),
        ("5", "¿Necesita traslado o referencia?", "Considera gravedad, distancia, transporte y riesgo de empeorar."),
    ]
    story.extend(
        [
            simple_table(
                [[p(num, "table_header"), p(f"<b>{title}</b><br/>{body}")] for num, title, body in questions],
                [1.1 * cm, 14.0 * cm],
                header=False,
            ),
            Spacer(1, 0.55 * cm),
            p("También es importante saber qué no hacer", "h2"),
            bullets(
                [
                    "No intentes resolver todo si no tienes recursos.",
                    "No retrases una consulta o traslado por querer estar seguro al cien por ciento.",
                    "No actúes por miedo, presión o improvisación.",
                    "No ignores que el camino, la noche, la distancia y la comunicación también pueden aumentar el riesgo.",
                ]
            ),
            PageBreak(),
            p("TELEMEDICINA", "eyebrow"),
            p("Pedir ayuda con información clara", "h2"),
            p("Una teleconsulta ayuda más cuando la información llega ordenada. No basta decir: “tengo un paciente enfermo”."),
            p("Intenta responder estas preguntas antes o durante la consulta:", "strong"),
            simple_table(
                [
                    [p("¿Qué pasó?", "table_left"), p("Explica el problema principal.")],
                    [p("¿Cuándo comenzó?", "table_left"), p("Minutos, horas o días.")],
                    [p("¿Cómo está ahora?", "table_left"), p("Consciente, respirando, hablando, con dolor o empeorando.")],
                    [p("¿Qué observaste?", "table_left"), p("Datos simples que pudiste ver o medir con seguridad.")],
                    [p("¿Qué hiciste?", "table_left"), p("Medidas ya realizadas.")],
                    [p("¿Cómo respondió?", "table_left"), p("Mejor, igual o peor.")],
                    [p("¿Qué decisión necesitas tomar?", "table_left"), p("Observar, consultar, trasladar o actuar mientras llega ayuda.")],
                ],
                [5.0 * cm, 10.2 * cm],
            ),
            Spacer(1, 0.55 * cm),
            p("La meta de la consulta no es impresionar con palabras técnicas. La meta es tomar una decisión más segura.", "box"),
            PageBreak(),
            p("TARJETA RÁPIDA DE CAMPO", "eyebrow"),
            p("Ante una posible emergencia", "h2"),
        ]
    )

    card_items = [
        ("1. RECONOCE", "¿Hay peligro inmediato para la vida?"),
        ("2. PIENSA", "¿Qué problema necesita atención primero?"),
        ("3. ACTÚA", "¿Qué puedo hacer ahora de manera segura?"),
        ("4. CONSULTA", "¿Necesito apoyo profesional?"),
        ("5. DECIDE", "¿Puede permanecer aquí con seguridad?"),
        ("6. REFIERE / TRASLADA", "¿Necesita un nivel superior de atención?"),
    ]
    story.extend(
        [
            simple_table(
                [[p(title, "table_left"), p(body)] for title, body in card_items],
                [5.3 * cm, 9.9 * cm],
            ),
            Spacer(1, 0.7 * cm),
            Rule(BLACK, 1),
            Spacer(1, 0.45 * cm),
            p("Pregunta central", "h3"),
            p(
                "¿Cuál es la atención más segura que podemos ofrecer ahora, con lo que tenemos, y cuál es el próximo nivel de cuidado que esta persona necesita?",
                "strong",
            ),
            Spacer(1, 0.45 * cm),
            p("Recuerda", "h3"),
            p(
                "Estar preparado para una emergencia no significa saber hacerlo todo. Significa reconocer el problema, hacer lo que puedes de manera segura, pedir ayuda a tiempo y reconocer cuándo la persona necesita otro nivel de cuidado.",
                "body_big",
            ),
            Spacer(1, 0.65 * cm),
            p("MMC Academia - Missionary Medical Care", "strong"),
            p("Cuidando a quienes fueron enviados.", "small"),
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
        title="Emergencias en el Campo Misionero - Episodio 1",
        author="Missionary Medical Care",
        subject="MMC Academia",
    )
    doc.build(build_story(), onFirstPage=draw_cover, onLaterPages=draw_footer)
    shutil.copyfile(OUTPUT, PUBLIC_OUTPUT)
    print(OUTPUT)
    print(PUBLIC_OUTPUT)


if __name__ == "__main__":
    build_pdf()
