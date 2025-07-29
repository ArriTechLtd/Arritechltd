import Link from "next/link";

export default function AboutServiceSection() {
    return (
        <section className="service-section section-padding">
            <div className="container">
                <div className="service-wrapper-3">
                    <div className="row g-4">
                        <div className="col-xl-4">
                            <div className="section-title">
                                <div className="section-title style-2 mb-0">
                                    <h6 className="wow fadeInUp">Our Brands</h6>
                                    <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                        Innovation That Powers Real-World Impact
                                    </h2>
                                    <p className="pt-4 wow fadeInUp" data-wow-delay=".5s">
                                        We don’t just build products — we create platforms that simplify, connect, and elevate everyday life across the UK.
                                    </p>
                                </div>
                                <div className="main-button bg-3 mt-4 wow fadeInUp" data-wow-delay=".3s">
                                    <Link href="/projects"> <span className="theme-btn"> All Brands </span><span
                                        className="arrow-btn"><i className="icon-arrow-right"></i></span></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-8">
                            <div className="service-right-area">
                                <div className="row g-4">
                                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                        <div className="service-box">
                                            <div className="icon">
                                                <i className="icon-13"></i>
                                                <h3><Link target="_blank" href="https://www.urbangaffa.com/">Urban Gaffa</Link></h3>
                                            </div>
                                            <p>A trusted UK marketplace that connects homeowners with skilled and verified local tradespeople. Whether it's plumbing, electrical work, or home renovations—Urban Gaffa makes it simple to find the right professional.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                        <div className="service-box">
                                            <div className="icon">
                                                <i className="icon-14"></i>
                                                <h3><Link target="_blank" href="https://www.purelavish.co.uk/">Pure Lavish</Link></h3>
                                            </div>
                                            <p>An e-commerce platform that offers high-quality, luxury bathroom and kitchen products at competitive prices. With a strong focus on design, reliability, and fast delivery, Pure Lavish brings style and function into every home.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                        <div className="service-box">
                                            <div className="icon">
                                                <i className="icon-15"></i>
                                                <h3><Link target="_blank" href="https://www.ifixxer.com/">iFixxer</Link></h3>
                                            </div>
                                            <p>A mobile-first platform that allows customers to book on-demand home services with just a few taps. From repairs to cleaning and maintenance, iFixxer makes home management effortless.</p>
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}