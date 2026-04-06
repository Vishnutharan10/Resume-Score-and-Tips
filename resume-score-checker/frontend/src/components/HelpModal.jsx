import React from 'react';

const HelpModal = ({ show, onClose }) => {
  return (
    <div className={`modal fade ${show ? 'show' : ''}`} style={{ display: show ? 'block' : 'none' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Need Help?</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p>Welcome to Resume Score Checker! Here are some tips to get started:</p>
            <ul>
              <li>🔹 Upload your resume as a PDF or DOCX file, or paste the text directly.</li>
              <li>🔹 Use social login (Google/Microsoft/LinkedIn) to auto-fill your name and email.</li>
              <li>🔹 After analysis, review the detailed score breakdown for improvement areas.</li>
              <li>🔹 Click "Download Results" to save a full report or "Share Results" to send to others.</li>
              <li>🔹 Check the <strong>Overall Score</strong> and focus on the <strong>Area to Improve</strong>.</li>
            </ul>
            <p>If you have questions, feel free to contact us at <a href="mailto:support@resumescore.com">support@resumescore.com</a>.</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop fade show"></div>}
    </div>
  );
};

export default HelpModal;
