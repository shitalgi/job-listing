import React from 'react';
import JobCard from './JobCard';
import './JobList.css';

const JobList = ({ jobs, onViewDetails, onApply }) => {
  return (
    <div className="job-list">
      {jobs.length > 0 ? (
        jobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            onViewDetails={onViewDetails}
            onApply={onApply}
          />
        ))
      ) : (
        <div className="no-jobs">
          <p>No jobs found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default JobList;
