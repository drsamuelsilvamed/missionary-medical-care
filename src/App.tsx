import { Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { MMCDisclaimerModal } from './components/MMCDisclaimerModal';
import { Home } from './pages/Home';
import { MMCCarePage } from './pages/MMCCarePage';
import { MMCAcademyPage } from './pages/MMCAcademyPage';
import { MedicinaYMisionCoursePage } from './pages/MedicinaYMisionCoursePage';
import { EmergenciasCampoCoursePage } from './pages/EmergenciasCampoCoursePage';
import { MMCNetworkPage } from './pages/MMCNetworkPage';
import { MMCResearchPage } from './pages/MMCResearchPage';
import { MMCAboutPage } from './pages/MMCAboutPage';
import { MMCLegalPage } from './pages/MMCLegalPage';
import { AboutGCNPage } from './pages/AboutGCNPage';
import { BoardOfDirectorsPage } from './pages/BoardOfDirectorsPage';
import { TransparencyPage } from './pages/TransparencyPage';
import { DeclarationOfFaithPage } from './pages/DeclarationOfFaithPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { CommunityHealthPage } from './pages/CommunityHealthPage';
import { TelemedicinePage } from './pages/TelemedicinePage';
import { FieldRealityPage } from './pages/FieldRealityPage';
import { GetInvolvedHubPage } from './pages/GetInvolvedHubPage';
import { DonatePage } from './pages/DonatePage';
import { VolunteerRecruitmentPage } from './pages/VolunteerRecruitmentPage';
import { ChurchEngagementPage } from './pages/ChurchEngagementPage';
import { StoriesPage } from './pages/StoriesPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { SobreMi } from './pages/SobreMi';
import { GlobalCareNetworkHistoryPage } from './pages/GlobalCareNetworkHistoryPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResearchPage } from './pages/ResearchPage';
import { DigitalHealthPage } from './pages/DigitalHealthPage';
import { InnovationPage } from './pages/InnovationPage';
import { MiTrayectoria } from './pages/MiTrayectoria';
import { TrayectoriaAcademica } from './pages/TrayectoriaAcademica';
import { Articulos } from './pages/Articulos';
import { Podcast } from './pages/Podcast';

function HomeOrSharedCourse() {
  const course = new URLSearchParams(window.location.search).get('curso');

  if (course === '01') {
    return <MedicinaYMisionCoursePage />;
  }

  return <Home />;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <MMCDisclaimerModal />
      <Routes>
        {/* Core MMC Master Brand & 4 Expressions */}
        <Route path="/" element={<HomeOrSharedCourse />} />
        <Route path="/care" element={<MMCCarePage />} />
        <Route path="/atencion" element={<MMCCarePage />} />
        <Route path="/cuidado" element={<MMCCarePage />} />
        
        <Route path="/resources" element={<MMCAcademyPage />} />
        <Route path="/academy" element={<Navigate to="/resources" replace />} />
        <Route path="/academia" element={<Navigate to="/resources" replace />} />
        <Route path="/academy/medicina-y-mision" element={<MedicinaYMisionCoursePage />} />
        <Route path="/academy/curso-01" element={<MedicinaYMisionCoursePage />} />
        <Route path="/academia/medicina-e-missao" element={<MedicinaYMisionCoursePage />} />
        <Route path="/academy/medicine-and-mission" element={<MedicinaYMisionCoursePage />} />
        <Route path="/academy/emergencias-campo-misionero" element={<EmergenciasCampoCoursePage />} />
        <Route path="/academy/curso-emergencias" element={<EmergenciasCampoCoursePage />} />
        <Route path="/academia/emergencias-campo-missionario" element={<EmergenciasCampoCoursePage />} />
        <Route path="/academy/mission-field-emergencies" element={<EmergenciasCampoCoursePage />} />
        
        <Route path="/network" element={<MMCNetworkPage />} />
        <Route path="/red" element={<MMCNetworkPage />} />
        <Route path="/rede" element={<MMCNetworkPage />} />
        
        <Route path="/research" element={<MMCResearchPage />} />
        <Route path="/investigacion" element={<MMCResearchPage />} />
        <Route path="/pesquisa" element={<MMCResearchPage />} />
        
        <Route path="/about" element={<MMCAboutPage />} />
        <Route path="/sobre" element={<MMCAboutPage />} />

        {/* Legal & Privacy Center */}
        <Route path="/legal" element={<MMCLegalPage />} />
        <Route path="/privacy" element={<MMCLegalPage />} />
        <Route path="/privacidad" element={<MMCLegalPage />} />
        <Route path="/privacidade" element={<MMCLegalPage />} />
        <Route path="/terms" element={<MMCLegalPage />} />
        <Route path="/terminos" element={<MMCLegalPage />} />
        <Route path="/termos" element={<MMCLegalPage />} />
        <Route path="/cookies" element={<MMCLegalPage />} />
        <Route path="/aviso-legal" element={<MMCLegalPage />} />
        <Route path="/disclaimer" element={<MMCLegalPage />} />

        {/* Legacy and Sub-pages */}
        <Route path="/board" element={<BoardOfDirectorsPage />} />
        <Route path="/transparency" element={<TransparencyPage />} />
        <Route path="/transparencia" element={<TransparencyPage />} />
        <Route path="/declaracion-de-fe" element={<DeclarationOfFaithPage />} />
        <Route path="/what-we-do" element={<WhatWeDoPage />} />
        <Route path="/community-health" element={<CommunityHealthPage />} />
        <Route path="/telemedicine" element={<TelemedicinePage />} />
        <Route path="/reality" element={<FieldRealityPage />} />
        <Route path="/get-involved" element={<GetInvolvedHubPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/doar" element={<DonatePage />} />
        <Route path="/donar" element={<DonatePage />} />
        <Route path="/volunteer" element={<VolunteerRecruitmentPage />} />
        <Route path="/church-engagement" element={<ChurchEngagementPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        {/* Public site keeps stories institutional and anonymized; legacy clinical testimonials are not exposed. */}
        <Route path="/patient-stories" element={<StoriesPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="/leadership" element={<SobreMi />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/history" element={<GlobalCareNetworkHistoryPage />} />
        <Route path="/historia" element={<GlobalCareNetworkHistoryPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/digital-health" element={<DigitalHealthPage />} />
        <Route path="/innovation" element={<InnovationPage />} />
        <Route path="/trayectoria" element={<MiTrayectoria />} />
        <Route path="/academica" element={<TrayectoriaAcademica />} />
        <Route path="/articulos" element={<Articulos />} />
        <Route path="/podcast" element={<Podcast />} />
      </Routes>
    </>
  );
}
