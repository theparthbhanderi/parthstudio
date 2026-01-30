import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import './Home.css';

export const Home: React.FC = () => {
    return (
        <div className="home-page">
            <Navbar />

            {/* 1. Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title animate-enter delay-1">
                            We design and build <br />
                            serious digital products.
                        </h1>
                        <p className="hero-subtitle animate-enter delay-2">
                            For founders, startups, and teams who need <br />
                            clarity, precision, and long-term execution.
                        </p>
                        <div className="hero-actions animate-enter delay-3">
                            <Button size="lg" onClick={() => window.location.href = '/contact'}>
                                Work with Parth Studio
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. What We Do */}
            <section className="section bg-surface text-center">
                <div className="container">
                    <div className="content-narrow">
                        <h2 className="section-title">Product-First Engineering</h2>
                        <p className="section-desc">
                            We don't experiment on clients. We build our own complex products first.
                            Our flagship, <strong>FixPix</strong>, processes 4K media in-browser using WebAssembly.
                            We bring that same architectural rigor to your project.
                        </p>
                    </div>
                </div>
            </section>

            {/* 3. Services Overview */}
            <section id="services" className="section">
                <div className="container">
                    <h2 className="section-header-flat">Our Expertise</h2>
                    <div className="grid-2">
                        <Card hover className="service-card">
                            <span className="force-large">WEB DEVELOPMENT</span>
                            <p>Robust, scalable full-stack applications using modern standards (React, Node, TypeScript).</p>
                        </Card>
                        <Card hover className="service-card">
                            <span className="force-large">UI/UX DESIGN</span>
                            <p>Clean, iOS-inspired interfaces that prioritize clarity and user confidence.</p>
                        </Card>
                        <Card hover className="service-card">
                            <span className="force-large">AI INTEGRATION</span>
                            <p>Practical implementation of LLMs and agents to automate complex workflows.</p>
                        </Card>
                        <Card hover className="service-card">
                            <span className="force-large">STARTUP MVPs</span>
                            <p>Rapid iteration from 0 to 1 without sacrificing code quality or design integrity.</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* 4. Who We Work With */}
            <section className="section bg-surface">
                <div className="container">
                    <div className="content-narrow text-center">
                        <h2 className="section-title">Built for builders</h2>
                        <div className="tags-container">
                            <span className="tag">Founders</span>
                            <span className="tag">Early-stage Startups</span>
                            <span className="tag">Product Teams</span>
                        </div>
                        <p className="section-desc mt-4">
                            We partner with those who prefer long-term value over short-term hype.
                        </p>
                    </div>
                </div>
            </section>

            {/* 5. Proof Section (FixPix) */}
            <section id="work" className="section">
                <div className="container">
                    <h2 className="section-header-flat">Selected Work</h2>
                    <div className="showcase-wrapper">
                        <a href="https://fixpix.in" target="_blank" rel="noopener noreferrer" className="showcase-link">
                            <div className="showcase-image-container">
                                <img src="/images/fixpix.png" alt="FixPix Showcase" className="showcase-image" />
                            </div>
                            <div className="showcase-details">
                                <h3>FixPix.in (Flagship)</h3>
                                <p>
                                    <strong>Challenge:</strong> Desktop-class performance in the browser. <br />
                                    <strong>Solution:</strong> Rust Core + WebAssembly. Zero Server Latency.
                                </p>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

            {/* 6. Our Process */}
            <section className="section bg-surface overflow-hidden">
                <div className="container">
                    <h2 className="section-header-flat">How We Work</h2>
                    <div className="process-scroller">
                        <div className="process-step">
                            <span className="step-number">01</span>
                            <h4>Discovery</h4>
                            <p>Understanding the core problem and defining success.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-number">02</span>
                            <h4>Design</h4>
                            <p>Crafting the interface with high fidelity and detail.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-number">03</span>
                            <h4>Build</h4>
                            <p>Production-grade code, tested and scalable.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-number">04</span>
                            <h4>Launch</h4>
                            <p>Smooth deployment and initial monitoring.</p>
                        </div>
                        <div className="process-step">
                            <span className="step-number">05</span>
                            <h4>Support</h4>
                            <p>Ongoing iteration and improvement.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Final CTA */}
            <section className="section contact-section">
                <div className="container">
                    <div className="hero-content">
                        <h2 className="hero-title">
                            Let’s build something serious.
                        </h2>
                        <p className="hero-subtitle">
                            Open for new collaborations starting Q2 2026.
                        </p>
                        <Button size="lg" onClick={() => window.location.href = '/contact'}>
                            Work with Parth Studio
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};
