import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CoursesSection from "./components/CoursesSection";
import CareerCourses from "./components/CareerCourses";
import AdvancedCourses from "./components/AdvancedCourses";
import DreamCourses from "./components/DreamCourses";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

// Pages
import AIInstitutePage from "./pages/AIInstitutePage";
import Contact from "./pages/Contact";

/* 🔹 COURSE PAGES (ONLY ADDED) */
import DigitalMarketingAI from "./pages/courses/DigitalMarketingAI";
import GenerativeAI from "./pages/courses/GenerativeAI";
import DataAnalytics from "./pages/courses/DataAnalytics";
import DevOps from "./pages/courses/DevOps";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <CoursesSection />
              <CareerCourses />
              <AdvancedCourses />
              <DreamCourses />
              <Testimonials />
              <FAQ />
              <Footer />
            </>
          }
        />

        {/* AI INSTITUTE PAGE */}
        <Route path="/ai-institute" element={<AIInstitutePage />} />

        {/* CONTACT PAGE */}
        <Route path="/contact" element={<Contact />} />

        {/* 🔹 COURSE ROUTES (ONLY ADDED) */}
        <Route
          path="/courses/digital-marketing-ai"
          element={<DigitalMarketingAI />}
        />
        <Route
          path="/courses/generative-ai"
          element={<GenerativeAI />}
        />
        <Route
          path="/courses/data-analytics"
          element={<DataAnalytics />}
        />
        <Route
          path="/courses/devops"
          element={<DevOps />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;




