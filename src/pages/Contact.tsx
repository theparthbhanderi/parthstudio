import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import './Contact.css';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        type: 'web',
        budget: '10k-25k',
        timeline: '',
        description: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here we would typically handle form submission
        alert('Thank you. We will be in touch shortly.');
    };

    return (
        <div className="contact-page">
            <Navbar />

            <section className="contact-hero section pt-200">
                <div className="container">
                    <div className="contact-layout">
                        {/* Left Side: Intro & Trust */}
                        <div className="contact-intro">
                            <h1 className="contact-title">Start a Project</h1>
                            <p className="contact-desc">
                                We accept a limited number of new projects each quarter to ensure
                                quality and attention to detail.
                            </p>

                            <div className="trust-notes">
                                <div className="trust-item">
                                    <h4>Response Time</h4>
                                    <p>We typically reply within 24 hours.</p>
                                </div>
                                <div className="trust-item">
                                    <h4>Collaboration</h4>
                                    <p>Direct access to the team, no middle-men.</p>
                                </div>
                                <div className="trust-item">
                                    <h4>Long-term Mindset</h4>
                                    <p>We build relationships, not just products.</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Form */}
                        <div className="contact-form-wrapper">
                            <Card className="contact-form-card">
                                <form onSubmit={handleSubmit} className="contact-form">
                                    <div className="form-group">
                                        <label htmlFor="name">Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="you@company.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="company">Company / Project Name</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            placeholder="Acme Inc."
                                            value={formData.company}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="type">Project Type</label>
                                            <div className="select-wrapper">
                                                <select id="type" name="type" value={formData.type} onChange={handleChange}>
                                                    <option value="web">Web Development</option>
                                                    <option value="app">Mobile App</option>
                                                    <option value="design">UI/UX Design</option>
                                                    <option value="mvp">Startup MVP</option>
                                                    <option value="ai">AI Integration</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="budget">Budget Range</label>
                                            <div className="select-wrapper">
                                                <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
                                                    <option value="5k-10k">$5k - $10k</option>
                                                    <option value="10k-25k">$10k - $25k</option>
                                                    <option value="25k-50k">$25k - $50k</option>
                                                    <option value="50k+">$50k+</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="description">Project Description</label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            placeholder="Tell us about the problem you're solving..."
                                            rows={4}
                                            value={formData.description}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="form-actions">
                                        <Button type="submit" size="lg" className="full-width">
                                            Send Inquiry
                                        </Button>
                                        <p className="form-footer">
                                            We value your privacy. Your idea is safe with us.
                                        </p>
                                    </div>
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};
