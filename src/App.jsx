import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ViewJobDetails from './components/View Job Details';

// Dummy Data for Job Listings
const INITIAL_JOBS = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "TechCorp Solutions",
    location: "Chennai",
    type: "Full-Time",
    salary: "₹6,00,000 - ₹8,00,000 PA",
    description: "We are looking for a passionate Frontend Developer with strong knowledge of HTML, CSS, JavaScript, and React to build awesome user interfaces.",
    requirements: ["Proficiency in React.js & JavaScript", "Experience with Responsive Design", "Good communication skills"]
  },
  {
    id: 2,
    role: "Software Engineer",
    company: "Innovate Labs",
    location: "Bangalore",
    type: "Full-Time",
    salary: "₹8,00,000 - ₹12,00,000 PA",
    description: "Join our core team to develop scalable backend services and clear APIs using modern frameworks.",
    requirements: ["Strong Problem Solving (Data Structures)", "Knowledge of Java or Python", "Understanding of Databases"]
  },
  {
    id: 3,
    role: "Data Analyst",
    company: "DataMetrics",
    location: "Remote",
    type: "Internship",
    salary: "₹25,000 / Month",
    description: "Exciting internship opportunity for students love numbers and data interpretation using SQL and Excel.",
    requirements: ["Basic SQL queries knowledge", "Advanced Excel skills", "Analytical mindset"]
  },
  {
    id: 4,
    role: "UI/UX Designer",
    company: "Creative Studio",
    location: "Chennai",
    type: "Full-Time",
    salary: "₹5,00,000 - ₹7,00,000 PA",
    description: "Looking for an artistically sound mind to create wireframes, prototypes, and eye-catching digital layouts.",
    requirements: ["Figma or Adobe XD expertise", "Portfolio demonstrating design skills", "User-centric approach"]
  }
];

function App() {
  // Sariyaana React Hook Syntax
  const [jobs] = useState(INITIAL_JOBS);
  const [savedJobs, setSavedJobs] = useState([]);
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');

  // Bookmark toggling handler
  const handleToggleSave = (job) => {
    if (savedJobs.some(item => item.id === job.id)) {
      setSavedJobs(savedJobs.filter(item => item.id !== job.id));
    } else {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const handleViewDetails = (job) => {
    setSelectedJob(job);
    setCurrentView('details');
  };

  // Filter Logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.role.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="app-container">
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        savedCount={savedJobs.length} 
      />

      <main className="main-content">
        {currentView === 'home' && (
          <div>
            {/* Search & Filter Bar */}
            <div className="filter-section">
              <input 
                type="text" 
                placeholder="Search by role or company..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select 
                value={selectedLocation} 
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Locations</option>
                <option value="Chennai">Chennai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            {/* Job Listings Grid */}
            <h2 className="section-title">Available Openings</h2>
            <div className="jobs-grid">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => {
                  const isSaved = savedJobs.some(item => item.id === job.id);
                  return (
                    <div key={job.id} className="job-card">
                      <h3>{job.role}</h3>
                      <p className="company-name">{job.company}</p>
                      <p className="job-meta">📍 {job.location} | 💼 {job.type}</p>
                      <div className="card-actions">
                        <button className="view-btn" onClick={() => handleViewDetails(job)}>
                          View Details
                        </button>
                        <button 
                          className={`bookmark-btn ${isSaved ? 'active' : ''}`} 
                          onClick={() => handleToggleSave(job)}
                        >
                          {isSaved ? '❤️' : '🤍'}
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="no-data">No jobs found matching your criteria.</p>
              )}
            </div>
          </div>
        )}

        {currentView === 'saved' && (
          <div>
            <h2 className="section-title">Your Bookmarked Jobs</h2>
            <div className="jobs-grid">
              {savedJobs.length > 0 ? (
                savedJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <h3>{job.role}</h3>
                    <p className="company-name">{job.company}</p>
                    <p className="job-meta">📍 {job.location} | 💼 {job.type}</p>
                    <div className="card-actions">
                      <button className="view-btn" onClick={() => handleViewDetails(job)}>
                        View Details
                      </button>
                      <button className="bookmark-btn active" onClick={() => handleToggleSave(job)}>
                        ❤️
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No saved jobs yet.</p>
              )}
            </div>
          </div>
        )}

        {currentView === 'details' && (
          <ViewJobDetails 
            job={selectedJob} 
            onBack={() => setCurrentView('home')} 
            onToggleSave={handleToggleSave}
            isSaved={savedJobs.some(item => item.id === selectedJob?.id)}
          />
        )}
      </main>
    </div>
  );
}

export default App;