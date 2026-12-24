import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { AboutPage } from "./pages/About";
import { BookPage } from "./pages/Book";
import { CareersPage } from "./pages/Careers";
import { ContactPage } from "./pages/Contact";
import { DoctorDetail } from "./pages/DoctorDetail";
import { DoctorsPage } from "./pages/Doctors";
import { FaqPage } from "./pages/Faq";
import { FirstVisitPage } from "./pages/FirstVisitPage";
import { GuideDetail } from "./pages/GuideDetail";
import { GuidesPage } from "./pages/Guides";
import { Home } from "./pages/Home";
import { InsurancePage } from "./pages/Insurance";
import { LegalPage } from "./pages/Legal";
import { LocationDetail } from "./pages/LocationDetail";
import { LocationsPage } from "./pages/Locations";
import { NotFound } from "./pages/NotFound";
import { PatientPortalPage } from "./pages/PatientPortal";
import { PricesPage } from "./pages/Prices";
import { ServiceDetail } from "./pages/ServiceDetail";
import { ServicesPage } from "./pages/Services";
import { TelehealthPage } from "./pages/Telehealth";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="doctors" element={<DoctorsPage />} />
        <Route path="doctors/:slug" element={<DoctorDetail />} />
        <Route path="prices" element={<PricesPage />} />
        <Route path="insurance" element={<InsurancePage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="locations/:slug" element={<LocationDetail />} />
        <Route path="first-visit" element={<FirstVisitPage />} />
        <Route path="telehealth" element={<TelehealthPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="guides" element={<GuidesPage />} />
        <Route path="guides/:slug" element={<GuideDetail />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="patient-portal" element={<PatientPortalPage />} />
        <Route path="book" element={<BookPage />} />
        {legalPages.map((page) => (
          <Route key={page.path} path={page.path} element={<LegalPage />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
