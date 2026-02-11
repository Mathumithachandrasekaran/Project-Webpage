import React from 'react';
import './Service.css';

const services = [
    { title: 'Predictive Analytics', desc: 'Forecast future trends with high accuracy.' },
    { title: 'Computer Vision', desc: 'Advanced image and video analysis systems.' },
    { title: 'NLP Solutions', desc: 'Natural language processing for human-like interaction.' },
    { title: 'Automation Bots', desc: 'Streamline workflows with intelligent agents.' },
    { title: 'Data Mining', desc: 'Extract valuable insights from massive datasets.' },
    { title: 'Cloud AI Integration', desc: 'Seamlessly deploy models to the cloud.' }
];

const Service = () => {
    return (
        <div className="page-padding">
            <div className="container">
                <h1 className="page-title animate-fade-in">Our Services</h1>
                <div className="services-grid animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    {services.map((service, index) => (
                        <div key={index} className="service-card glass-panel">
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <button className="btn-text">Learn More &rarr;</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Service;
