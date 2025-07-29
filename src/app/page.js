import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServiceSection from "@/components/sections/ServiceSection";
import AboutSectionOne from "@/components/sections/AboutSectionOne";
import ProjectSection from "@/components/sections/ProjectSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import ContactSection from "@/components/sections/ContactSection";
import WorkProcessSection from "@/components/sections/WorkProcessSection";
import FaqSection from "@/components/sections/FaqSection";
import TeamSectionSix from "@/components/sections/TeamSectionSix";
import NewsSectionOne from "@/components/sections/NewsSectionOne";
import CtaSectionOne from "@/components/sections/CtaSectionOne";

export const metadata = {
    title: "Home | TechEdge - IT Solutions & Technology  Next.js Template",
};

export default function HomePage() {
    return(
        <>
            {/*--<< Hero Section Start >>--*/}
            <HeroSection />
            {/*--<< Hero Section End >>--*/}

            {/*-- About Section Start --*/}
            <AboutSection />
            {/*-- About Section End --*/}

            {/*-- Service Section Start --*/}
            <ServiceSection />
            {/*-- Service Section End --*/}

            {/*--About Section Start --*/}
            {/* <AboutSectionOne /> */}
            {/*--About Section End --*/}

            {/*-- Project Section Start --*/}
            <ProjectSection />
            {/*-- Project Section End --*/}

            {/*-- Marquee Section Start --*/}
            {/* <MarqueeSection /> */}
            {/*-- Marquee Section End --*/}

            {/*-- Marquee Section Start --*/}
            <ContactSection />
            {/*-- Marquee Section End --*/}

            {/*-- Work Process Section Start --*/}
            <WorkProcessSection />
            {/*-- Work Process Section End --*/}

            {/*-- Work Process Section Start --*/}
            <FaqSection />
            {/*-- Work Process Section End --*/}

            {/*--<< Team Section Start >>--*/}
            {/* <TeamSectionSix /> */}
            {/*--<< Team Section End >>--*/}

            {/*-- Testimonial Section Start --*/}
            {/* <NewsSectionOne /> */}
            {/*-- Testimonial Section End --*/}

            {/*--  CTA Section Start --*/}
            <CtaSectionOne />
            {/*--  CTA Section End --*/}
        </>
    )
}