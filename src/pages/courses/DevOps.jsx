import CourseAudience from "../../components/CourseAudience";
import CourseOutcomes from "../../components/CourseOutcomes";
import DevOpsBenefitsGrid from "../../components/DevOpsBenefitsGrid";
import DevOpsCareerCTA from "../../components/DevOpsCareerCTA";
import DevOpsCareerMarquee from "../../components/DevOpsCareerMarquee";
import DevOpsCertificateSection from "../../components/DevOpsCertificateSection";
import DevOpsHeroPrime from "../../components/DevOpsHeroPrime";
import DevOpsLearningJourney from "../../components/DevOpsLearningJourney";
import DevOpsRealTimeProjects from "../../components/DevOpsRealTimeProjects";
import DevOpsSkillsLearn from "../../components/DevOpsSkillsLearn";
import DevOpsTrendsStats from "../../components/DevOpsTrendsStats";
import Footer from "../../components/Footer";

export default function DevOps() {
  return (
    <div>
      <DevOpsHeroPrime/>
      <DevOpsTrendsStats/>
      <DevOpsBenefitsGrid/>
      <CourseOutcomes/>
      <DevOpsSkillsLearn/>
      <DevOpsCareerMarquee/>
      <DevOpsRealTimeProjects/>
        <CourseAudience/>
        <DevOpsLearningJourney/>
        <DevOpsCareerCTA/>
        <DevOpsCertificateSection/>
        <Footer/>
    </div>
  );
}