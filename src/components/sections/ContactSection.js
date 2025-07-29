'use client';

import { useState } from 'react';
import contactImg2 from "@/assets/img/contact/contact-2.png";

export default function ContactSection() {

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
        <div className="contact-section-44 fix section-bg-2">
            <div className="contact-image">
                <img src={contactImg2.src} alt="img"/>
            </div>
            <div className="container">
                <div className="contact-wrapper-12 style-2">
                    <div className="row g-4">
                        <div className="col-xl-6">
                            <div className="contact-box">
                                <div className="section-title mb-0">
                                    <h2>Get In Touch</h2>
                                </div>
                                <form onSubmit={handleSubmit} id="contact-form1" className="contact-form-items">
                                    {error && <p className="text-danger mb-3">{error}</p>}
                                    {success && <p className="text-success mb-3">{success}</p>}
                                    <div className="row g-4">
                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Name"
                                                value={form.name}
                                                onChange={handleChange}
                                                disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <input
                                                type="email"
                                                name="email"
                                                placeholder="Email"
                                                value={form.email}
                                                onChange={handleChange}
                                                disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <input
                                                type="phone"
                                                name="phone"
                                                placeholder="Phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <div className="form">
                                                <select
                                                    className="single-select nice-select w-100"
                                                    name="subject"
                                                    value={form.subject}
                                                    onChange={handleChange}
                                                    disabled={loading}
                                                >
                                                    <option value="">Select Service</option>
                                                    {validSubjects.map(s => (
                                                    <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-lg-12">
                                            <div className="form-clt">
                                                <textarea
                                                name="message"
                                                placeholder="Type Here"
                                                value={form.message}
                                                onChange={handleChange}
                                                disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-12">
                                            <button type="submit" className="theme-btn" disabled={loading}>
                                                <span>
                                                {loading ? 'Sending…' : 'Send Now'} <i className="icon-arrow-right"></i>
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}