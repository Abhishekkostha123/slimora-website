import FirstpageSec from "./sections/FirstPageSec"
import BenefitsSection from "./sections/BenefitsSection"
import DiscoverSection from "./sections/DiscoverSection"
import WhyChooseUs from "./sections/WhyChooseUs"
import LifestyleCTA from "./sections/LifestyleCTA "
import SomeBlogSection from "./sections/SomeBlogSection"
function Home(){
    return  (
          <>
            <FirstpageSec/>
           <BenefitsSection />
           <SomeBlogSection/>
  <DiscoverSection />
      
  <WhyChooseUs />
  <LifestyleCTA />
          </>
    )
}

export default Home;