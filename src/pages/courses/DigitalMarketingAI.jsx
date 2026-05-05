import AIBenefits from "../../components/AIBenefits";
import CareerPath from "../../components/CareerPath";
import CourseAudience from "../../components/CourseAudience";
import CourseOutcomes from "../../components/CourseOutcomes";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import SkillsSection from "../../components/SkillsSection";
import WhyChooseTekspot from "../../components/WhyChooseTekspot";
import WhyDigitalMarketing from "../../components/WhyDigitalMarketing";

export default function DigitalMarketingAI() {
  return (
    <div>
   <HeroSection/>
   <WhyDigitalMarketing/>
   <AIBenefits/>
   <CourseOutcomes/>
   <SkillsSection/>
   <CareerPath/>
   <CourseAudience/>
   <WhyChooseTekspot/>
   <Footer/>
    </div>
  );
}
