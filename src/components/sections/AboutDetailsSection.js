import aboutDetailImg from "@/assets/img/about/about-image-4.png";

export default function TeamDetailsSection() {
    return (
        <section className="team-details-section fix section-padding pb-0">
            <div className="container">
                <div className="team-details-wrapper">
                    <div className="team-details-items">
                        <div className="thumb">
                            <img src={aboutDetailImg.src} alt="img"/>
                        </div>
                        <div className="content">
                            <div className="cont">
                                <h2>Who We Are</h2>
                            </div>
                            <p className="mb-3">Founded with a clear mission to bring efficiency, convenience, and innovation to everyday life, Arri Tech Ltd specializes in launching and managing purpose-driven digital platforms across home services, retail, and consumer support.</p>
                            <p>We combine deep industry knowledge with cutting-edge development and design to build products that are user-friendly, scalable, and impactful.</p>
                            <div className="team-contact-info">
                                <div className="icon-items">
                                    <div className="icon">
                                        <i className="fa-sharp fa-solid fa-phone-volume"></i>
                                    </div>
                                    <h5><a href="tel:+4475556602828">+44 75556 602828</a></h5>
                                </div>
                                <div className="icon-items">
                                    <div className="icon">
                                        <i className="fa-sharp fa-solid fa-location-dot"></i>
                                    </div>
                                    <h5>
                                        9 Telford Road, Southall London, United Kingdom
                                    </h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}