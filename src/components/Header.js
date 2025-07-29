'use client';

import {usePathname} from "next/navigation";
import HeaderMain from "@/components/sections/HeaderMain";

export default function Header() {
    const pathname = usePathname();
    return <HeaderMain />;
}