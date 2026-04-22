import React from 'react';
import { Card, CardContent } from '../../components/common/Card';
import './About.css';

const About = () => (
  <div className="container py-8 animation-fade-in">

    {/* About Section */}
    <section className="text-center mb-4 pb-4 border-b">
      <h1 className="text-2xl text-nav-bg mb-2">About HireSense</h1>

      <p 
        className="text-muted" 
        style={{ maxWidth: '650px', margin: '0 auto' }}
      >
        HireSense is a web-based job portal designed to simplify the job search 
        and application process for students and professionals. The platform enables 
        users to explore job opportunities, upload resumes, and manage applications 
        efficiently in a single interface.
      </p>

      <p 
        className="text-muted mt-2" 
        style={{ maxWidth: '650px', margin: '0 auto' }}
      >
        The application focuses on delivering a clean, intuitive, and user-friendly 
        experience using modern frontend technologies.
      </p>
    </section>

    {/* Features Section */}
    <section className="mb-4">
      <h2 className="text-xl text-center mb-3">Key Features</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <Card>
          <CardContent>
            <h3 className="text-lg text-primary mb-1">Job Search</h3>
            <p className="text-muted">
              Users can search and browse job listings based on skills, categories, and preferences.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3 className="text-lg text-primary mb-1">Resume Management</h3>
            <p className="text-muted">
              Candidates can upload resumes and maintain their professional profile within the platform.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3 className="text-lg text-primary mb-1">Application Tracking</h3>
            <p className="text-muted">
              Users can track and manage all job applications through a centralized dashboard.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3 className="text-lg text-primary mb-1">User-Friendly Interface</h3>
            <p className="text-muted">
              The platform offers a simple and intuitive interface for smooth navigation and usability.
            </p>
          </CardContent>
        </Card>

      </div>
    </section>

   

  </div>
);

export default About;