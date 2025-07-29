// All min.css
import '@/assets/css/all.min.css';
// Animate.css
import '@/assets/css/animate.css';
// meanmenu css
import '@/assets/css/meanmenu.css';
// Nice Select.css
import '@/assets/css/nice-select.css';
// Icomon.css
import '@/assets/css/icomon.css';
// Main.scss
import '@/assets/scss/main.scss';

import WowProvider from "@/provider/WowProvider";
import Script from "next/script";
import OffcanvasArea from "@/components/OffcanvasArea";
import {AppWrapper} from "@/context";
import BackToTop from "@/components/BackToTop";
import Preloader from "@/components/Preloader";
import MouseCursor from "@/components/MouseCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchSection from "@/components/sections/SearchSection";

export const metadata = {
    title: "Arritech Ltd - IT Solutions & Technology Corporation",
    description: "Arritech Ltd - IT Solutions & Technology Corporation",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body>
        {/* Initializes WOW.js globally */}
        <WowProvider/>
        {/*Preloader Start*/}
        <Preloader />
        {/*Preloader End*/}

        <AppWrapper>

            {/*Header Section Start*/}
            <Header/>
            {/*Header Section End*/}

            {/*-- Search Area Start --*/}
            <SearchSection />
            {/*-- Search Area End --*/}

            <main>
                {children}
            </main>

            {/*Back To Top Start*/}
            <BackToTop />
            {/*Back To Top End*/}

            {/*Offcanvas Area Start*/}
            <OffcanvasArea/>
            {/*Offcanvas Area End*/}

            {/*Mouse Cursor Start*/}
            <MouseCursor />
            {/*Mouse Cursor end*/}

            {/*Footer Section Start*/}
            <Footer/>
            {/*Footer Section End*/}
        </AppWrapper>
        <Script src="/assets/js/bootstrap.bundle.min.js"></Script>
        </body>
        </html>
    );
}
