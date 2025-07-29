import Link from "next/link";
import serviceImg from "@/assets/img/service/service-img.jpg";

export default function ServiceSection() {
    return (
        <section className="service-section section-padding">
            <div className="container">
                <div className="row g-4">
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="service-box-items mt-0">
                            <div className="icon">
                                <i className="icon-01"></i>
                            </div>
                            <div className="content">
                                <h3><Link href="/services/details">Platform Development</Link></h3>
                                <p>We create scalable web and mobile platforms from the ground up. From marketplaces like Urban Gaffa to service apps like iFixxer, we develop full-stack digital ecosystems tailored to real-world needs.</p>
                                <Link href="/services/details" className="link-btn">Read More <span><i
                                    className="icon-arrow-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="service-box-items mt-0">
                            <div className="icon">
                                <i className="icon-02"></i>
                            </div>
                            <div className="content">
                                <h3><Link href="/services/details">E-commerce Solutions</Link></h3>
                                <p>We power high-performing online stores like Pure Lavish. From inventory to checkout, we craft seamless e-commerce experiences that drive sales and deliver customer satisfaction.</p>
                                <Link href="/services/details" className="link-btn">Read More <span><i
                                    className="icon-arrow-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="service-box-items mt-0">
                            <div className="icon">
                                <i className="icon-03"></i>
                            </div>
                            <div className="content">
                                <h3><Link href="/services/details">UX/UI & Brand Identity</Link></h3>
                                <p>Beautiful, intuitive design that connects with users. Our in-house design team crafts modern, brand-aligned user interfaces and visual identities that stand out across all devices.</p>
                                <Link href="/services/details" className="link-btn">Read More <span><i
                                    className="icon-arrow-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="service-box-items mt-0">
                            <div className="icon">
                                <i className="icon-04"></i>
                            </div>
                            <div className="content">
                                <h3><Link href="/services/details">App-Based Service Booking Systems</Link></h3>
                                <p>We specialize in building user-friendly service booking systems. iFixxer is a prime example of how we blend technology with convenience—letting users find, schedule, and pay for services on the go.</p>
                                <Link href="/services/details" className="link-btn">Read More <span><i
                                    className="icon-arrow-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="service-box-items mt-0">
                            <div className="icon">
                                <i className="icon-05"></i>
                            </div>
                            <div className="content">
                                <h3><Link href="/services/details">Business Operations & Platform Management</Link></h3>
                                <p>We manage and grow multi-brand operations under one roof. From customer service to marketing and logistics, we operate and optimise every aspect of our platforms for growth and efficiency.</p>
                                <Link href="/services/details" className="link-btn">Read More <span><i
                                    className="icon-arrow-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6">
                        <div className="service-img bg-cover mt-0"
                             style={{ backgroundImage: `url(${serviceImg.src})` }}>
                            <div className="service-content">
                                <div className="icon">
                                    <i className="fa-solid fa-phone"></i>
                                </div>
                                <h3>Need Help?</h3>
                                <p className="mb-0">For fast service</p>
                                <h4><a href="tel:+888123456765" className="text-white">(+44) 755 5660 2828 </a></h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}