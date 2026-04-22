import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import './Home.css';

const Home = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content container">

          <h1 className="hero-title">
            Find Jobs Easily with <span>HireSense</span>
          </h1>

          <p className="hero-subtitle">
            Search jobs, upload your resume, and manage all your applications in one place.
            HireSense makes your job search simple and organized.
          </p>

          <div className="hero-cta">

            {/* ✅ Explore Jobs */}
            <Button
              size="lg"
              variant="primary"
              onClick={() => {
                if (isAuthenticated) {
                  navigate('/jobs');
                } else {
                  navigate('/login');
                }
              }}
            >
              Explore Jobs
            </Button>

            {/* ✅ Upload Resume */}
            <Button
              size="lg"
              variant="outline"
              style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}
              onClick={() => {
                if (isAuthenticated) {
                  navigate('/resume-upload');
                } else {
                  navigate('/login');
                }
              }}
            >
              Upload Resume
            </Button>

          </div>

          {/* Realistic Stats */}
          <div className="hero-stats">
            <div className="stat-card">
              <h3>100+</h3>
              <p>Jobs Available</p>
            </div>

            <div className="stat-card">
              <h3>50+</h3>
              <p>Companies</p>
            </div>

            <div className="stat-card">
              <h3>Easy</h3>
              <p>Application Process</p>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">

        <div className="section-header text-center">
          <h2>Why Choose HireSense?</h2>
          <p className="text-muted">
            Simple features to help you manage your job search effectively.
          </p>
        </div>

        <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="feature-item">
            <div className="feature-icon bg-primary">🧾</div>
            <h3>Resume Upload & Profile</h3>
            <p>
              Upload your resume and quickly create your profile to start applying for jobs.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon bg-secondary">🔍</div>
            <h3>Job Search & Filter</h3>
            <p>
              Find jobs based on category, keywords, or location to match your skills.
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon bg-accent">📂</div>
            <h3>Application Tracking</h3>
            <p>
              View and manage all your applied jobs easily from your dashboard.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bottom-cta-section">
        <div className="container text-center">

          <h2>Start Your Job Search Today</h2>

          <p>
            Create your account and explore jobs that match your skills.
          </p>

          <div className="mt-3">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                if (isAuthenticated) {
                  navigate('/signup');
                } else {
                  navigate('/signup');
                }
              }}
            >
              Create Free Account
            </Button>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;