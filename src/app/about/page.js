import Breadcrumb from "@/components/Breadcrumb";
import AboutPageSection from "@/components/sections/AboutPageSection";
import AboutDetailsSection from "@/components/sections/AboutDetailsSection";
import ChooseUsSectionOne from "@/components/sections/ChooseUsSectionOne";
import AboutServiceSection from "@/components/sections/AboutServiceSection";

export const metadata = {
    title: "About Us | Arritech Ltd - IT Solutions & Technology Corporation",
};

export default function AboutPage() {
    const menus = [
        {
            label: 'About Us',
            link: ''
        }
    ];

    return (
        <>
            {/*Breadcrumb Section Start*/}
            <Breadcrumb title="About Us" menus={menus}/>
            {/*Breadcrumb Section End*/}

            {/*About Section Start*/}
            <AboutPageSection />
            {/*About Section End*/}

            {/*About Detail Section Start*/}
            <AboutDetailsSection />
            {/*About Detail Section End*/}

            {/*ChooseUs Section Start*/}
            <ChooseUsSectionOne />
            {/*ChooseUs Section End*/}

            {/*Team Section Start*/}
            <AboutServiceSection />
            {/*Team Section End*/}
        </>
    )
}