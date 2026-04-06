import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import HelpModal from './HelpModal.jsx';

// OAuth Configuration - Update these with your credentials
const OAUTH_CONFIG = {
  google: {
    clientId: process.env.REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID',
    redirectUri: `${window.location.origin}/auth/google/callback`,
    authEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
    scopes: ['openid', 'email', 'profile']
  },
  microsoft: {
    clientId: process.env.REACT_APP_MICROSOFT_CLIENT_ID || 'YOUR_MICROSOFT_CLIENT_ID',
    redirectUri: `${window.location.origin}/auth/microsoft/callback`,
    authEndpoint: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    scopes: ['openid', 'email', 'profile']
  },
  linkedin: {
    clientId: process.env.REACT_APP_LINKEDIN_CLIENT_ID || 'YOUR_LINKEDIN_CLIENT_ID',
    redirectUri: `${window.location.origin}/auth/linkedin/callback`,
    authEndpoint: 'https://www.linkedin.com/oauth/v2/authorization',
    scopes: ['r_basicprofile', 'r_emailaddress']
  }
};

const Upload = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [resume, setResume] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');
  const [showHelp, setShowHelp] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    // Simulate OAuth flow for development
    navigate('/auth/google/callback?code=mock-google-code');
  };

  const handleMicrosoftLogin = () => {
    // Simulate OAuth flow for development
    navigate('/auth/microsoft/callback?code=mock-microsoft-code');
  };

  const handleLinkedInLogin = () => {
    // Simulate OAuth flow for development
    navigate('/auth/linkedin/callback?code=mock-linkedin-code');
  };

  // Auto-fill form with OAuth user data
  React.useEffect(() => {
    const oauthUser = localStorage.getItem('oauthUser');
    if (oauthUser) {
      try {
        const userData = JSON.parse(oauthUser);
        setName(userData.name || '');
        setEmail(userData.email || '');
        localStorage.removeItem('oauthUser');
      } catch (err) {
        console.error('Error parsing OAuth user data:', err);
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    if (!resume && !text.trim()) {
      setError('Please upload a resume file or paste resume content');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    if (resume) formData.append('resume', resume);
    formData.append('text', text);

    try {
      const response = await fetch('/api/resumes/upload', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      if (response.ok) {
        // Save to local history
        let history = JSON.parse(localStorage.getItem('resumeHistory') || '[]');
        history.unshift({
          id: data.id,
          name: name,
          score: data.score,
          date: new Date().toISOString()
        });
        history = history.slice(0, 10); // Keep last 10
        localStorage.setItem('resumeHistory', JSON.stringify(history));
        
        navigate('/result', { state: { score: data.score, name: name, id: data.id, breakdown: data.breakdown, wordCount: data.wordCount } });
      } else {
        setError(data.error || 'Failed to analyze resume');
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setResume(file);
      } else {
        setError('Please upload a PDF or DOCX file');
      }
    }
  };

  return (
    <div className="upload-page">
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top">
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
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link active" to="/upload">Upload Resume</Link>
              <Link className="nav-link" to="/admin">Admin</Link>
              <button className="btn btn-link nav-link" onClick={() => setShowHelp(true)} style={{ fontSize: '1rem' }}>
                ❓ Help
              </button>
            </div>
          </div>
        </div>
      </nav>
      <HelpModal show={showHelp} onClose={() => setShowHelp(false)} />

      <div className="upload-page-container py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            {/* Left Side - Benefits */}
            <div className="col-lg-5">
              <div className="upload-benefits">
                <h1 className="fw-900 mb-4" style={{ fontSize: '2.5rem', color: 'var(--text-default)' }}>
                  📊 Analyze Your Resume
                </h1>
                <p className="lead text-muted mb-4">
                  Get instant feedback on your resume with our AI-powered scoring system and receive personalized tips to improve your chances of landing your dream job.
                </p>

                {/* Benefits List */}
                <div className="benefits-list mb-5">
                  <div className="benefit-item mb-3">
                    <div className="d-flex align-items-start">
                      <span className="benefit-icon me-3" style={{ fontSize: '1.5rem' }}>⚡</span>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: 'var(--text-default)' }}>Instant Results</h6>
                        <p className="text-muted small mb-0">Get your score in seconds</p>
                      </div>
                    </div>
                  </div>
                  <div className="benefit-item mb-3">
                    <div className="d-flex align-items-start">
                      <span className="benefit-icon me-3" style={{ fontSize: '1.5rem' }}>🎯</span>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: 'var(--text-default)' }}>Personalized Tips</h6>
                        <p className="text-muted small mb-0">Tailored recommendations for your needs</p>
                      </div>
                    </div>
                  </div>
                  <div className="benefit-item mb-3">
                    <div className="d-flex align-items-start">
                      <span className="benefit-icon me-3" style={{ fontSize: '1.5rem' }}>📈</span>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: 'var(--text-default)' }}>Detailed Analysis</h6>
                        <p className="text-muted small mb-0">Complete breakdown of all sections</p>
                      </div>
                    </div>
                  </div>
                  <div className="benefit-item">
                    <div className="d-flex align-items-start">
                      <span className="benefit-icon me-3" style={{ fontSize: '1.5rem' }}>🔒</span>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: 'var(--text-default)' }}>100% Secure</h6>
                        <p className="text-muted small mb-0">Your data is private and protected</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="trust-badges">
                  <div className="badge-item d-inline-block me-3 mb-2">
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>✓ 10,000+ Resumes Analyzed</span>
                  </div>
                  <div className="badge-item d-inline-block me-3 mb-2">
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>✓ 4.9/5 Rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="col-lg-7">
              <div className="upload-form-card" style={{
                background: 'white',
                borderRadius: '20px',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)',
                padding: '3rem',
                border: '1px solid #e5e7eb'
              }}>
                {/* Login Options */}
                <div className="mb-4">
                  <h6 className="text-center fw-bold text-muted mb-3" style={{ fontSize: '0.9rem' }}>START WITH YOUR ACCOUNT</h6>
                  
                  <div className="row g-2 mb-4">
                    {/* Google Login */}
                    <div className="col-4">
                      <button 
                        onClick={handleGoogleLogin}
                        className="btn w-100 p-3 border-2"
                        style={{
                          borderColor: '#e5e7eb',
                          backgroundColor: 'white',
                          transition: 'all 0.3s ease',
                          borderRadius: '10px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f9fafb';
                          e.currentTarget.style.borderColor = '#4285F4';
                          e.currentTarget.style.shadow = '0 2px 8px rgba(66, 133, 244, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                          e.currentTarget.style.borderColor = '#e5e7eb';
                          e.currentTarget.style.shadow = 'none';
                        }}
                        title="Sign in with Google"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto', display: 'block', marginBottom: '0.25rem' }}>
                          <rect width="24" height="24" fill="white"/>
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: '#6b7280', fontWeight: '500' }}>Google</div>
                      </button>
                    </div>

                    {/* Microsoft Login */}
                    <div className="col-4">
                      <button 
                        onClick={handleMicrosoftLogin}
                        className="btn w-100 p-3 border-2"
                        style={{
                          borderColor: '#e5e7eb',
                          backgroundColor: 'white',
                          transition: 'all 0.3s ease',
                          borderRadius: '10px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f9fafb';
                          e.currentTarget.style.borderColor = '#00A4EF';
                          e.currentTarget.style.shadow = '0 2px 8px rgba(0, 164, 239, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                          e.currentTarget.style.borderColor = '#e5e7eb';
                          e.currentTarget.style.shadow = 'none';
                        }}
                        title="Sign in with Microsoft"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto', display: 'block', marginBottom: '0.25rem' }}>
                          <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                          <rect x="14" y="1" width="9" height="9" fill="#7FBA00"/>
                          <rect x="1" y="14" width="9" height="9" fill="#00A4EF"/>
                          <rect x="14" y="14" width="9" height="9" fill="#FFB900"/>
                        </svg>
                        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: '#6b7280', fontWeight: '500' }}>Microsoft</div>
                      </button>
                    </div>

                    {/* LinkedIn Login */}
                    <div className="col-4">
                      <button 
                        onClick={handleLinkedInLogin}
                        className="btn w-100 p-3 border-2"
                        style={{
                          borderColor: '#e5e7eb',
                          backgroundColor: 'white',
                          transition: 'all 0.3s ease',
                          borderRadius: '10px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f9fafb';
                          e.currentTarget.style.borderColor = '#0077B5';
                          e.currentTarget.style.shadow = '0 2px 8px rgba(0, 119, 181, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                          e.currentTarget.style.borderColor = '#e5e7eb';
                          e.currentTarget.style.shadow = 'none';
                        }}
                        title="Sign in with LinkedIn"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto', display: 'block', marginBottom: '0.25rem' }}>
                          <rect width="24" height="24" fill="white"/>
                          <path d="M2 2h20v20H2z" fill="#0077B5"/>
                          <path d="M6.5 7c1.1 0 2-0.9 2-2s-0.9-2-2-2-2 0.9-2 2 0.9 2 2 2zm1.5 3H5v10h3V10zm6.5 0h-3v10h3v-5.5c0-1.5 2-2.5 3-2.5 1.5 0 2 1.5 2 3.5V20h3v-5.5c0-3-1.5-4.5-3.5-4.5-1 0-2 0.5-2.5 1.5V10z" fill="white"/>
                        </svg>
                        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: '#6b7280', fontWeight: '500' }}>LinkedIn</div>
                      </button>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mb-4">
                    <hr className="flex-grow-1" style={{ borderColor: '#e5e7eb' }} />
                    <span className="px-3 text-muted" style={{ fontSize: '0.9rem' }}>Or continue manually</span>
                    <hr className="flex-grow-1" style={{ borderColor: '#e5e7eb' }} />
                  </div>
                </div>

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
                    <strong>⚠️ Error:</strong> {error}
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setError('')}
                    ></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Name Input */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-bold" style={{ color: '#374151' }}>
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input 
                      type="text" 
                      className="form-control form-control-lg" 
                      id="name"
                      placeholder="John Doe"
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required
                      style={{
                        borderRadius: '10px',
                        borderColor: '#e5e7eb',
                        borderWidth: '2px',
                        padding: '0.8rem 1rem'
                      }}
                    />
                  </div>

                  {/* Email Input */}
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-bold" style={{ color: '#374151' }}>
                      Email Address <span className="text-danger">*</span>
                    </label>
                    <input 
                      type="email" 
                      className="form-control form-control-lg" 
                      id="email"
                      placeholder="john@example.com"
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required
                      style={{
                        borderRadius: '10px',
                        borderColor: '#e5e7eb',
                        borderWidth: '2px',
                        padding: '0.8rem 1rem'
                      }}
                    />
                  </div>

                  {/* Tab Navigation */}
                  <div className="btn-group w-100 mb-4" role="group">
                    <button
                      type="button"
                      onClick={() => setActiveTab('upload')}
                      className={`btn fw-bold py-2 ${activeTab === 'upload' ? 'btn-primary' : 'btn-outline-secondary'}`}
                      style={{ borderRadius: '10px 0 0 10px', borderWidth: '2px' }}
                    >
                      📁 Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('paste')}
                      className={`btn fw-bold py-2 ${activeTab === 'paste' ? 'btn-primary' : 'btn-outline-secondary'}`}
                      style={{ borderRadius: '0 10px 10px 0', borderWidth: '2px' }}
                    >
                      📝 Paste Text
                    </button>
                  </div>

                  {/* Upload Tab */}
                  {activeTab === 'upload' && (
                    <div className="mb-4">
                      <label htmlFor="resume" className="form-label fw-bold" style={{ color: '#374151' }}>
                        Resume File (PDF or DOCX)
                      </label>
                      <div
                        className={`border-2 border-dashed rounded-3 p-5 text-center transition ${
                          dragActive ? 'bg-primary bg-opacity-10 border-primary' : 'border-secondary'
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        style={{ 
                          cursor: 'pointer', 
                          transition: 'all 0.3s ease',
                          borderRadius: '15px',
                          backgroundColor: dragActive ? '#f0f4ff' : '#f9fafb',
                          borderColor: dragActive ? '#4F46E5' : '#d1d5db',
                          minHeight: '180px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <input 
                          type="file" 
                          className="form-control form-control-lg d-none" 
                          id="resume"
                          onChange={(e) => setResume(e.target.files[0])} 
                          accept=".pdf,.docx"
                        />
                        <label htmlFor="resume" style={{ cursor: 'pointer', marginBottom: 0, width: '100%' }}>
                          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                          <div className="fw-bold mb-2" style={{ color: 'var(--text-default)', fontSize: '1.1rem' }}>
                            Choose your resume or drag it here
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                            Supported formats: PDF, DOCX (Max 10MB)
                          </div>
                        </label>
                      </div>
                      {resume && (
                        <div className="alert alert-success mt-3 mb-0">
                          <span className="text-success fw-bold">✓ File selected: </span>
                          <span>{resume.name}</span>
                          <span className="text-muted"> ({(resume.size / 1024).toFixed(2)} KB)</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Paste Tab */}
                  {activeTab === 'paste' && (
                    <div className="mb-4">
                      <label htmlFor="text" className="form-label fw-bold" style={{ color: '#374151' }}>
                        Paste Your Resume Content
                      </label>
                      <textarea 
                        className="form-control form-control-lg" 
                        id="text"
                        placeholder="Paste your resume text here... Include all your experience, education, skills, and achievements."
                        value={text} 
                        onChange={(e) => setText(e.target.value)} 
                        rows="8"
                        style={{
                          borderRadius: '12px',
                          borderColor: '#e5e7eb',
                          borderWidth: '2px',
                          padding: '1rem',
                          fontFamily: 'monospace',
                          fontSize: '0.95rem'
                        }}
                      ></textarea>
                      <small className="text-muted d-block mt-2">
                        {text.length} characters | Minimum 50 characters recommended
                      </small>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg fw-bold w-100"
                    disabled={loading}
                    style={{
                      borderRadius: '12px',
                      padding: '1rem',
                      background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                      border: 'none',
                      fontSize: '1.1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 12px 25px rgba(79, 70, 229, 0.3)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Analyzing your resume...
                      </>
                    ) : (
                      '✨ Analyze My Resume'
                    )}
                  </button>

                  {/* Back Link */}
                  <div className="mt-4 text-center">
                    <p className="text-muted mb-0">
                      <Link to="/" className="text-decoration-none fw-bold" style={{ color: '#4F46E5' }}>
                        ← Back to Home
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;