'use client';

import { useState } from 'react';
import brandImg1 from "@/assets/img/brand/01.png";
import brandImg2 from "@/assets/img/brand/02.png";
import brandImg3 from "@/assets/img/brand/03.png";
import brandImg4 from "@/assets/img/brand/04.png";
import brandImg5 from "@/assets/img/brand/05.png";
import brandImg6 from "@/assets/img/brand/06.png";

export default function ContactUsSectionOne() {

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // allowed subjects
    const validSubjects = [
        'General Inquiry',
        'Support',
        'Sales',
        'Other',
    ];

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // basic front‑end validation
        if (!form.name || !form.email || !form.phone || !form.subject || !form.message) {
        return setError('All fields are required.');
        }
        if (!validSubjects.includes(form.subject)) {
        return setError('Please choose a valid subject.');
        }

        setLoading(true);
        try {
        const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || 'Failed to submit');
        setSuccess('Your message has been sent—thank you!');
        setForm({ name:'', email:'', phone:'', subject:'', message:'' });
        } catch (err) {
        setError(err.message);
        } finally {
        setLoading(false);
        }
    };

    return (
        <section className="contact-section section-padding">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="row g-4 align-items-center justify-content-between">
                        <div className="col-lg-5">
                            <div className="contact-content">
                                <div className="section-title mb-0">
                                    <h2 className="text-black wow fadeInUp" data-wow-delay=".3s">Contact Us</h2>
                                    <p className="text-black mt-3 wow fadeInUp" data-wow-delay=".5s">
                                        Information Technology is a evolving field tencompasses the study application
                                        computing Information Technology is a evolving field that encompasses
                                    </p>
                                </div>
                                <ul className="contact-info wow fadeInUp" data-wow-delay=".7s">
                                    <li>
                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                            Address
                                        </span>
                                        9 Telford Road, Southall London, United Kingdom
                                    </li>
                                    <li>
                                        <span>
                                            <i className="fa-solid fa-envelope"></i>
                                            Email
                                        </span>
                                        <a href="mailto:info@arritechltd.com">info@arritechltd.com</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <form onSubmit={handleSubmit} className="contact-form-items">
                                {error && <p className="text-danger mb-3">{error}</p>}
                                {success && <p className="text-success mb-3">{success}</p>}

                                <div className="row g-4">
                                    {/** Name */}
                                    <div className="col-lg-6">
                                        <div className="form-clt">
                                        <span>Name</span>
                                        <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} disabled={loading} />
                                        </div>
                                    </div>

                                    {/** Email */}
                                    <div className="col-lg-6">
                                        <div className="form-clt">
                                        <span>Email</span>
                                        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} disabled={loading} />
                                        </div>
                                    </div>

                                    {/** Phone */}
                                    <div className="col-lg-6">
                                        <div className="form-clt">
                                        <span>Phone</span>
                                        <input type="tel" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} disabled={loading} />
                                        </div>
                                    </div>

                                    {/** Subject as select */}
                                    <div className="col-lg-6">
                                        <div className="form-clt">
                                            <span>Subject</span>
                                            <div className="form">
                                                <select className="single-select nice-select w-100" name="subject" value={form.subject} onChange={handleChange} disabled={loading} >
                                                    <option value="">Select Subject</option>
                                                    {validSubjects.map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/** Message */}
                                    <div className="col-lg-12">
                                        <div className="form-clt">
                                        <span>Message</span>
                                        <textarea name="message" placeholder="Type Here" value={form.message} onChange={handleChange} disabled={loading} />
                                        </div>
                                    </div>

                                    {/** Submit */}
                                    <div className="col-lg-12">
                                        <button type="submit" className="theme-btn" disabled={loading} >
                                        <span>
                                            {loading ? 'Sending…' : 'Send Now'} <i className="icon-arrow-right" />
                                        </span>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="brand-section section-padding pb-0">
                    <div className="brand-slider marquee-wrap">
                        <div className=" marquee">
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg1.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg2.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg3.src} alt="img"/>
                                </div>
                            </div>
                            <div className="slide marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg4.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg5.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg6.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg1.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg2.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg3.src} alt="img"/>
                                </div>
                            </div>
                            <div className="slide marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg4.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg5.src} alt="img"/>
                                </div>
                            </div>
                            <div className=" marquee-item">
                                <div className="brand-image">
                                    <img src={brandImg6.src} alt="img"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}