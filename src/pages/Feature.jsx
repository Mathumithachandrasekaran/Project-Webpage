import React from 'react';
import './Feature.css';

const features = [
    {
        icon: '⚡',
        title: 'Real-time Processing',
        description: 'Analyze data streams instantly with our low-latency inference engine.',
        detail: 'Latency < 10ms'
    },
    {
        icon: '🔮',
        title: 'Predictive Modeling',
        description: 'Turn historical data into future insights with advanced regression models.',
        detail: 'Accuracy > 99%'
    },
    {
        icon: '🌐',
        title: 'Global Scale',
        description: 'Deploy models across edge devices and cloud regions effortlessly.',
        detail: '50+ Regions'
    },
    {
        icon: '🔒',
        title: 'End-to-End Encryption',
        description: 'Your data is encrypted at rest and in transit with military-grade standards.',
        detail: 'AES-256'
    },
    {
        icon: '🧩',
        title: 'Modular Architecture',
        description: 'Plug and play different AI modules to build custom solutions.',
        detail: 'API First'
    },
    {
        icon: '🎨',
        title: 'Generative Design',
        description: 'Create stunning visuals and prototypes with our generative AI tools.',
        detail: 'Unlimited Styles'
    }
];

const Feature = () => {
    return (
        <div className="page-padding">
            <div className="container">
                <div className="text-center mb-60">
                    <h1 className="page-title animate-fade-in">Powerful Features</h1>
                    <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        Unlock the full potential of artificial intelligence with our comprehensive suite of tools.
                    </p>
                </div>

                <div className="features-showcase animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    {features.map((feature, index) => (
                        <div key={index} className="feature-box glass-panel">
                            <div className="feature-header">
                                <span className="feature-icon-lg">{feature.icon}</span>
                                <span className="feature-detail-badge">{feature.detail}</span>
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>

                <div className="cta-section glass-panel animate-fade-in" style={{ marginTop: '80px', animationDelay: '0.3s' }}>
                    <h2>Ready to get started?</h2>
                    <p>Join thousands of developers building the future with Eagle AI.</p>
                </div>
            </div>
        </div>
    );
};

export default Feature;
