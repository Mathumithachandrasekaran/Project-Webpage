import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! (Simulation)');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="page-padding">
            <div className="container contact-container">
                <h1 className="page-title animate-fade-in">Get in Touch</h1>
                <div className="contact-grid animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <form className="contact-form glass-panel" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="form-input"
                                rows="5"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">Send Message</button>
                    </form>

                    <div className="contact-info glass-panel">
                        <h3>Contact Information</h3>
                        <p><strong>Address:</strong> Chennai, Tamilnadu</p>
                        <p><strong>Email:</strong> contact@eagle.ai</p>
                        <p><strong>Phone:</strong> 1234567890</p>
                        <div className="map-placeholder">
                            Map View (Simulation)
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
