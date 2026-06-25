import React from 'react';

const ViewJobDetails = ({ job, onBack, onToggleSave, isSaved }) => {
  if (!job) return <div className="error">Job not found.</div>;

  return (
    <div className="details-container">
      <button className="back-btn" onClick={onBack}>← Back to Listings</button>
      
      <div className="details-card">
        <div className="details-header">
          <div>
            <h2>{job.role}</h2>
            <h3>{job.company}</h3>
            <p className="meta">{job.location} • {job.type}</p>
          </div>
          <button 
            className={`save-btn ${isSaved ? 'saved' : ''}`}
            onClick={() => onToggleSave(job)}
          >
            {isSaved ? '❤️ Bookmarked' : '🤍 Bookmark'}
          </button>
        </div>

        <hr />

        <div className="details-body">
          <h4>Job Description</h4>
          <p>{job.description}</p>

          <h4>Requirements</h4>
          <ul>
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>

          <h4>Salary & Package</h4>
          <p className="salary">{job.salary}</p>

          <button className="apply-btn" onClick={() => alert('Applied Successfully!')}>
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewJobDetails;