import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3>Eagle<span className="logo-accent">AI</span></h3>
                    <p>Soaring beyond limits with artificial intelligence.</p>
                </div>
                <div className="footer-section">
                    <p>&copy; {new Date().getFullYear()} Eagle AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
