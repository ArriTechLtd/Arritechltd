"use client";

import {Fancybox} from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import imgBg from "@/assets/img/testimonial/bg.jpg";
import {useEffect} from "react";
import Link from "next/link";
import projectImg8 from "@/assets/img/project/08.jpg";
import projectImg9 from "@/assets/img/project/09.jpg";
import projectImg10 from "@/assets/img/project/10.jpg";
import projectImg11 from "@/assets/img/project/11.jpg";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Pagination} from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination';

export default function ProjectSection() {
    useEffect(() => {
        Fancybox.bind("[data-fancybox5]", {
            Thumbs: false, // Disable thumbnails
            Toolbar: true, // Show toolbar
        });

        return () => {
            Fancybox.destroy();
        };
    }, []);

    const swiperConfig = {
        modules:[Autoplay, Pagination],
        spaceBetween: 30,
        speed: 1500,
        loop: true,
        autoplay: {
            delay: 1500,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".dot1",
            clickable: true,
        },
        breakpoints: {
            1199: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 2,
            },
        }
    };

    return (
        <section className="project-section-33 section-padding pb-0 fix bg-cover"
                 style={{backgroundImage: `url(${imgBg.src})`}}
        >
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <h2 className="text-white">
                            Our Latest Incredible <br/> Projects
                        </h2>
                    </div>
                    <div className="video-box">
                    </div>
                </div>
                <div className="project-wrapper mb-5 style-2">
                    <div className="swiper project-slider-3">
                        <Swiper {...swiperConfig}
                                className="swiper-wrapper"
                        >
                            <SwiperSlide className="swiper-slide">
                                <div className="project-items style-2">
                                    <div className="project-image">
                                        <img src={projectImg8.src} alt="project-img"/>
                                        <div className="project-content">
                                            <p>Urban Gaffa</p>
                                            <h4>
                                                <Link href="https://www.urbangaffa.com/">The Trades Marketplace</Link>
                                            </h4>
                                            <Link href="/project/details" className="arrow-icon-2">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="project-items style-2">
                                    <div className="project-image">
                                        <img src={projectImg9.src} alt="project-img"/>
                                        <div className="project-content">
                                            <p>Pure Lavish</p>
                                            <h4>
                                                <Link href="/project/details">Luxury Bathroom & Kitchen E-commerce</Link>
                                            </h4>
                                            <Link href="/project/details" className="arrow-icon-2">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="project-items style-2">
                                    <div className="project-image">
                                        <img src={projectImg10.src} alt="project-img"/>
                                        <div className="project-content">
                                            <p>iFixxer </p>
                                            <h4>
                                                <Link href="/project/details">On-Demand Home Services App</Link>
                                            </h4>
                                            <Link href="/project/details" className="arrow-icon-2">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    )
}