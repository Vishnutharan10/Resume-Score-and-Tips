# PURE REACT APPLICATION - COMPLETE CODE

## ✅ Project Status: COMPLETE & RUNNING

### 📂 File Structure
```
frontend/src/
├── App.jsx          (Main component with routing)
├── index.jsx        (Entry point)
├── App.css          (Global styles)
└── components/
    ├── Home.jsx     (Home page)
    ├── Upload.jsx   (Upload page)
    ├── Result.jsx   (Results page)
    └── Admin.jsx    (Admin panel)
```

### 🚀 Running Application
- **Backend**: http://localhost:6000 (Express.js)
- **Frontend**: http://localhost:3000 (React Dev Server)

---

## 👨‍💻 COMPLETE CODE FILES

### 1. App.jsx - Main Router Component
```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Upload from './components/Upload.jsx';
import Result from './components/Result.jsx';
import Admin from './components/Admin.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/result" element={<Result />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
```

### 2. index.jsx - React Entry Point
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
```

### 3. components/Home.jsx - Home Page
```jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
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
            </div>
          </div>
        </div>
      </nav>

      <section className="hero bg-primary text-white text-center py-5">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-8 mx-auto">
              <h1 className="display-3 fw-bold mb-4">Resume Score Checker</h1>
              <p className="lead mb-5">
                Analyze your resume and get actionable improvement suggestions
              </p>
              <p className="mb-5">
                Get instant feedback on your resume with our AI-powered scoring system.
                Receive personalized tips to improve your chances of landing your dream job.
              </p>
              <Link 
                to="/upload" 
                className="btn btn-light btn-lg px-5 py-3"
              >
                Start Analyzing Your Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Why Choose Us?</h2>
          <div className="row">
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="feature-card text-center p-4">
                <div className="feature-icon mb-3" style={{ fontSize: '3em' }}>🚀</div>
                <h5 className="fw-bold">Instant Analysis</h5>
                <p className="text-muted">Get your resume scored in seconds</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="feature-card text-center p-4">
                <div className="feature-icon mb-3" style={{ fontSize: '3em' }}>💡</div>
                <h5 className="fw-bold">Smart Tips</h5>
                <p className="text-muted">Personalized improvement suggestions</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="feature-card text-center p-4">
                <div className="feature-icon mb-3" style={{ fontSize: '3em' }}>📊</div>
                <h5 className="fw-bold">Visual Score</h5>
                <p className="text-muted">Clear progress bar visualization</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="feature-card text-center p-4">
                <div className="feature-icon mb-3" style={{ fontSize: '3em' }}>🔐</div>
                <h5 className="fw-bold">Private & Secure</h5>
                <p className="text-muted">Your data is completely secure</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5>Resume Score Checker</h5>
              <p>The best way to improve your resume and land your dream job.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
                <li><Link to="/upload" className="text-white-50 text-decoration-none">Upload Resume</Link></li>
                <li><Link to="/admin" className="text-white-50 text-decoration-none">Admin Panel</Link></li>
              </ul>
            </div>
          </div>
          <hr />
          <p className="text-center mb-0">&copy; 2026 Resume Score Checker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
```

### 4. components/Upload.jsx - Resume Upload
```jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Upload = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [resume, setResume] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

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
        navigate('/result', { state: { score: data.score, name: name } });
      } else {
        setError(data.error || 'Failed to analyze resume');
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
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
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link active" to="/upload">Upload Resume</Link>
              <Link className="nav-link" to="/admin">Admin</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-body p-5">
                <h2 className="card-title mb-1 fw-bold">Upload Your Resume</h2>
                <p className="text-muted mb-4">
                  Upload your resume file or paste your resume content to get started
                </p>

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setError('')}
                    ></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-bold">
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input 
                      type="text" 
                      className="form-control form-control-lg" 
                      id="name"
                      placeholder="Enter your full name"
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-bold">
                      Email Address <span className="text-danger">*</span>
                    </label>
                    <input 
                      type="email" 
                      className="form-control form-control-lg" 
                      id="email"
                      placeholder="Enter your email address"
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="resume" className="form-label fw-bold">
                      Upload Resume File (PDF or DOCX)
                    </label>
                    <input 
                      type="file" 
                      className="form-control form-control-lg" 
                      id="resume"
                      onChange={(e) => setResume(e.target.files[0])} 
                      accept=".pdf,.docx"
                    />
                    {resume && (
                      <small className="text-success d-block mt-2">
                        ✓ {resume.name} selected
                      </small>
                    )}
                  </div>

                  <div className="mb-4">
                    <label htmlFor="text" className="form-label fw-bold">
                      Or Paste Your Resume Content
                    </label>
                    <textarea 
                      className="form-control form-control-lg" 
                      id="text"
                      placeholder="Paste your resume text here..."
                      value={text} 
                      onChange={(e) => setText(e.target.value)} 
                      rows="8"
                    ></textarea>
                    <small className="text-muted d-block mt-2">
                      {text.length} characters
                    </small>
                  </div>

                  <div className="d-grid gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg fw-bold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Analyzing...
                        </>
                      ) : (
                        '📊 Analyze Resume'
                      )}
                    </button>
                  </div>

                  <div className="mt-3 text-center">
                    <Link to="/" className="text-decoration-none">
                      ← Back to Home
                    </Link>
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
```

### 5. components/Result.jsx - Results Display
```jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Result = () => {
  const location = useLocation();
  const score = location.state?.score || 0;
  const name = location.state?.name || 'User';

  const generateTips = () => {
    const allTips = [];
    
    if (score < 50) {
      allTips.push({
        icon: '📝',
        title: 'Add Keywords',
        description: 'Include industry-specific keywords related to your field'
      });
      allTips.push({
        icon: '🎓',
        title: 'Complete Sections',
        description: 'Ensure you have education and experience sections'
      });
    }
    
    if (score < 70) {
      allTips.push({
        icon: '💬',
        title: 'Soft Skills',
        description: 'Add soft skills like communication, teamwork, and leadership'
      });
    }
    
    if (score < 80) {
      allTips.push({
        icon: '✨',
        title: 'Action Verbs',
        description: 'Use strong action verbs to describe your accomplishments'
      });
    }
    
    allTips.push({
      icon: '💻',
      title: 'Technical Skills',
      description: 'Highlight relevant technical skills and tools you have used'
    });
    
    allTips.push({
      icon: '📊',
      title: 'Quantify Results',
      description: 'Add numbers and metrics to your achievements'
    });

    return allTips;
  };

  const tips = generateTips();

  const getScoreColor = () => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'info';
    if (score >= 40) return 'warning';
    return 'danger';
  };

  const getScoreMessage = () => {
    if (score >= 90) return 'Excellent! Your resume is outstanding!';
    if (score >= 80) return 'Great! Your resume is very good!';
    if (score >= 70) return 'Good! Your resume needs some improvements.';
    if (score >= 50) return 'Fair! Several improvements can help.';
    return 'Needs Work! Consider major revisions.';
  };

  return (
    <div className="result-page">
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
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link" to="/upload">Upload Resume</Link>
              <Link className="nav-link" to="/admin">Admin</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow mb-4">
              <div className="card-body p-5 text-center">
                <h2 className="card-title fw-bold mb-2">Resume Analysis Complete!</h2>
                <p className="text-muted mb-4">Hi {name}, here's your resume score:</p>

                <div className="mb-4">
                  <div 
                    style={{
                      width: '200px',
                      height: '200px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                      background: `linear-gradient(135deg, #007bff, #0056b3)`,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                    }}
                  >
                    <div style={{ textAlign: 'center', color: 'white' }}>
                      <div style={{ fontSize: '4rem', fontWeight: 'bold' }}>
                        {score}
                      </div>
                      <div style={{ fontSize: '1.2rem' }}>/ 100</div>
                    </div>
                  </div>
                </div>

                <h3 className={`fw-bold text-${getScoreColor()} mb-3`}>
                  {getScoreMessage()}
                </h3>

                <div className="mb-4">
                  <div className="progress" style={{ height: '25px' }}>
                    <div 
                      className={`progress-bar bg-${getScoreColor()}`}
                      role="progressbar" 
                      style={{ width: `${score}%` }}
                    >
                      {score}%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow mb-4">
              <div className="card-body p-5">
                <h3 className="card-title fw-bold mb-4">💡 Improvement Tips</h3>
                <div className="row g-3">
                  {tips.map((tip, index) => (
                    <div key={index} className="col-md-6">
                      <div className="tip-card p-4 bg-light rounded">
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                          {tip.icon}
                        </div>
                        <h5 className="fw-bold">{tip.title}</h5>
                        <p className="text-muted mb-0">{tip.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="d-grid gap-2 d-md-flex justify-content-center mb-4">
              <Link 
                to="/upload" 
                className="btn btn-primary btn-lg fw-bold"
              >
                🔄 Analyze Another Resume
              </Link>
              <Link 
                to="/" 
                className="btn btn-outline-secondary btn-lg fw-bold"
              >
                ← Back to Home
              </Link>
            </div>

            <div className="card shadow">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-3">📊 How Your Score Was Calculated</h5>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <strong>Keywords:</strong> Industry-specific terms related to your field
                  </li>
                  <li className="mb-2">
                    <strong>Sections:</strong> Presence of education, experience, skills sections
                  </li>
                  <li className="mb-2">
                    <strong>Skills:</strong> Communication, teamwork, and leadership qualities
                  </li>
                  <li className="mb-2">
                    <strong>Contact:</strong> Valid email address and contact information
                  </li>
                  <li>
                    <strong>Format:</strong> Proper structure and organization
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
```

### 6. components/Admin.jsx - Admin Panel
```jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Admin = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/resumes');
      const data = await response.json();
      setResumes(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch resumes: ' + err.message);
      setResumes([]);
    } finally {
      setLoading(false);
    }
  };

  const getScoreBadge = (score) => {
    if (score >= 80) return 'badge bg-success';
    if (score >= 60) return 'badge bg-info';
    if (score >= 40) return 'badge bg-warning';
    return 'badge bg-danger';
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#28a745';
    if (score >= 60) return '#17a2b8';
    if (score >= 40) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="admin-page">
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
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link" to="/upload">Upload Resume</Link>
              <Link className="nav-link active" to="/admin">Admin</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-lg-10 mx-auto">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="fw-bold mb-1">📊 Admin Panel</h2>
                <p className="text-muted">View and manage all uploaded resumes</p>
              </div>
              <Link to="/upload" className="btn btn-primary">
                + New Analysis
              </Link>
            </div>

            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                {error}
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setError('')}
                ></button>
              </div>
            )}

            {loading ? (
              <div className="card shadow p-5 text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted">Loading resumes...</p>
              </div>
            ) : resumes.length === 0 ? (
              <div className="card shadow p-5 text-center">
                <h5 className="fw-bold mb-2">No Resumes Yet</h5>
                <p className="text-muted mb-4">There are no resumes uploaded yet.</p>
                <Link to="/upload" className="btn btn-primary">
                  Upload First Resume
                </Link>
              </div>
            ) : (
              <div className="card shadow">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Score</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {resumes.map((resume, index) => (
                        <tr key={index}>
                          <td>
                            <strong>{resume.name || 'N/A'}</strong>
                          </td>
                          <td>
                            <a href={`mailto:${resume.email}`}>
                              {resume.email || 'N/A'}
                            </a>
                          </td>
                          <td>
                            <div style={{
                              fontSize: '1.2rem',
                              fontWeight: 'bold',
                              color: getScoreColor(resume.score || 0)
                            }}>
                              {resume.score || 0}/100
                            </div>
                          </td>
                          <td>
                            {resume.uploadedAt 
                              ? new Date(resume.uploadedAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })
                              : 'N/A'
                            }
                          </td>
                          <td>
                            <span className={getScoreBadge(resume.score || 0)}>
                              {resume.score >= 80 ? 'Excellent' :
                               resume.score >= 60 ? 'Good' :
                               resume.score >= 40 ? 'Fair' :
                               'Needs Work'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {resumes.length > 0 && (
              <div className="row mt-4">
                <div className="col-md-4 mb-3">
                  <div className="card text-center shadow-sm">
                    <div className="card-body">
                      <h6 className="text-muted mb-2">Total Resumes</h6>
                      <h3 className="fw-bold text-primary">{resumes.length}</h3>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="card text-center shadow-sm">
                    <div className="card-body">
                      <h6 className="text-muted mb-2">Average Score</h6>
                      <h3 className="fw-bold text-success">
                        {Math.round(
                          resumes.reduce((acc, r) => acc + (r.score || 0), 0) / resumes.length
                        )}
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="card text-center shadow-sm">
                    <div className="card-body">
                      <h6 className="text-muted mb-2">High Score</h6>
                      <h3 className="fw-bold text-info">
                        {Math.max(...resumes.map(r => r.score || 0))}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 text-center">
              <Link to="/" className="btn btn-outline-secondary">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
```

---

## 🎨 App.css - Global Styling (Excerpt)

The `App.css` file includes:
- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive design with media queries
- Bootstrap integration
- Custom component styles
- Hover effects and interactions

---

## ✅ Key Features

1. **Pure React** - 100% React-based, no HTML files
2. **JSX Format** - All files use `.jsx` extension
3. **React Router** - Client-side routing
4. **Bootstrap 5** - Responsive UI framework
5. **Form Validation** - Input validation and error handling
6. **Loading States** - Spinners and loading indicators
7. **State Management** - React hooks (useState, useEffect)
8. **Error Handling** - User-friendly error messages
9. **Responsive Design** - Mobile-first approach
10. **Modern UI** - Gradients, shadows, animations

---

## 🚀 Now Running!

**Open your browser to:**
- **http://localhost:3000** - React Frontend
- **http://localhost:6000** - Express Backend

All files are properly formatted with `.jsx` extensions and ready for production!
