import { ArrowLeft, Download, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { AcademyEducationalNotice } from '../components/AcademyEducationalNotice';

export function RaciocinioBiblicoPage() {
  const { language } = useLanguage();
  const t = (es: string, pt: string, en: string) => language === 'PT' ? pt : language === 'EN' ? en : es;

  const episodes = [
    {
      number: '01',
      title: t('Verdad objetiva y raciocinio bíblico', 'Verdade objetiva e raciocínio bíblico', 'Objective truth and biblical reasoning'),
      body: t('Observar, formular hipótesis, reconocer sesgos y buscar evidencias antes de llegar a una conclusión.', 'Observar, formular hipóteses, reconhecer vieses e buscar evidências antes de chegar a uma conclusão.', 'Observe, form hypotheses, recognize bias, and seek evidence before reaching a conclusion.'),
      url: 'https://www.instagram.com/reel/DdcXOMmt20M/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep01.pdf',
    },
    {
      number: '02',
      title: t('¿Tu fe está en piloto automático?', 'Sua fé está no piloto automático?', 'Is your faith on autopilot?'),
      body: t('Una invitación a examinar cómo pensamos, creemos y respondemos delante de Dios.', 'Um convite para examinar como pensamos, cremos e respondemos diante de Deus.', 'An invitation to examine how we think, believe, and respond before God.'),
      url: 'https://www.instagram.com/reel/DdeLh7WxiZG/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep02.pdf',
    },
    {
      number: '03',
      title: t('¿Se puede cauterizar la conciencia?', 'É possível cauterizar a consciência?', 'Can the conscience be seared?'),
      body: t('Una reflexión sobre la conciencia, la insensibilidad espiritual y la necesidad de renovación del corazón.', 'Uma reflexão sobre a consciência, a insensibilidade espiritual e a necessidade de renovação do coração.', 'A reflection on conscience, spiritual insensitivity, and the need for a renewed heart.'),
      url: 'https://www.instagram.com/reel/DdjmuQlRKC5/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep03.pdf',
    },
    {
      number: '04',
      title: t('Del síntoma a la causa', 'Do sintoma à causa', 'From symptom to cause'),
      body: t('Una reflexión sobre el diagnóstico bíblico del pecado y la respuesta del Evangelio en Cristo.', 'Uma reflexão sobre o diagnóstico bíblico do pecado e a resposta do Evangelho em Cristo.', 'A reflection on the biblical diagnosis of sin and the Gospel response in Christ.'),
      url: 'https://www.instagram.com/reel/Ddpa8jqNqTO/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep04.pdf',
    },
    // Episode 5 is linked to its Instagram reel and companion PDF.
    {
      number: '05',
      title: t('¿Eres solo un algoritmo o portas la Imagen de Dios?', 'Você é apenas um algoritmo ou carrega a Imagem de Deus?', 'Are you only an algorithm, or do you bear the Image of God?'),
      body: t('Una reflexión sobre la dignidad humana frente a la inteligencia artificial, el transhumanismo y la reducción de la vida a productividad y datos. La tecnología debe servir a la persona, no reemplazar su valor.', 'Uma reflexão sobre a dignidade humana diante da inteligência artificial, do transumanismo e da redução da vida à produtividade e aos dados. A tecnologia deve servir à pessoa, não substituir seu valor.', 'A reflection on human dignity in the face of artificial intelligence, transhumanism, and the reduction of life to productivity and data. Technology should serve people, not replace their value.'),
      url: 'https://www.instagram.com/p/Ddt_2cRROTy/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep05.pdf',
    },
    {
      number: '06',
      title: t('El primer acto quirúrgico de la historia: Dios cubre nuestra vergüenza', 'O primeiro ato cirúrgico da história: Deus cobre a nossa vergonha', 'The first surgical act in history: God covers our shame'),
      body: t('Una reflexión sobre la vergüenza, el pecado y nuestros intentos de escondernos. Génesis 3:21 afirma que Dios hizo vestiduras para Adán y Eva y los vistió; la conexión con Cristo se considera al leer la historia bíblica completa, distinguiendo el texto de la reflexión teológica.', 'Uma reflexão sobre a vergonha, o pecado e nossas tentativas de nos esconder. Gênesis 3:21 afirma que Deus fez vestes para Adão e Eva e os vestiu; a conexão com Cristo é considerada à luz da história bíblica completa, distinguindo o texto da reflexão teológica.', 'A reflection on shame, sin, and our attempts to hide. Genesis 3:21 says God made garments for Adam and Eve and clothed them; the connection to Christ is considered in light of the whole biblical story, distinguishing the text from theological reflection.'),
      url: 'https://www.instagram.com/reel/Dd9RtduxKob/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep06.pdf',
    },
    {
      number: '07',
      title: t('La patología de las ideologías seculares', 'A patologia das ideologias seculares', 'The pathology of secular ideologies'),
      body: t('Cuatro preguntas para examinar las ideas sobre la dignidad humana, la libertad, la justicia y el origen del mal. Una invitación a defender la verdad sin odiar a las personas y a poner la esperanza en Cristo.', 'Quatro perguntas para examinar ideias sobre dignidade humana, liberdade, justiça e a origem do mal. Um convite para defender a verdade sem odiar as pessoas e colocar a esperança em Cristo.', 'Four questions for examining ideas about human dignity, freedom, justice, and the source of evil. An invitation to defend truth without hating people and to place our hope in Christ.'),
      url: 'https://www.instagram.com/reel/DeH4g-0tI4h/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep07.pdf',
    },
    {
      number: '08',
      title: t('¿La ciencia dejó a Dios fuera?', 'A ciência deixou Deus de fora?', 'Has science left God out?'),
      body: t('Una reflexión sobre lo que la ciencia puede explicar y lo que no concluye por sí sola acerca de Dios. El episodio relaciona la investigación de la naturaleza con las Escrituras y presenta a Jesucristo, el Logos, como Creador y Salvador.', 'Uma reflexão sobre o que a ciência pode explicar e o que não conclui por si só sobre Deus. O episódio relaciona a investigação da natureza com as Escrituras e apresenta Jesus Cristo, o Logos, como Criador e Salvador.', 'A reflection on what science can explain and what it cannot conclude on its own about God. The episode relates the study of nature to Scripture and presents Jesus Christ, the Logos, as Creator and Savior.'),
      url: 'https://www.instagram.com/reel/DeQHy3kR8JO/',
      pdfUrl: '/resources/mmc-academia/raciocinio-biblico-ep08.pdf',
    },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-[#fbfaf7] font-sans text-[#202020] selection:bg-[#d8433e] selection:text-white">
      <MMCNavigation />
      <section className="bg-[#202020] px-6 pb-16 pt-32 text-white">
        <div className="mx-auto w-[min(1180px,100%)]">
          <Link to="/academia" className="mb-8 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[.14em] text-white/70 transition hover:text-white">
            <ArrowLeft size={16} />
            {t('Volver a MMC Academia', 'Voltar à MMC Academia', 'Back to MMC Academia')}
          </Link>
          <p className="mb-4 text-[11px] font-black uppercase tracking-[.16em] text-[#f0b35b]">MMC Academia · {t('Serie', 'Série', 'Series')}</p>
          <h1 className="max-w-5xl font-heading text-[clamp(3rem,7vw,7rem)] font-black leading-[.86] tracking-[-.06em] text-white">Raciocínio Bíblico</h1>
          <p className="mt-7 max-w-2xl text-xl font-bold leading-tight text-[#8ce5e7]">{t('Una fe que piensa, discierne y sirve.', 'Uma fé que pensa, discerne e serve.', 'A faith that thinks, discerns, and serves.')}</p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75">{t('Reflexiones breves para fortalecer el discernimiento cristiano en la vida, la iglesia, la medicina y la misión.', 'Reflexões breves para fortalecer o discernimento cristão na vida, na igreja, na medicina e na missão.', 'Short reflections to strengthen Christian discernment in life, church, medicine, and mission.')}</p>
        </div>
      </section>

      <section className="bg-[#f1f1ed] px-6 py-16">
        <div className="mx-auto w-[min(980px,100%)]">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">{t('Programa', 'Programa', 'Series')}</p><h2 className="font-heading text-[clamp(2.4rem,4vw,4.8rem)] font-black leading-[.9] tracking-[-.05em] text-[#202020]">{t('Episodios disponibles', 'Episódios disponíveis', 'Available episodes')}</h2></div>
            <p className="text-sm font-bold uppercase tracking-[.1em] text-[#287B78]">{episodes.length} {t('episodios', 'episódios', 'episodes')}</p>
          </div>
          <div className="space-y-3">
            {episodes.map((episode) => <article key={episode.number} className="grid gap-4 border border-[#ded7cb] bg-white p-5 sm:grid-cols-[72px_1fr] sm:items-center">
              <div className="flex h-14 w-14 items-center justify-center bg-[#17323b] text-lg font-black text-white">{episode.number}</div>
              <div><p className="raciocinio-episode-label text-[10px] font-black uppercase tracking-[.14em] text-[#d8433e]">RACIOCÍNIO BÍBLICO</p><h3 className="mt-2 text-2xl font-black leading-tight tracking-[-.03em] text-[#202020]">{episode.title}</h3><p className="raciocinio-episode-body mt-3 max-w-2xl text-sm leading-6 text-[#646464]">{episode.body}</p><div className="mt-5 flex flex-col gap-3 sm:flex-row"><a href={episode.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#17323b] px-5 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-[#287B78]"><Instagram size={17} />{t('Ver en Instagram', 'Ver no Instagram', 'Watch on Instagram')}</a><a href={episode.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-[#17323b] px-5 py-4 text-xs font-black uppercase tracking-[.12em] text-[#17323b] transition hover:bg-[#17323b] hover:text-white"><Download size={17} />{t('Descargar PDF', 'Baixar PDF', 'Download PDF')}</a></div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(980px,100%)] px-6 pb-16 pt-10"><div className="border-l-4 border-[#d8433e] bg-amber-50 p-6"><h2 className="font-black text-xl">{t('Nota de alcance', 'Nota de escopo', 'Scope note')}</h2><p className="mt-3 text-sm leading-7">{t('Esta página reúne contenido educativo y de reflexión cristiana. No ofrece consulta médica, diagnóstico, prescripción, tratamiento ni atención de emergencias.', 'Esta página reúne conteúdo educacional e de reflexão cristã. Não oferece consulta médica, diagnóstico, prescrição, tratamento nem atendimento de emergências.', 'This page gathers educational and Christian reflection content. It does not provide medical consultation, diagnosis, prescriptions, treatment, or emergency care.')}</p></div></section>
      <AcademyEducationalNotice />
      <MMCFooter />
    </main>
  );
}
