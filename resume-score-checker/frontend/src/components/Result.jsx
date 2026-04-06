import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import HelpModal from './HelpModal.jsx';

const Result = () => {
  const location = useLocation();
  const score = location.state?.score || 0;
  const name = location.state?.name || 'User';
  const breakdown = location.state?.breakdown || {};
  const wordCount = location.state?.wordCount || 0;
  const resumeId = location.state?.id || '';
  const [showHelp, setShowHelp] = useState(false);

  // Generate tips based on score
  const generateTips = () => {
    const allTips = [];
    
    if ((breakdown.sections || 0) < 15) {
      allTips.push({
        icon: '📋',
        title: 'Complete Sections',
        description: 'Add missing sections like Summary, Objective, or additional details'
      });
    }
    
    if ((breakdown.keywords || 0) < 15) {
      allTips.push({
        icon: '🔑',
        title: 'Add Keywords',
        description: 'Include industry-specific keywords and tech stack relevant to your field'
      });
    }
    
    if ((breakdown.skills || 0) < 12) {
      allTips.push({
        icon: '💬',
        title: 'Highlight Soft Skills',
        description: 'Add communication, teamwork, leadership, and problem-solving skills'
      });
    }
    
    if ((breakdown.contact || 0) < 8) {
      allTips.push({
        icon: '📞',
        title: 'Improve Contact Info',
        description: 'Ensure email, phone, and LinkedIn profile are clearly listed'
      });
    }
    
    if (wordCount < 250 || wordCount > 800) {
      allTips.push({
        icon: '📝',
        title: 'Adjust Length',
        description: 'Ideal resume length is 250-600 words. Yours: ' + wordCount + ' words'
      });
    }
    
    allTips.push({
      icon: '✨',
      title: 'Use Action Verbs',
      description: 'Start bullet points with strong verbs like "Led", "Managed", "Developed"'
    });
    
    allTips.push({
      icon: '📊',
      title: 'Quantify Results',
      description: 'Add numbers and metrics to your achievements and accomplishments'
    });

    return allTips;
  };

  const tips = generateTips();

  const getStrongestArea = () => {
    const areas = {
      'Resume Sections': breakdown.sections || 0,
      'Technical Keywords': breakdown.keywords || 0,
      'Soft Skills': breakdown.skills || 0,
      'Contact Information': breakdown.contact || 0,
      'Formatting': breakdown.formatting || 0,
      'Length': breakdown.length || 0
    };

    let max = 0;
    let strongest = 'None';
    
    for (const [area, score] of Object.entries(areas)) {
      if (score > max) {
        max = score;
        strongest = area;
      }
    }

    return { area: strongest, score: max };
  };

  const getAreaToImprove = () => {
    const areas = {
      'Resume Sections': breakdown.sections || 0,
      'Technical Keywords': breakdown.keywords || 0,
      'Soft Skills': breakdown.skills || 0,
      'Contact Information': breakdown.contact || 0,
      'Formatting': breakdown.formatting || 0,
      'Length': breakdown.length || 0
    };

    let min = 999;
    let weakest = 'None';
    
    for (const [area, score] of Object.entries(areas)) {
      if (score < min) {
        min = score;
        weakest = area;
      }
    }

    return { area: weakest, score: min };
  };

  const getWordCountStatus = () => {
    if (wordCount < 150) return { status: 'Too Short', color: 'danger', icon: '📉' };
    if (wordCount < 250) return { status: 'Below Ideal', color: 'warning', icon: '⚠️' };
    if (wordCount <= 600) return { status: 'Perfect Length', color: 'success', icon: '✅' };
    if (wordCount <= 800) return { status: 'Slightly Long', color: 'info', icon: 'ℹ️' };
    return { status: 'Too Long', color: 'danger', icon: '📈' };
  };

  const strongest = getStrongestArea();
  const weakest = getAreaToImprove();
  const wordCountStatus = getWordCountStatus();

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

  const getScoreDetails = () => {
    const details = {
      sections: {
        label: 'Resume Sections',
        maxPoints: 25,
        score: breakdown.sections || 0,
        description: 'Evaluates the presence of key resume sections',
        details: [
          '✓ Contact Information - Essential for employers to reach you',
          '✓ Professional Summary/Objective - Brief overview of your qualifications',
          '✓ Work Experience - Your job history and achievements',
          '✓ Education - Academic background and certifications',
          '✓ Skills - Technical and soft skills relevant to the role'
        ],
        recommendation: (breakdown.sections || 0) < 15 ? 
          'Add missing sections to make your resume more complete and professional.' :
          'Good! Your resume has most essential sections covered.',
        tips: [
          'Ensure all major sections are clearly labeled with headers',
          'Use consistent formatting throughout',
          'Order sections by relevance to the job'
        ]
      },
      keywords: {
        label: 'Technical Keywords',
        maxPoints: 25,
        score: breakdown.keywords || 0,
        description: 'Detects industry-specific keywords and technical skills',
        details: [
          '🔍 Tech Stack - Programming languages, frameworks, libraries',
          '🔍 Tools & Platforms - Software, cloud services, databases',
          '🔍 Methodologies - Agile, DevOps, Machine Learning, etc.',
          '🔍 Industry Terms - Domain-specific terminology'
        ],
        recommendation: (breakdown.keywords || 0) < 15 ?
          'Include more relevant technical keywords that match the job description.' :
          'Excellent! Your resume contains strong technical keywords.',
        tips: [
          'Use keywords from the job description you\'re applying to',
          'Be specific about technologies you\'ve worked with',
          'Include both languages and frameworks you know',
          'Mention tools and platforms you\'re proficient in'
        ]
      },
      skills: {
        label: 'Soft Skills',
        maxPoints: 20,
        score: breakdown.skills || 0,
        description: 'Measures presence of soft skills and interpersonal abilities',
        details: [
          '💡 Communication - Written, verbal, presentation skills',
          '💡 Teamwork - Collaboration, cooperation, partnership',
          '💡 Leadership - Project management, team direction',
          '💡 Problem-Solving - Analytical thinking, critical analysis',
          '💡 Other - Time management, adaptability, creativity'
        ],
        recommendation: (breakdown.skills || 0) < 12 ?
          'Highlight your soft skills to show employers your full capabilities.' :
          'Great! You\'ve included important soft skills.',
        tips: [
          'Include soft skills that are relevant to the position',
          'Provide examples of how you\'ve demonstrated these skills',
          'Use context-based descriptions, not just isolated words',
          'Show balance between technical and interpersonal skills'
        ]
      },
      contact: {
        label: 'Contact Information',
        maxPoints: 10,
        score: breakdown.contact || 0,
        description: 'Verifies presence of valid contact methods',
        details: [
          '📧 Email Address - Professional email is essential',
          '📞 Phone Number - Easy way for recruiters to reach you',
          '🔗 LinkedIn Profile - Professional networking presence',
          '🌐 Portfolio/Website - Showcase your work and projects'
        ],
        recommendation: (breakdown.contact || 0) < 8 ?
          'Ensure all contact information is clearly visible and up-to-date.' :
          'Perfect! Your contact information is complete.',
        tips: [
          'Use a professional email address',
          'Include country code in phone number if international',
          'Add your complete LinkedIn URL',
          'Link to your portfolio or GitHub if applicable'
        ]
      },
      formatting: {
        label: 'Formatting & Structure',
        maxPoints: 10,
        score: breakdown.formatting || 0,
        description: 'Evaluates resume organization and readability',
        details: [
          '📋 Line Breaks - Adequate spacing and readability',
          '📋 Consistency - Uniform formatting throughout',
          '📋 Clarity - Clear organization and visual hierarchy',
          '📋 Professional Layout - Easy to scan and understand'
        ],
        recommendation: (breakdown.formatting || 0) < 7 ?
          'Improve the structure to make your resume easier to read and scan.' :
          'Good! Your resume is well-formatted and organized.',
        tips: [
          'Use bullet points for easy scanning',
          'Maintain consistent font and size throughout',
          'Use white space effectively',
          'Ensure 1-inch margins and 10-12pt font'
        ]
      },
      length: {
        label: 'Optimal Length',
        maxPoints: 10,
        score: breakdown.length || 0,
        description: 'Checks if resume length is within ideal range',
        details: [
          '📄 Ideal Length - 250-600 words (typically 1 page)',
          '📄 Content Quality - Concise yet comprehensive',
          '📄 Current Length - ' + wordCount + ' words',
          '📄 Suggestion - ' + (wordCount < 250 ? 'Add more detail' : wordCount > 800 ? 'Reduce excessive content' : 'Perfect length')
        ],
        recommendation: wordCount < 150 ?
          'Your resume is too short. Add more relevant experience and achievements.' :
          wordCount > 800 ?
          'Your resume is too long. Consider removing less relevant information.' :
          'Your resume length is optimal for ATS and recruiter review.',
        tips: [
          'Aim for 250-600 words for optimal ATS compatibility',
          'Remove outdated or irrelevant information',
          'Focus on achievements and impact, not just duties',
          'Keep formatting concise without sacrificing readability'
        ]
      }
    };

    return details;
  };

  const scoreDetails = getScoreDetails();

  const downloadResults = () => {
    const details = getScoreDetails();
    
    let resultsText = `═══════════════════════════════════════════════════════════
              RESUME ANALYSIS REPORT
═══════════════════════════════════════════════════════════

Name: ${name}
Score: ${score}/100
Date: ${new Date().toLocaleString()}

═══════════════════════════════════════════════════════════
SCORE SUMMARY
═══════════════════════════════════════════════════════════

Overall Performance: ${getScoreMessage()}
Word Count: ${wordCount} words (Ideal: 250-600)
Status: ${score >= 90 ? 'Excellent' : score >= 80 ? 'Very Good' : score >= 70 ? 'Good' : score >= 50 ? 'Fair' : 'Needs Improvement'}

═══════════════════════════════════════════════════════════
DETAILED SCORE BREAKDOWN
═══════════════════════════════════════════════════════════

`;

    Object.entries(details).forEach(([key, detail]) => {
      const percentage = (detail.score / detail.maxPoints) * 100;
      resultsText += `
${detail.label.toUpperCase()}
Score: ${detail.score.toFixed(1)}/${detail.maxPoints} points (${percentage.toFixed(0)}%)
${'-'.repeat(60)}

Description: ${detail.description}

Components:
${detail.details.map(d => '  • ' + d).join('\n')}

Recommendation:
${detail.recommendation}

Improvement Tips:
${detail.tips.map((tip, i) => `  ${i + 1}. ${tip}`).join('\n')}

`;
    });

    resultsText += `
═══════════════════════════════════════════════════════════
STRONGEST & WEAKEST AREAS
═══════════════════════════════════════════════════════════

Strongest Area: ${strongest.area} (${strongest.score.toFixed(1)}/25+ points)
📈 Leverage this strength in your resume

Area to Improve: ${weakest.area} (${weakest.score.toFixed(1)} points)
💡 Focus on this area to increase your overall score

═══════════════════════════════════════════════════════════
WORD COUNT ANALYSIS
═══════════════════════════════════════════════════════════

Current Word Count: ${wordCount} words
Status: ${wordCountStatus.status}
Ideal Range: 250-600 words
Recommendation: ${
  wordCount < 150 ? 'Your resume is too short. Add more details about your experience and skills.' :
  wordCount < 250 ? 'Consider adding more content to reach the ideal 250-600 word range.' :
  wordCount <= 600 ? 'Excellent! Your resume length is perfect for ATS compatibility and recruiter review.' :
  wordCount <= 800 ? 'Your resume is slightly longer than ideal. Consider trimming non-essential information.' :
  'Your resume is too long. Trim it down to the 250-600 word range for better readability.'
}

═══════════════════════════════════════════════════════════
NEXT STEPS
═══════════════════════════════════════════════════════════

1. Address the areas marked for improvement above
2. Incorporate recommended keywords and phrases
3. Ensure all sections are complete and well-formatted
4. Review and adjust based on specific job postings
5. Re-analyze your resume for progress tracking

═══════════════════════════════════════════════════════════
Generated by Resume Score Checker
═══════════════════════════════════════════════════════════
`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resultsText));
    element.setAttribute('download', `resume-analysis-${name.replace(/\s+/g, '-')}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const shareResults = () => {
    const text = `I just analyzed my resume and scored ${score}/100 on Resume Score Checker! 🚀`;
    if (navigator.share) {
      navigator.share({
        title: 'Resume Score Checker',
        text: text,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard: ' + text);
    }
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
              <button className="btn btn-link nav-link" onClick={() => setShowHelp(true)} style={{ fontSize: '1rem' }}>
                ❓ Help
              </button>
            </div>
          </div>
        </div>
      </nav>
      <HelpModal show={showHelp} onClose={() => setShowHelp(false)} />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Score Card */}
            <div className="card shadow mb-4">
              <div className="card-body p-5 text-center">
                <h2 className="card-title fw-bold mb-1" style={{ color: 'var(--text-default)' }}>Resume Analysis Complete! ✅</h2>
                <p className="text-muted mb-4">Hi <strong>{name}</strong>, here's your detailed resume score:</p>

                {/* Score Circle */}
                <div className="mb-4">
                  <div 
                    style={{
                      width: '220px',
                      height: '220px',
                      borderRadius: '50%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                      background: `linear-gradient(135deg, #4F46E5, #7C3AED)`,
                      boxShadow: '0 20px 40px rgba(79, 70, 229, 0.3)',
                      position: 'relative'
                    }}
                  >
                    <div style={{ 
                      position: 'absolute', 
                      top: 0, 
                      left: 0, 
                      right: 0, 
                      bottom: 0, 
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), transparent)',
                      pointerEvents: 'none'
                    }}></div>
                    <div style={{ textAlign: 'center', color: 'white', position: 'relative', zIndex: 1 }}>
                      <div style={{ fontSize: '4.5rem', fontWeight: 900, lineHeight: 1 }}>
                        {score}
                      </div>
                      <div style={{ fontSize: '1.3rem', fontWeight: 600, opacity: 0.9 }}>/ 100</div>
                    </div>
                  </div>
                </div>

                {/* Score Message */}
                <h3 className={`fw-bold text-${getScoreColor()} mb-3`}>
                  {getScoreMessage()}
                </h3>

                {/* Progress Bar */}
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

                {/* Score Breakdown */}
                <div className="row g-3 mt-2">
                  <div className="col-md-4">
                    <div className="bg-light p-3 rounded">
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>Sections</div>
                      <div className="fw-bold" style={{ fontSize: '1.3rem' }}>{(breakdown.sections || 0).toFixed(1)}/25</div>
                      <div className="progress mt-2" style={{ height: '6px' }}>
                        <div className="progress-bar" style={{ width: `${(breakdown.sections || 0) / 25 * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="bg-light p-3 rounded">
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>Keywords</div>
                      <div className="fw-bold" style={{ fontSize: '1.3rem' }}>{(breakdown.keywords || 0).toFixed(1)}/25</div>
                      <div className="progress mt-2" style={{ height: '6px' }}>
                        <div className="progress-bar bg-info" style={{ width: `${(breakdown.keywords || 0) / 25 * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="bg-light p-3 rounded">
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>Skills</div>
                      <div className="fw-bold" style={{ fontSize: '1.3rem' }}>{(breakdown.skills || 0).toFixed(1)}/20</div>
                      <div className="progress mt-2" style={{ height: '6px' }}>
                        <div className="progress-bar bg-success" style={{ width: `${(breakdown.skills || 0) / 20 * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips Section */}
            <div className="card shadow mb-4 mt-4">
              <div className="card-body p-5">
                <h3 className="card-title fw-bold mb-4">
                  <span style={{ fontSize: '1.8rem' }}>💡</span> Personalized Improvement Tips
                </h3>
                <div className="row g-3">
                  {tips.slice(0, 3).map((tip, index) => (
                    <div key={index} className="col-md-6 col-lg-4">
                      <div className="tip-card p-4 rounded h-100">
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                          {tip.icon}
                        </div>
                        <h5 className="fw-bold text-primary">{tip.title}</h5>
                        <p className="text-muted mb-0">{tip.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="row g-3 mt-2">
                  {tips.slice(3).map((tip, index) => (
                    <div key={index + 3} className="col-md-6 col-lg-4">
                      <div className="tip-card p-4 rounded h-100">
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                          {tip.icon}
                        </div>
                        <h5 className="fw-bold text-primary">{tip.title}</h5>
                        <p className="text-muted mb-0">{tip.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="d-grid gap-2 d-md-flex justify-content-center mb-4 flex-wrap">
              <Link 
                to="/upload" 
                className="btn btn-primary btn-lg fw-bold"
              >
                🔄 Analyze Another Resume
              </Link>
              <button 
                onClick={downloadResults}
                className="btn btn-success btn-lg fw-bold"
              >
                ⬇️ Download Results
              </button>
              <button 
                onClick={shareResults}
                className="btn btn-info btn-lg fw-bold"
              >
                📤 Share Results
              </button>
              <Link 
                to="/" 
                className="btn btn-outline-secondary btn-lg fw-bold"
              >
                ← Back to Home
              </Link>
            </div>

            {/* Detailed Score Breakdown */}
            <div className="card shadow mt-4">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4">
                  <span style={{ fontSize: '1.5rem' }}>🔍</span> Detailed Score Breakdown & Analysis
                </h5>
                
                <div className="accordion mb-4" id="scoreAccordion">
                  {Object.entries(scoreDetails).map((entry, index) => {
                    const [key, detail] = entry;
                    const percentage = (detail.score / detail.maxPoints) * 100;
                    const statusColor = detail.score >= detail.maxPoints * 0.8 ? 'success' : 
                                       detail.score >= detail.maxPoints * 0.6 ? 'info' :
                                       detail.score >= detail.maxPoints * 0.4 ? 'warning' : 'danger';

                    return (
                      <div className="accordion-item" key={index}>
                        <h2 className="accordion-header">
                          <button 
                            className="accordion-button collapsed" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target={`#collapse${index}`}
                            style={{ 
                              backgroundColor: index === 0 ? 'rgba(79, 70, 229, 0.08)' : 'white',
                              borderRadius: '10px',
                              marginBottom: '0.5rem'
                            }}
                          >
                            <div className="d-flex justify-content-between align-items-center w-100" style={{ gap: '1rem' }}>
                              <div>
                                <strong style={{ color: 'var(--text-default)' }}>{detail.label}</strong>
                                <span className={`badge bg-${statusColor} ms-2`}>{detail.score.toFixed(1)}/{detail.maxPoints}</span>
                              </div>
                              <div className="progress" style={{ width: '150px', height: '8px' }}>
                                <div 
                                  className={`progress-bar bg-${statusColor}`}
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                          </button>
                        </h2>
                        <div 
                          id={`collapse${index}`} 
                          className="accordion-collapse collapse" 
                          data-bs-parent="#scoreAccordion"
                        >
                          <div className="accordion-body p-4 bg-light">
                            <p className="text-muted mb-3"><em>{detail.description}</em></p>
                            
                            <div className="mb-4">
                              <h6 className="fw-bold mb-2">What's Included:</h6>
                              <ul className="list-unstyled">
                                {detail.details.map((d, i) => (
                                  <li key={i} className="mb-2" style={{ fontSize: '0.95rem' }}>
                                    {d}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className={`alert alert-${statusColor === 'danger' ? 'warning' : statusColor === 'warning' ? 'info' : 'success'} mb-4`}>
                              <strong>💡 Recommendation:</strong> {detail.recommendation}
                            </div>

                            <div>
                              <h6 className="fw-bold mb-2">📌 Tips for Improvement:</h6>
                              <ol className="ps-3" style={{ fontSize: '0.95rem' }}>
                                {detail.tips.map((tip, i) => (
                                  <li key={i} className="mb-2">{tip}</li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Overall Score Summary */}
                <div className="alert alert-primary mt-4">
                  <h6 className="fw-bold mb-3">📊 Overall Performance Summary</h6>
                  
                  <div className="row g-3">
                    {/* Total Score */}
                    <div className="col-md-6 col-lg-3">
                      <div style={{
                        background: 'rgba(79, 70, 229, 0.1)',
                        padding: '1rem',
                        borderRadius: '10px',
                        borderLeft: '4px solid #4F46E5'
                      }}>
                        <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>TOTAL SCORE</small>
                        <h6 className="mb-0 fw-bold" style={{ color: '#4F46E5', fontSize: '1.5rem' }}>{score}/100</h6>
                      </div>
                    </div>

                    {/* Word Count */}
                    <div className="col-md-6 col-lg-3">
                      <div style={{
                        background: `rgba(${wordCountStatus.color === 'success' ? '16, 185, 129' : 
                                        wordCountStatus.color === 'danger' ? '239, 68, 68' : 
                                        wordCountStatus.color === 'warning' ? '245, 158, 11' : '6, 182, 212'}, 0.1)`,
                        padding: '1rem',
                        borderRadius: '10px',
                        borderLeft: `4px solid ${wordCountStatus.color === 'success' ? '#10B981' : 
                                               wordCountStatus.color === 'danger' ? '#EF4444' : 
                                               wordCountStatus.color === 'warning' ? '#F59E0B' : '#06B6D4'}`
                      }}>
                        <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>WORD COUNT</small>
                        <h6 className="mb-1 fw-bold" style={{ 
                          color: wordCountStatus.color === 'success' ? '#10B981' : 
                                wordCountStatus.color === 'danger' ? '#EF4444' : 
                                wordCountStatus.color === 'warning' ? '#F59E0B' : '#06B6D4',
                          fontSize: '1.5rem' 
                        }}>{wordCount}</h6>
                        <small style={{ fontSize: '0.75rem' }} className="text-muted">
                          {wordCountStatus.icon} {wordCountStatus.status} (Ideal: 250-600)
                        </small>
                      </div>
                    </div>

                    {/* Strongest Area */}
                    <div className="col-md-6 col-lg-3">
                      <div style={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        padding: '1rem',
                        borderRadius: '10px',
                        borderLeft: '4px solid #10B981'
                      }}>
                        <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>STRONGEST AREA</small>
                        <h6 className="mb-1 fw-bold" style={{ color: '#10B981' }}>{strongest.area}</h6>
                        <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>
                          Score: {strongest.score.toFixed(1)}/25+ points
                        </small>
                      </div>
                    </div>

                    {/* Area to Improve */}
                    <div className="col-md-6 col-lg-3">
                      <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        padding: '1rem',
                        borderRadius: '10px',
                        borderLeft: '4px solid #EF4444'
                      }}>
                        <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>AREA TO IMPROVE</small>
                        <h6 className="mb-1 fw-bold" style={{ color: '#EF4444' }}>{weakest.area}</h6>
                        <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>
                          Score: {weakest.score.toFixed(1)} points
                        </small>
                      </div>
                    </div>
                  </div>

                  {/* Word Count Recommendation */}
                  <div className="mt-3 pt-3" style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                    <small className="text-muted">
                      <strong>💡 Tip:</strong> {
                        wordCount < 150 ? 'Your resume is too short. Add more details about your experience and skills.' :
                        wordCount < 250 ? 'Consider adding more content to reach the ideal 250-600 word range.' :
                        wordCount <= 600 ? 'Excellent! Your resume length is perfect for ATS compatibility and recruiter review.' :
                        wordCount <= 800 ? 'Your resume is slightly longer than ideal. Consider trimming non-essential information.' :
                        'Your resume is too long. Trim it down to the 250-600 word range for better readability.'
                      }
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;