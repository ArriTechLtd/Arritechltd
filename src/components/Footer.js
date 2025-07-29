"use client";

import {usePathname} from "next/navigation";
import FooterMain from "@/components/sections/FooterMain";

export default function Footer() {
    const pathname = usePathname();
    return <FooterMain />;
}