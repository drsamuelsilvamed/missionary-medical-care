import { Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { MMCDisclaimerModal } from './components/MMCDisclaimerModal';
import { CinematicRouteSkin } from './components/CinematicRouteSkin';
import { Home } from './pages/Home';
import { MMCAcademyPage } from './pages/MMCAcademyPage';
import { MedicinaYMisionCoursePage } from './pages/MedicinaYMisionCoursePage';
import { EmergenciasCampoCoursePage } from './pages/EmergenciasCampoCoursePage';
import { MMCInstitutionalPage } from './pages/MMCInstitutionalPage';
import { MMCLegalPage } from './pages/MMCLegalPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { DonatePage } from './pages/DonatePage';
import { VolunteerRecruitmentPage } from './pages/VolunteerRecruitmentPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { DigitalHealthPage } from './pages/DigitalHealthPage';
import { RaciocinioBiblicoPage } from './pages/RaciocinioBiblicoPage';

function HomeOrSharedCourse() { return new URLSearchParams(window.location.search).get('curso') === '01' ? <MedicinaYMisionCoursePage /> : <Home />; }
const academy = <Navigate to="/academia" replace />;
const home = <Navigate to="/" replace />;
export default function App() { return <><ScrollToTop /><MMCDisclaimerModal /><CinematicRouteSkin><Routes>
  <Route path="/" element={<HomeOrSharedCourse />} />
  <Route path="/academia" element={<MMCAcademyPage />} /><Route path="/academy" element={academy} /><Route path="/resources" element={academy} />
  <Route path="/academy/medicina-y-mision" element={<MedicinaYMisionCoursePage />} /><Route path="/academy/curso-01" element={<MedicinaYMisionCoursePage />} /><Route path="/academia/medicina-e-missao" element={<MedicinaYMisionCoursePage />} /><Route path="/academy/medicine-and-mission" element={<MedicinaYMisionCoursePage />} />
  <Route path="/academy/emergencias-campo-misionero" element={<EmergenciasCampoCoursePage />} /><Route path="/academy/curso-emergencias" element={<EmergenciasCampoCoursePage />} /><Route path="/academia/emergencias-campo-missionario" element={<EmergenciasCampoCoursePage />} /><Route path="/academy/mission-field-emergencies" element={<EmergenciasCampoCoursePage />} />
  <Route path="/academy/raciocinio-biblico" element={<RaciocinioBiblicoPage />} /><Route path="/academia/raciocinio-biblico" element={<RaciocinioBiblicoPage />} />
  <Route path="/salud-digital" element={<DigitalHealthPage />} /><Route path="/digital-health" element={<DigitalHealthPage />} /><Route path="/telemedicine" element={<Navigate to="/salud-digital" replace />} />
  <Route path="/que-hacemos" element={<WhatWeDoPage />} /><Route path="/what-we-do" element={<WhatWeDoPage />} /><Route path="/about" element={<MMCInstitutionalPage />} /><Route path="/sobre" element={<MMCInstitutionalPage />} />
  <Route path="/contact" element={<ContactPage />} /><Route path="/contacto" element={<ContactPage />} /><Route path="/contato" element={<ContactPage />} /><Route path="/faq" element={<FAQPage />} /><Route path="/volunteer" element={<VolunteerRecruitmentPage />} /><Route path="/donate" element={<DonatePage />} /><Route path="/donar" element={<DonatePage />} /><Route path="/doar" element={<DonatePage />} />
  <Route path="/legal" element={<MMCLegalPage />} /><Route path="/privacy" element={<MMCLegalPage />} /><Route path="/privacidad" element={<MMCLegalPage />} /><Route path="/privacidade" element={<MMCLegalPage />} /><Route path="/terms" element={<MMCLegalPage />} /><Route path="/terminos" element={<MMCLegalPage />} /><Route path="/terminos-y-cookies" element={<MMCLegalPage />} /><Route path="/termos" element={<MMCLegalPage />} /><Route path="/cookies" element={<MMCLegalPage />} /><Route path="/aviso-legal" element={<MMCLegalPage />} /><Route path="/disclaimer" element={<MMCLegalPage />} />
  <Route path="/stories" element={academy} /><Route path="/patient-stories" element={academy} /><Route path="/testimonials" element={academy} /><Route path="*" element={home} />
</Routes></CinematicRouteSkin></>; }
