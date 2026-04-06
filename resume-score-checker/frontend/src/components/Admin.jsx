import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HelpModal from './HelpModal.jsx';

const Admin = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showHelp, setShowHelp] = useState(false);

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
              <button className="btn btn-link nav-link" onClick={() => setShowHelp(true)} style={{ fontSize: '1rem' }}>
                ❓ Help
              </button>
            </div>
          </div>
        </div>
      </nav>
      <HelpModal show={showHelp} onClose={() => setShowHelp(false)} />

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

            {/* Statistics */}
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