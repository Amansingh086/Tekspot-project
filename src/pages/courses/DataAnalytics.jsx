import AIBenefits from "../../components/AIBenefits";
import AIDATACurriculumPath from "../../components/AIDATACurriculumPath";
import AISkills from "../../components/AISkills";
import ContactUs from "../../components/ContactUs";
import CourseEligibilitySection from "../../components/CourseEligibilitySection";
import Footer from "../../components/Footer";
import HeroMain from "../../components/HeroMain";
import Skills from "../../components/Skill";

export default function DataAnalytics() {
  return (
    <div>
     <HeroMain/>
     <AIBenefits/>
     <Skills/>
     <AISkills/>
     <CourseEligibilitySection/>
     <AIDATACurriculumPath/>
     <ContactUs/>
     <Footer/>

     
    </div>
  );
}