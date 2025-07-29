import Link from "next/link";

export default function CtaSectionOne() {
    return (
        <section className="cta-banner-section">
            <div className="container">
                <div className="cta-banner-wrapper">
                    <div className="row g-4 align-items-end">
                        <div className="col-lg-6">
                            <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                Leading the Future of Digital Platforms
                            </h2>
                        </div>
                        <div className="col-lg-6">
                            <div className="cta-list-items wow fadeInUp" data-wow-delay=".5s">
                                <ul>
                                    <li>
                                        <i className="fa-regular fa-chevrons-right"></i>
                                        Urban Gaffa – Trades Marketplace
                                    </li>
                                    <li>
                                        <i className="fa-regular fa-chevrons-right"></i>
                                        Pure Lavish – Bathroom E-commerce
                                    </li>
                                </ul>
                                <ul>
                                    <li>
                                        <i className="fa-regular fa-chevrons-right"></i>
                                        iFixxer – Book Services via App
                                    </li>
                                    <li>
                                        <i className="fa-regular fa-chevrons-right"></i>
                                        Partner With Arri Tech
                                    </li>
                                </ul>
                            </div>
                            <div className="main-button wow fadeInUp" data-wow-delay=".7s">
                                <Link href="/contact"> <span className="theme-btn"> Contact Us </span><span
                                    className="arrow-btn"><i className="icon-arrow-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}