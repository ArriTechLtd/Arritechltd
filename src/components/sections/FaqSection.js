import faqImg from '@/assets/img/faq/faq-img.png';

export default function FaqSectionFive() {
    return (
        <section className="faq-section-3 fix section-padding section-bg">
            <div className="container">
                <div className="section-title text-center wow fadeInUp" data-wow-delay=".3s">
                    <h2>Frequently Asked Questions (FAQs)</h2>
                </div>
                <div className="faq-wrapper-3">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="faq-image">
                                <img src={faqImg.src} alt="img"/>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="faq-items">
                                <div className="accordion" id="accordionExample">
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <h2 className="accordion-header" id="headingOne">
                                            <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                                    data-bs-target="#collapseOne" aria-expanded="true"
                                                    aria-controls="collapseOne">
                                                What is Arri Tech Ltd?
                                            </button>
                                        </h2>
                                        <div id="collapseOne" className="accordion-collapse collapse show"
                                             aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p>
                                                   Arri Tech Ltd is a UK-registered technology company based in London. We build and operate digital platforms that simplify everyday tasks for homeowners and consumers, including marketplaces, e-commerce stores, and on-demand service apps.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".5s">
                                        <h2 className="accordion-header" id="headingTwo">
                                            <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapseTwo" aria-expanded="false"
                                                    aria-controls="collapseTwo">
                                                What platforms are managed by Arri Tech Ltd?
                                            </button>
                                        </h2>
                                        <div id="collapseTwo" className="accordion-collapse collapse"
                                             aria-labelledby="headingTwo"
                                             data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p>We manage three core brands:</p>
                                                <ul>
                                                    <li>Urban Gaffa – A marketplace connecting homeowners with local tradespeople.</li>
                                                    <li>Pure Lavish – An e-commerce platform offering premium bathroom and kitchen products.</li>
                                                    <li>iFixxer – An app that allows users to book home services quickly and easily.</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".7s">
                                        <h2 className="accordion-header" id="headingthree">
                                            <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsethree" aria-expanded="false"
                                                    aria-controls="collapsethree">
                                                 Do you provide custom development or design services to external clients?
                                            </button>
                                        </h2>
                                        <div id="collapsethree" className="accordion-collapse collapse"
                                             aria-labelledby="headingthree" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p>Currently, our focus is on building and expanding our own platforms. However, if you're interested in partnerships or white-label solutions, feel free to contact us.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <h2 className="accordion-header" id="headingfour">
                                            <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsefour" aria-expanded="false"
                                                    aria-controls="collapsefour">
                                                Where do you operate?
                                            </button>
                                        </h2>
                                        <div id="collapsefour" className="accordion-collapse collapse"
                                             aria-labelledby="headingfour"
                                             data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p>While we're based in London, UK, our platforms operate nationwide—serving customers and service providers across the United Kingdom.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item mb-0 wow fadeInUp" data-wow-delay=".5s">
                                        <h2 className="accordion-header" id="headingfive">
                                            <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsefive" aria-expanded="false"
                                                    aria-controls="collapsefive">
                                                How can I get in touch with Arri Tech Ltd?
                                            </button>
                                        </h2>
                                        <div id="collapsefive" className="accordion-collapse collapse"
                                             aria-labelledby="headingfive"
                                             data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p>You can reach us through our [Contact Page], by email at info@arritechlts.com, or follow each brand’s social media channels for updates and support.</p>
                                            </div>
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