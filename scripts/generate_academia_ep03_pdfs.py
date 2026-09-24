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

PAGE_W, PAGE_H = A4
BLACK = colors.HexColor("#111111")
TEXT = colors.HexColor("#2B2B2B")
GRAY = colors.HexColor("#666666")
MID_GRAY = colors.HexColor("#BDBDBD")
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


def styles():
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
            fontSize=21,
            leading=26,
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


S = styles()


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


def draw_watermark(canvas):
    canvas.saveState()
    if hasattr(canvas, "setFillAlpha"):
        canvas.setFillAlpha(0.23)
    canvas.setFillColor(colors.HexColor("#F1F1F1"))
    canvas.setFont(BOLD, 46)
    canvas.translate(PAGE_W / 2, PAGE_H / 2)
    canvas.rotate(35)
    canvas.drawCentredString(0, 0, "MMC ACADEMIA")
    canvas.restoreState()


def draw_cover(canvas, doc):
    draw_watermark(canvas)
    canvas.saveState()
    canvas.setStrokeColor(BLACK)
    canvas.setLineWidth(1.4)
    canvas.line(1.7 * cm, PAGE_H - 1.7 * cm, PAGE_W - 1.7 * cm, PAGE_H - 1.7 * cm)
    canvas.line(1.7 * cm, 1.45 * cm, PAGE_W - 1.7 * cm, 1.45 * cm)
    canvas.restoreState()


def draw_footer(series):
    def inner(canvas, doc):
        draw_watermark(canvas)
        canvas.saveState()
        canvas.setStrokeColor(MID_GRAY)
        canvas.line(1.7 * cm, 1.32 * cm, PAGE_W - 1.7 * cm, 1.32 * cm)
        canvas.setFont(FONT, 8)
        canvas.setFillColor(GRAY)
        canvas.drawString(1.7 * cm, 0.88 * cm, f"MMC Academia - {series}")
        canvas.drawRightString(PAGE_W - 1.7 * cm, 0.88 * cm, f"Página {doc.page}")
        canvas.restoreState()

    return inner


def logo_or_space():
    if LOGO.exists():
        return Image(str(LOGO), width=4.0 * cm, height=4.0 * cm, kind="proportional")
    return Spacer(1, 0.2 * cm)


def cover(series, episode, subtitle, summary, disclaimer):
    return [
        Spacer(1, 0.7 * cm),
        logo_or_space(),
        Spacer(1, 0.35 * cm),
        p("MISSIONARY MEDICAL CARE", "cover_label"),
        p("MMC ACADEMIA", "cover_title"),
        Rule(BLACK, 1),
        Spacer(1, 0.75 * cm),
        p(series, "cover_title"),
        p(episode, "cover_subtitle"),
        p(summary, "cover_body"),
        Spacer(1, 0.65 * cm),
        p(subtitle, "box"),
        Spacer(1, 1.2 * cm),
        p(disclaimer, "small"),
        PageBreak(),
    ]


def emergencia_ep03_story():
    story = cover(
        "Emergencias en el Campo<br/>Misionero",
        "ABCDE: mirar antes de actuar",
        "Cómo establecer prioridades en una emergencia",
        "Guía práctica para usar ABCDE como forma simple de observar, ordenar prioridades y pedir ayuda a tiempo.",
        "Este material es educativo. No evalúa síntomas individuales, no ofrece diagnósticos ni tratamientos y no sustituye la atención profesional. Ante una emergencia, utiliza los servicios locales disponibles.",
    )
    story.extend(
        [
            p("GUÍA DE REPASO", "eyebrow"),
            p("La meta no es hacer muchas cosas al mismo tiempo", "h2"),
            p(
                "Cuando una persona cae, se confunde o empeora, el equipo puede desordenarse: unos preguntan, otros buscan medicamentos y nadie sabe quién organiza la ayuda.",
                "body_big",
            ),
            p(
                "En los primeros minutos, lo más importante es mirar primero lo que puede amenazar la vida y pedir ayuda temprano si la persona empeora.",
                "box",
            ),
            p("ABCDE aquí no es un protocolo clínico para reemplazar profesionales. Es una forma sencilla de observar prioridades.", "strong"),
            bullets(
                [
                    "A - Vía aérea: ¿puede hablar? ¿El aire entra y sale?",
                    "B - Respiración: ¿respira? ¿Respira con esfuerzo o de forma irregular?",
                    "C - Circulación: ¿hay sangrado importante? ¿Está pálido, frío o muy débil?",
                    "D - Estado neurológico: ¿responde normalmente o está confundido?",
                    "E - Exposición y entorno: ¿hay lesiones, calor, frío, agua, altura u otros peligros?",
                ]
            ),
            PageBreak(),
            p("TARJETA ABCDE", "eyebrow"),
            p("Observar primero lo más importante", "h2"),
            simple_table(
                [
                    [p("Letra", "table_header"), p("Pregunta simple", "table_header"), p("Señal de cuidado", "table_header")],
                    [p("A", "table_left"), p("¿Puede hablar con claridad?"), p("No habla, hace sonidos extraños, parece ahogarse o deja de responder.")],
                    [p("B", "table_left"), p("¿Cómo respira?"), p("Mucho esfuerzo, color extraño, respiración muy rápida, lenta o irregular.")],
                    [p("C", "table_left"), p("¿Hay sangrado o deterioro general?"), p("Sangrado importante, palidez, sudor frío, debilidad, confusión o empeoramiento.")],
                    [p("D", "table_left"), p("¿Responde como de costumbre?"), p("Confusión, desmayo, convulsión, respuesta lenta o frases sin sentido.")],
                    [p("E", "table_left"), p("¿Qué más ocurrió y el lugar es seguro?"), p("Caída, herida, quemadura, mordedura, calor, frío, agua, altura o peligro ambiental.")],
                ],
                [1.3 * cm, 6.0 * cm, 7.7 * cm],
                header=True,
            ),
            Spacer(1, 0.6 * cm),
            p("Si encuentras un problema importante, no te distraigas con detalles menores. Comunica lo observado y busca el nivel de atención adecuado.", "box"),
            PageBreak(),
            p("QUÉ EVITAR", "eyebrow"),
            p("Errores frecuentes en los primeros minutos", "h2"),
            simple_table(
                [
                    [p("Error", "table_header"), p("Alternativa segura", "table_header")],
                    [p("Acercarse sin mirar si el lugar es seguro", "table_left"), p("Primero observa si hay riesgo para la persona o el equipo.")],
                    [p("Comenzar por lo menos importante", "table_left"), p("Mira primero respiración, sangrado, respuesta y deterioro.")],
                    [p("Asumir que está bien porque todavía habla", "table_left"), p("Compara: ¿está igual, mejor o peor?")],
                    [p("Buscar medicamentos antes de entender qué ocurre", "table_left"), p("No mediques por presión o costumbre; pide ayuda si hay alarma.")],
                    [p("Esperar demasiado para pedir ayuda", "table_left"), p("Si la persona empeora, pedir ayuda temprano también es cuidar.")],
                ],
                [6.2 * cm, 8.8 * cm],
                header=True,
            ),
            Spacer(1, 0.55 * cm),
            p("No introduzcas dedos u objetos en la boca. No hagas maniobras que no conoces. No sujetes por la fuerza a una persona con convulsión.", "box"),
            PageBreak(),
            p("COMUNICACIÓN", "eyebrow"),
            p("Cómo pedir ayuda con información clara", "h2"),
            p("Cuando llames o escribas al servicio local, describe lo que ves. No necesitas inventar una explicación.", "body_big"),
            simple_table(
                [
                    [p("Dato", "table_header"), p("Qué decir", "table_header")],
                    [p("Quién", "table_left"), p("Persona afectada, edad aproximada si es pertinente y situación básica.")],
                    [p("Dónde", "table_left"), p("Lugar exacto y cómo llegar.")],
                    [p("Qué ocurrió", "table_left"), p("Cayó, se confundió, empezó a respirar mal, sangra, tuvo convulsión, etc.")],
                    [p("Cuándo", "table_left"), p("Hora aproximada o cuánto tiempo lleva así.")],
                    [p("Cómo está ahora", "table_left"), p("Respira, habla, responde, sangra, está pálida o empeora.")],
                    [p("Qué recursos hay", "table_left"), p("Transporte, comunicación, distancia, ayuda local disponible.")],
                ],
                [4.1 * cm, 10.9 * cm],
                header=True,
            ),
            Spacer(1, 0.55 * cm),
            p("Frase útil: “No sé la causa, pero la persona está empeorando, responde más despacio y respira diferente”.", "box"),
            PageBreak(),
            p("PARA EQUIPO Y FAMILIA", "eyebrow"),
            p("Organizar roles reduce el desorden", "h2"),
            bullets(
                [
                    "Una persona observa a la persona afectada y compara cambios.",
                    "Una persona busca contactos locales o el servicio sanitario disponible.",
                    "Una persona prepara información clara para la llamada.",
                    "Una persona organiza transporte si el sistema local lo indica.",
                    "Todos protegen privacidad, dignidad y seguridad.",
                ]
            ),
            p("Tres ideas para recordar", "h2"),
            simple_table(
                [
                    [p("1", "table_header"), p("Organiza los primeros minutos.")],
                    [p("2", "table_header"), p("Observa amenazas importantes antes de detalles menores.")],
                    [p("3", "table_header"), p("Si la persona empeora, pide ayuda temprano.")],
                ],
                [1.2 * cm, 13.8 * cm],
            ),
            Spacer(1, 0.7 * cm),
            Rule(BLACK, 1),
            Spacer(1, 0.45 * cm),
            p("MMC Academia - Missionary Medical Care", "strong"),
            p("Cuidar también significa reconocer límites y buscar ayuda a tiempo.", "small"),
        ]
    )
    return story


def medicina_ep03_story():
    story = cover(
        "Medicina y Misión",
        "LA DIGNIDAD HUMANA",
        "¿DE DÓNDE VIENE NUESTRO VALOR?",
        "Guía de estudio sobre el fundamento cristiano de la dignidad humana y sus consecuencias para la medicina, la ética y la misión.",
        "Este material es educativo y formativo. No sustituye formación bíblica, ética o clínica formal; ayuda a estudiar el episodio y preparar reflexión responsable.",
    )
    story.extend(
        [
            p("GUÍA DE ESTUDIO", "eyebrow"),
            p("La pregunta central", "h2"),
            p(
                "Dos personas pueden tener capacidades muy diferentes: una puede ser joven, saludable e independiente; otra puede tener demencia avanzada y depender de otros para casi todo.",
                "body_big",
            ),
            p("La pregunta no es si tienen las mismas capacidades. La pregunta es si tienen la misma dignidad.", "box"),
            p("El episodio responde desde la cosmovisión cristiana: la dignidad humana no nace de lo que una persona produce, entiende, decide o puede hacer. Nace de quién es delante de Dios.", "body_big"),
            p("Secuencia del razonamiento", "h2"),
            simple_table(
                [
                    [p("Paso", "table_header"), p("Idea", "table_header")],
                    [p("1", "table_left"), p("Las capacidades humanas cambian: salud, autonomía, memoria, comunicación y productividad.")],
                    [p("2", "table_left"), p("La medicina puede medir capacidades, pero no mide el valor de una persona.")],
                    [p("3", "table_left"), p("La pregunta por el valor es filosófica, ética y, para el cristiano, también teológica.")],
                    [p("4", "table_left"), p("La Escritura fundamenta la dignidad humana en la creación a imagen de Dios.")],
                    [p("5", "table_left"), p("Esa convicción cambia la forma de cuidar al paciente vulnerable.")],
                ],
                [1.4 * cm, 13.6 * cm],
                header=True,
            ),
            PageBreak(),
            p("IMAGO DEI", "eyebrow"),
            p("El fundamento cristiano de la dignidad", "h2"),
            p("Desde la perspectiva cristiana, el ser humano no es Dios. Es criatura. Pero es una criatura creada a imagen de Dios.", "body_big"),
            bullets(
                [
                    "Génesis 1:26-27 presenta al ser humano como creado a imagen de Dios.",
                    "Génesis 9:6 muestra que esta referencia continúa después de la caída.",
                    "Santiago 3:9 conecta la forma de hablar del prójimo con su semejanza a Dios.",
                    "Por eso, lo que creemos sobre el ser humano afecta la manera como tratamos al ser humano.",
                ]
            ),
            p("No estamos diciendo que la medicina haya demostrado científicamente la Imago Dei. Estamos haciendo una afirmación teológica basada en la Escritura, con consecuencias éticas y prácticas para la medicina.", "box"),
            p("Frase clave", "h2"),
            p("La enfermedad puede cambiar nuestras capacidades, pero no elimina nuestra dignidad.", "box"),
            PageBreak(),
            p("DISTINCIONES NECESARIAS", "eyebrow"),
            p("Dignidad, autonomía y tratamiento", "h2"),
            simple_table(
                [
                    [p("Tema", "table_header"), p("Aclaración", "table_header")],
                    [p("Dignidad", "table_left"), p("Habla del valor de la persona. No desaparece por enfermedad, dependencia, discapacidad o final de vida.")],
                    [p("Autonomía", "table_left"), p("Es una capacidad importante, pero puede estar limitada o ausente. No es lo mismo que dignidad.")],
                    [p("Tratamiento", "table_left"), p("Reconocer dignidad no significa hacer todo lo técnicamente posible en cualquier circunstancia.")],
                    [p("Cuidado", "table_left"), p("Cuando ya no podemos curar, todavía podemos cuidar: aliviar, escuchar, acompañar y respetar.")],
                ],
                [4.0 * cm, 11.0 * cm],
                header=True,
            ),
            Spacer(1, 0.6 * cm),
            p("Dignidad no elimina el razonamiento clínico. Dignidad orienta la manera de cuidar.", "box"),
            p("Medicina Encarnada", "h2"),
            p("Ver a la persona antes que al diagnóstico.", "box"),
            bullets(
                [
                    "No estamos delante solamente de una demencia, sino de una persona.",
                    "No estamos delante solamente de una discapacidad, sino de una persona.",
                    "No estamos delante solamente de un cáncer avanzado, sino de una persona.",
                    "El diagnóstico importa, pero el paciente es más que su diagnóstico.",
                ]
            ),
            PageBreak(),
            p("MISIÓN Y ÉTICA", "eyebrow"),
            p("Servir sin manipular", "h2"),
            p("La vulnerabilidad de un paciente nunca debe convertirse en una herramienta de presión religiosa.", "body_big"),
            bullets(
                [
                    "No cuidamos para conseguir algo de la persona.",
                    "No cuidamos para conseguir una conversión.",
                    "La atención médica no debe condicionarse a que alguien acepte nuestra fe.",
                    "Servimos con excelencia, respeto, compasión, verdad y libertad de conciencia.",
                ]
            ),
            p("Aplicación para el estudiante", "h2"),
            simple_table(
                [
                    [p("Pregunta", "table_header"), p("Reflexión", "table_header")],
                    [p("¿Qué puedo medir?", "table_left"), p("Capacidades, signos, funciones, pronóstico y necesidades clínicas.")],
                    [p("¿Qué no debo reducir?", "table_left"), p("El valor de la persona a esas capacidades medibles.")],
                    [p("¿Qué cambia en mi cuidado?", "table_left"), p("Miro al paciente como persona, no como diagnóstico, carga o medio para otro fin.")],
                    [p("¿Qué protege la misión?", "table_left"), p("La libertad de conciencia y la dignidad del vulnerable.")],
                ],
                [5.0 * cm, 10.0 * cm],
                header=True,
            ),
            PageBreak(),
            p("TARJETA RÁPIDA", "eyebrow"),
            p("Para recordar después del video", "h2"),
            simple_table(
                [
                    [p("1", "table_header"), p("La medicina puede medir capacidades.")],
                    [p("2", "table_header"), p("La dignidad no depende de ellas.")],
                    [p("3", "table_header"), p("El fundamento cristiano de la dignidad está en la Imago Dei.")],
                    [p("4", "table_header"), p("La autonomía es una capacidad; la dignidad habla del valor de la persona.")],
                    [p("5", "table_header"), p("Cuando no podemos curar, todavía podemos cuidar.")],
                    [p("6", "table_header"), p("La misión cristiana sirve sin manipulación.")],
                ],
                [1.2 * cm, 13.8 * cm],
            ),
            Spacer(1, 0.7 * cm),
            Rule(BLACK, 1),
            Spacer(1, 0.45 * cm),
            p("Pregunta final", "h3"),
            p("¿Cómo debo cuidar a esta persona que ha sido creada a imagen de Dios?", "box"),
        ]
    )
    return story


def build_pdf(filename, title, series, story):
    global _page_breaks_remaining
    _page_breaks_remaining = 1
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    output = OUTPUT_DIR / filename
    public_output = PUBLIC_DIR / filename
    doc = SimpleDocTemplate(
        str(output),
        pagesize=A4,
        rightMargin=1.7 * cm,
        leftMargin=1.7 * cm,
        topMargin=1.7 * cm,
        bottomMargin=1.85 * cm,
        title=title,
        author="Missionary Medical Care",
        subject="MMC Academia",
    )
    doc.build(story, onFirstPage=draw_cover, onLaterPages=draw_footer(series))
    shutil.copyfile(output, public_output)
    return output, public_output


def main():
    outputs = []
    outputs.append(
        build_pdf(
            "emergencias-campo-misionero-ep03-los-primeros-minutos.pdf",
            "Emergencias en el Campo Misionero - Episodio 3",
            "Emergencias en el Campo Misionero",
            emergencia_ep03_story(),
        )
    )
    outputs.append(
        build_pdf(
            "medicina-y-mision-ep03-la-dignidad-humana.pdf",
            "Medicina y Misión - Episodio 3",
            "Medicina y Misión",
            medicina_ep03_story(),
        )
    )
    for output, public_output in outputs:
        print(output)
        print(public_output)


if __name__ == "__main__":
    main()
