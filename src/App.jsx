import React, { useState } from 'react';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';
import Modal from './components/Modal';
import { jobsData } from './data/jobsData';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [appliedJob, setAppliedJob] = useState(null);

  // Filter jobs based on search query
  const filteredJobs = jobsData.filter(job => {
    const query = searchQuery.toLowerCase();
    return (
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query) ||
      job.type.toLowerCase().includes(query)
    );
  });

  const handleViewDetails = (job) => {
    setSelectedJob(job);
  };

  const handleCloseDetails = () => {
    setSelectedJob(null);
  };

  const handleApply = (job) => {
    setAppliedJob(job);
    setSelectedJob(null);
    setShowSuccessModal(true);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    setAppliedJob(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Available Jobs</h1>
          <p className="app-subtitle">Find your dream job today</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="search-section">
            <input
              type="text"
              className="search-input"
              placeholder="Search by job title, company, location, or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="results-count">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
          </div>

          <JobList
            jobs={filteredJobs}
            onViewDetails={handleViewDetails}
            onApply={handleApply}
          />
        </div>
      </main>

      {selectedJob && (
        <JobDetails
          job={selectedJob}
          onClose={handleCloseDetails}
          onApply={handleApply}
        />
      )}

      {showSuccessModal && (
        <Modal
          message={`Application submitted successfully for ${appliedJob?.title} at ${appliedJob?.company}!`}
          onClose={handleCloseSuccessModal}
        />
      )}
    </div>
  );
}

export default App;
