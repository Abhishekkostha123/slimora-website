import HomeBanner from "./MainBanner"
import {InfiniteMovingCardsDemo} from "./ReviewComponent"
import IngredientsSection from "./IngredientsSection"
import {MitolynFeatures} from "./MitolynFeatures"
import {MitolynConclusion} from "./MitolynConclusion"
import {MitolynFAQ} from "./MitolynFAQ"

export const metadata = {
  title: "Mitolyn – Official Health & Weight Loss Supplement",
  description:
    "Mitolyn is a natural health and weight loss supplement designed to boost metabolism, support fat burning, and improve overall wellness. Learn how Mitolyn works, its benefits, ingredients, and real customer reviews.",
};


export default function Page(){
    return <>
        <HomeBanner/>
        <InfiniteMovingCardsDemo/>
        <IngredientsSection/>
        <MitolynFeatures/>
        <MitolynConclusion/>
        <MitolynFAQ/>
    </>
}