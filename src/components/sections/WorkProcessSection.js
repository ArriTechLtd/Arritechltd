import linepng from "@/assets/img/process/linepng.png";
import processImg1 from "@/assets/img/process/01.svg";
import processImg2 from "@/assets/img/process/02.svg";
import processImg3 from "@/assets/img/process/03.svg";
import processImg4 from "@/assets/img/process/04.svg";

export default function WorkProcessSection() {
    return (
        <section className="work-process-section fix section-padding">
            <div className="container">
                <div className="section-title text-center">
                    <h2>Our Standard Work<br/> Process</h2>
                </div>
                <div className="process-work-wrapper">
                    <div className="line-shape">
                        <img src={linepng.src} alt=""/>
                    </div>
                    <div className="row">
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="work-process-items text-center">
                                <div className="icon">
                                    <img src={processImg1.src} alt="img"/>
                                    <h6 className="number">
                                        1
                                    </h6>
                                </div>
                                <div className="content">
                                    <h4>Choose a Service or Platform Goal</h4>
                                    <p>We begin by understanding your objectives—whether it's launching a marketplace, building an e-commerce solution, or creating a booking app.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="work-process-items text-center">
                                <div className="content style-2">
                                    <h4>Define Requirements</h4>
                                    <p>Our team gathers detailed requirements and maps out the features, user experience, and business goals to ensure a tailor-made solution.</p>
                                </div>
                                <div className="icon">
                                    <img src={processImg2.src} alt="img"/>
                                    <h6 className="number">
                                        2
                                    </h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="work-process-items text-center">
                                <div className="icon">
                                    <img src={processImg3.src} alt="img"/>
                                    <h6 className="number">
                                        3
                                    </h6>
                                </div>
                                <div className="content">
                                    <h4>Request a Strategy Meeting</h4>
                                    <p>We schedule a collaborative session to walk you through the proposed strategy, design flow, and development phases—keeping your input at the center.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="work-process-items text-center">
                                <div className="content style-2">
                                    <h4> Final Delivery & Ongoing Support</h4>
                                    <p>Once the platform is developed and launched, we provide full support, updates, and optimization to ensure long-term success.</p>
                                </div>
                                <div className="icon">
                                    <img src={processImg4.src} alt="img"/>
                                    <h6 className="number">
                                        4
                                    </h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}