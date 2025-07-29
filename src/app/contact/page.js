import Breadcrumb from "@/components/Breadcrumb";
import ContactUsSectionOne from "@/components/sections/ContactUsSectionOne";
import CtaSectionOne from "@/components/sections/CtaSectionOne";

export const metadata = {
    title: "Contact | Arritech Ltd - IT Solutions & Technology Corporation",
};

export default function Contact() {
    const menus = [
        {
            label: 'Contact',
            link: ''
        }
    ];

    return (
        <>
            {/*Breadcrumb Section Start*/}
            <Breadcrumb title="Contact" menus={menus}/>
            {/*Breadcrumb Section End*/}

            {/*Contact Section Start*/}
            <ContactUsSectionOne />
            {/*Contact Section End*/}
        </>
    )
}