import chooseUsImg from "@/assets/img/choose-us/01.png";
import lineShapeImg from "@/assets/img/choose-us/line-shape.png";
import dotShapeImg from "@/assets/img/choose-us/dot-shape.png";
import Link from "next/link";

export default function ChooseUsSectionOne() {
    return (
        <section className="choose-us-section-2 fix section-padding">
            <div className="container">
                <div className="choose-us-wrapper">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="choose-us-content">
                                <div className="section-title mb-0">
                                    <h2 className="wow fadeInUp">Our Vision & Mission</h2>
                                    <p className="wow fadeInUp" data-wow-delay=".3s">To become a leading UK-based tech innovator, known for creating platforms that transform traditional industries through smart technology, seamless design, and user-first experiences.</p>
                                </div>
                                <div className="list-items wow fadeInUp" data-wow-delay=".5s">
                                    <ul>
                                        <li>
                                            <i className="fa-solid fa-circle-check"></i>
                                            To simplify the way consumers interact with services and products
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-circle-check"></i>
                                            To empower local professionals and small businesses through digital reach
                                        </li>
                                    </ul>
                                    <ul>
                                        <li>
                                            <i className="fa-solid fa-circle-check"></i>
                                            To maintain operational excellence and exceptional customer satisfaction
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-circle-check"></i>
                                            To grow sustainably while staying true to our values
                                        </li>
                                    </ul>
                                </div>
                                <div className="main-button bg-2 wow fadeInUp" data-wow-delay=".5s">
                                    <Link href="/services"> <span className="theme-btn"> View More </span><span
                                        className="arrow-btn"><i className="icon-arrow-right"></i></span></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="choose-us-img">
                                <img src={chooseUsImg.src} alt="img" className="wow img-custom-anim-right
                                "/>
                                <div className="line-shape">
                                    <img src={lineShapeImg.src} alt="img"/>
                                </div>
                                <div className="dot-shape">
                                    <img src={dotShapeImg.src} alt="img"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}