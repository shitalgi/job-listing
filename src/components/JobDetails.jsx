import React from 'react';
import './JobDetails.css';

const JobDetails = ({ job, onClose, onApply }) => {
  if (!job) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="job-details-header">
          <h2 className="job-details-title">{job.title}</h2>
          <span className="job-type-badge">{job.type}</span>
        </div>
        
        <div className="job-details-meta">
          <p className="detail-company">{job.company}</p>
          <p className="detail-location">{job.location}</p>
        </div>
        
        <div className="job-details-section">
          <h3>Job Description</h3>
          <p className="job-description">{job.description}</p>
        </div>
        
        <div className="job-details-section">
          <h3>Required Skills</h3>
          <div className="skills-list">
            {job.skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <div className="job-details-actions">
          <button className="btn btn-primary btn-large" onClick={() => onApply(job)}>
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
