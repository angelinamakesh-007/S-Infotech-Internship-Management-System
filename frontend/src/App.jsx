import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import AdminLayout from "./layouts/AdminLayout";
import PublicLayout from "./layouts/PublicLayout";

import About from "./pages/About";
import ApplicationSuccess from "./pages/ApplicationSuccess";
import Contact from "./pages/Contact";
import DigitalMarketing from "./pages/DigitalMarketing";
import Home from "./pages/Home";
import Internship from "./pages/Internship";
import InternshipApply from "./pages/InternshipApply";
import NotFound from "./pages/NotFound";
import Portfolio from "./pages/Portfolio";
import Services from "./pages/Services";
import Team from "./pages/Team";

import AdminLogin from "./admin/AdminLogin";
import ApplicationDetail from "./admin/ApplicationDetail";
import Applications from "./admin/Applications";
import Dashboard from "./admin/Dashboard";
import EnquiryDetail from "./admin/EnquiryDetail";
import Enquiries from "./admin/Enquiries";
import ProtectedRoute from "./admin/ProtectedRoute";
import Reports from "./admin/Reports";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public website */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="digital-marketing" element={<DigitalMarketing />} />
          <Route path="team" element={<Team />} />
          <Route path="internship" element={<Internship />} />
          <Route path="internship/apply" element={<InternshipApply />} />
          <Route path="internship/success" element={<ApplicationSuccess />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin portal */}
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="applications" element={<Applications />} />
            <Route path="applications/:id" element={<ApplicationDetail />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="enquiries/:id" element={<EnquiryDetail />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
