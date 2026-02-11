import React from 'react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="container hero-content">
                    <div className="hero-text animate-fade-in">
                        <h1 className="hero-title">
                            Experience the Future of <br />
                            <span className="gradient-text">Eagle AI</span>
                        </h1>
                        <p className="hero-subtitle">
                            Advanced artificial intelligence solutions designed to elevate your business to new heights. Precision, speed, and vision.
                        </p>

                    </div>

                </div>
            </section >

            <section className="features-section">
                <div className="container">
                    <h2 className="section-title text-center">Why Choose Eagle AI?</h2>
                    <div className="features-grid">
                        <div className="feature-card glass-panel">
                            <div className="feature-icon">🚀</div>
                            <h3>Speed & Efficiency</h3>
                            <p>Process data at lightning speeds with our optimized algorithms.</p>
                        </div>
                        <div className="feature-card glass-panel">
                            <div className="feature-icon">🛡️</div>
                            <h3>Secure & Private</h3>
                            <p>Enterprise-grade security ensures your data remains yours.</p>
                        </div>
                        <div className="feature-card glass-panel">
                            <div className="feature-icon">🧠</div>
                            <h3>Advanced Learning</h3>
                            <p>Self-improving models that adapt to your specific needs.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div >
    );
};

export default Home;
