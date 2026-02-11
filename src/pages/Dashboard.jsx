import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <div className="dashboard-sidebar glass-panel">
                <div className="user-profile-summary">
                    <div className="avatar">AD</div>
                    <div className="user-info">
                        <h4>Alex Developer</h4>
                        <span>Pro Plan</span>
                    </div>
                </div>
                <nav className="dashboard-nav">
                    <ul>
                        <li className="active">Overview</li>
                        <li>Analytics</li>
                        <li>Projects</li>
                        <li>Settings</li>
                        <li>Billing</li>
                    </ul>
                </nav>
            </div>

            <div className="dashboard-main">
                <header className="dashboard-header glass-panel">
                    <h2>Overview</h2>
                    <div className="header-actions">
                        <button className="btn btn-primary btn-sm">+ New Project</button>
                    </div>
                </header>

                <div className="stats-row">
                    <div className="stat-card glass-panel">
                        <h3>Total API Calls</h3>
                        <div className="stat-number">2.4M</div>
                        <span className="stat-trend positive">↑ 12% this week</span>
                    </div>
                    <div className="stat-card glass-panel">
                        <h3>Active Models</h3>
                        <div className="stat-number">8</div>
                        <span className="stat-trend">Stable</span>
                    </div>
                    <div className="stat-card glass-panel">
                        <h3>Storage Used</h3>
                        <div className="stat-number">45GB</div>
                        <span className="stat-trend positive">↑ 2.1GB today</span>
                    </div>
                    <div className="stat-card glass-panel">
                        <h3>Avg. Latency</h3>
                        <div className="stat-number">12ms</div>
                        <span className="stat-trend negative">↓ 3ms improvement</span>
                    </div>
                </div>

                <div className="dashboard-grid">
                    <div className="chart-panel glass-panel">
                        <h3>Usage Analytics</h3>
                        <div className="chart-placeholder">
                            <div className="bar" style={{ height: '40%' }}></div>
                            <div className="bar" style={{ height: '60%' }}></div>
                            <div className="bar" style={{ height: '35%' }}></div>
                            <div className="bar" style={{ height: '80%' }}></div>
                            <div className="bar" style={{ height: '55%' }}></div>
                            <div className="bar" style={{ height: '90%' }}></div>
                            <div className="bar" style={{ height: '70%' }}></div>
                        </div>
                        <p className="text-center text-muted" style={{ marginTop: '10px' }}>Daily Usage (Last 7 Days)</p>
                    </div>

                    <div className="activity-panel glass-panel">
                        <h3>Recent Activity</h3>
                        <ul className="activity-list-dash">
                            <li>
                                <div className="activity-icon">🚀</div>
                                <div>
                                    <strong>Project "Falcon" Deployed</strong>
                                    <span className="activity-time">2 hours ago</span>
                                </div>
                            </li>
                            <li>
                                <div className="activity-icon">⚠️</div>
                                <div>
                                    <strong>Rate Limit Warning</strong>
                                    <span className="activity-time">5 hours ago</span>
                                </div>
                            </li>
                            <li>
                                <div className="activity-icon">🔑</div>
                                <div>
                                    <strong>New API Key Generated</strong>
                                    <span className="activity-time">Yesterday</span>
                                </div>
                            </li>
                            <li>
                                <div className="activity-icon">💳</div>
                                <div>
                                    <strong>Invoice Paid</strong>
                                    <span className="activity-time">2 days ago</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
