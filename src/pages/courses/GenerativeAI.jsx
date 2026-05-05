import AIMLCourses from "../../components/AIMLCourses";
import CareerPath from "../../components/CareerPath";
import ContactUs from "../../components/ContactUs";
import Footer from "../../components/Footer";
import HeroBanner from "../../components/HeroBanner";
import WhyChooseTekspot from "../../components/WhyChooseTekspot";
import WhyDigitalMarketing from "../../components/WhyDigitalMarketing";


export default function GenerativeAI() {
  return (
    <div>
        <HeroBanner/>
          <WhyDigitalMarketing/>
          <WhyChooseTekspot/>
          <CareerPath/>
          <AIMLCourses/>
            <ContactUs/>
            <Footer/>
        
     
    </div>
  );
}