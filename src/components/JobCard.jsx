import React from 'react';
import './JobCard.css';

const JobCard = ({ job, onViewDetails, onApply }) => {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-title">{job.title}</h3>
        <span className="job-type">{job.type}</span>
      </div>
      
      <div className="job-info">
        <p className="company-name">{job.company}</p>
        <p className="job-location">{job.location}</p>
      </div>
      
      <div className="job-card-actions">
        <button 
          className="btn btn-secondary" 
          onClick={() => onViewDetails(job)}
        >
          View Details
        </button>
        <button 
          className="btn btn-primary" 
          onClick={() => onApply(job)}
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobCard;
