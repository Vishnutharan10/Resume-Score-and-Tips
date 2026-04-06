import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HelpModal from './HelpModal.jsx';

const Home = () => {
  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [showHelp, setShowHelp] = useState(false);
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('resumeHistory') || '[]');
    setRecentAnalyses(history.slice(0, 5));
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('resumeHistory');
    setRecentAnalyses([]);
  };

  React.useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="home-container">
      <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            📄 Resume Score Checker
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
              <Link className="nav-link" to="/upload">
                Upload Resume
              </Link>
              <Link className="nav-link" to="/admin">
                Admin
              </Link>
              <button className="btn btn-link nav-link" onClick={() => setShowHelp(true)} style={{ fontSize: '1rem' }}>
                ❓ Help
              </button>
            </div>
          </div>
        </div>
      </nav>
      <HelpModal show={showHelp} onClose={() => setShowHelp(false)} />

      {/* Welcome toast */}
      {showToast && (
        <div className="toast-container position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1055 }}>
          <div className="toast show" role="alert">
            <div className="toast-header">
              <strong className="me-auto">Resume Checker</strong>
              <button type="button" className="btn-close" onClick={() => setShowToast(false)}></button>
            </div>
            <div className="toast-body">
              Welcome! Click "Upload Resume" to begin your analysis.
            </div>
          </div>
        </div>
      )}

      <section className="hero bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6 hero-content text-center text-lg-start">
              <h1 className="display-3 fw-bold mb-4">Resume Score Checker</h1>
              <p className="lead mb-4">
                Analyze your resume and get actionable improvement suggestions.
              </p>
              <p className="mb-4">
                Instant AI-powered feedback, personalized tips, and detailed section-by-section insights.
              </p>
              <Link 
                to="/upload" 
                className="btn btn-light btn-lg px-5 py-3"
              >
                Start Analyzing
              </Link>
            </div>
            <div className="col-lg-6 text-center mt-5 mt-lg-0">
              <img src="/resume-illustration.svg" alt="Resume illustration" className="img-fluid hero-img" />
            </div>
          </div>
        </div>
        <img src="/wave.svg" alt="wave" className="wave-bottom" />
      </section>

      <section className="features-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">✨ Core Strengths</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="feature-card text-center p-4 h-100 shadow-sm">
                <img src="/analysis-chart.svg" alt="analysis" className="feature-img mb-3"/>
                <h5 className="fw-bold mb-2">Deep Insights</h5>
                <p className="text-muted mb-0">See how each section of your resume performs</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="feature-card text-center p-4 h-100 shadow-sm">
                <img src="/score-gauge.svg" alt="score" className="feature-img mb-3"/>
                <h5 className="fw-bold mb-2">Instant Score</h5>
                <p className="text-muted mb-0">Get your resume graded on a 0-100 scale instantly</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="feature-card text-center p-4 h-100 shadow-sm">
                <img src="/upload-icon.svg" alt="upload" className="feature-img mb-3"/>
                <h5 className="fw-bold mb-2">Easy Upload</h5>
                <p className="text-muted mb-0">Quick drag & drop or paste text</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="feature-card text-center p-4 h-100 shadow-sm">
                <img src="/tips-icon.svg" alt="tips" className="feature-img mb-3"/>
                <h5 className="fw-bold mb-2">Smart Suggestions</h5>
                <p className="text-muted mb-0">Receive tailored tips to boost your resume</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="how-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">🛠️ How It Works</h2>
          <div className="row g-4 align-items-center">
            <div className="col-md-4 text-center">
              <img src="/upload-icon.svg" alt="step1" className="feature-img mb-3" />
              <h5 className="fw-bold">1. Upload</h5>
              <p className="text-muted">Submit your PDF/DOCX or paste the content.</p>
            </div>
            <div className="col-md-4 text-center">
              <img src="/analysis-chart.svg" alt="step2" className="feature-img mb-3" />
              <h5 className="fw-bold">2. Analyze</h5>
              <p className="text-muted">Our engine scores every section and checks keywords.</p>
            </div>
            <div className="col-md-4 text-center">
              <img src="/score-gauge.svg" alt="step3" className="feature-img mb-3" />
              <h5 className="fw-bold">3. Improve</h5>
              <p className="text-muted">Receive detailed feedback and download or share results.</p>
            </div>
          </div>
        </div>
      </section>

      {recentAnalyses.length > 0 && (
        <section className="recent-section">
          <div className="container">
            <h2 className="text-center mb-5 fw-bold">📋 Recent Analyses</h2>
            <div className="row g-4">
              {recentAnalyses.map((analysis, index) => (
                <div key={index} className="col-md-6 col-lg-4">
                  <div className="card shadow h-100" style={{ border: 'none', borderTop: '4px solid #4F46E5' }}>
                    <div className="card-body">
                      <h6 className="card-title fw-bold text-primary">{analysis.name}</h6>
                      <div className="d-flex align-items-center justify-content-between mt-3">
                        <div>
                          <span className="text-muted small">Score: </span>
                          <span className="fw-bold text-primary" style={{ fontSize: '1.5rem' }}>{analysis.score}</span>
                          <span className="text-muted small">/100</span>
                        </div>
                        <div style={{
                          width: '70px',
                          height: '70px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: analysis.score >= 80 ? 'linear-gradient(135deg, #10B981, #059669)' : 
                                     analysis.score >= 60 ? 'linear-gradient(135deg, #06B6D4, #0891B2)' : 
                                     analysis.score >= 40 ? 'linear-gradient(135deg, #F59E0B, #D97706)' : 
                                     'linear-gradient(135deg, #EF4444, #DC2626)',
                          color: 'white',
                          fontWeight: 'bold',
                          fontSize: '1.5rem',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                        }}>
                          {analysis.score}
                        </div>
                      </div>
                      <small className="text-muted d-block mt-3">
                        📅 {new Date(analysis.date).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-5">
              <button 
                onClick={clearHistory}
                className="btn btn-outline-danger btn-sm fw-bold"
              >
                🗑️ Clear History
              </button>
            </div>
          </div>
        </section>
      )}

      <footer className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="fw-bold mb-3">📄 Resume Score Checker</h5>
              <p className="text-muted">The best way to improve your resume and land your dream job with AI-powered analysis.</p>
            </div>
            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="fw-bold mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-muted text-decoration-none">🏠 Home</Link></li>
                <li><Link to="/upload" className="text-muted text-decoration-none">📤 Upload Resume</Link></li>
                <li><Link to="/admin" className="text-muted text-decoration-none">⚙️ Admin Panel</Link></li>
              </ul>
            </div>
            <div className="col-md-4">
              <h5 className="fw-bold mb-3">Features</h5>
              <ul className="list-unstyled">
                <li><span className="text-muted">🚀 Instant Analysis</span></li>
                <li><span className="text-muted">💡 Smart Tips</span></li>
                <li><span className="text-muted">📊 Detailed Breakdown</span></li>
              </ul>
            </div>
          </div>
          <hr className="bg-secondary" />
          <p className="text-center text-muted mb-0">&copy; 2026 Resume Score Checker. All rights reserved. | Made with ❤️</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;