import CTASection from "@/sections/CTASection";
import FeaturesSection from "@/sections/FeaturesSection";
import HeroSection from "@/sections/HeroSection";
import HowItWorksSection from "@/sections/HowItWorksSection";
import PricingSection from "@/sections/PricingSection";
import ProductDeepDiveSection from "@/sections/ProductDeepDiveSection";
import TestimonialSection from "@/sections/TestimonialSection";
import WhyUsSection from "@/sections/WhyUsSection";

export default function Page() {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection />
            {/* <ProductDeepDiveSection /> */}
            <WhyUsSection />
            <TestimonialSection />
            <PricingSection />
            <CTASection />
        </>
    );
}