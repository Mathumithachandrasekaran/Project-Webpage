import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Logged in! (Simulation)');
    };

    return (
        <div className="login-page">
            <div className="container login-container">
                <form className="login-form glass-panel animate-fade-in" onSubmit={handleSubmit}>
                    <h2 className="text-center">Welcome Back</h2>
                    <p className="text-center text-muted">Sign in to access your Eagle AI dashboard</p>
                    <p className="text-center text-muted">Sign in to access your Eagle AI dashboard</p>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block">Sign In</button>

                    <p className="text-center text-sm" style={{ marginTop: '20px' }}>
                        Don't have an account? <Link to="/signup"className="link-primary">Sign up</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
