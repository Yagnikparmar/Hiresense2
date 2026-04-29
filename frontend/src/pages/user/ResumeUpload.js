import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import './ResumeUpload.css';
import axios from "../../utils/axios";


const ResumeUpload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [parsing, setParsing] = useState(false);
  const [results, setResults] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      await axios.post("/resume/upload", formData);
      alert("Resume uploaded successfully!");
    } catch {
      alert("Upload failed");
    }
  };
  
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (selectedFile) => {
    if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.docx'))) {
      setFile(selectedFile);
      setParsing(true);
      
      // Simulate AI Parsing Delay
      setTimeout(() => {
        setParsing(false);
        setResults({
          score: 85,
          skillsExtracted: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Redux'],
          suggestion: 'Strong frontend profile. Consider adding more metrics to your work experience bullets to boost your score to 90+.',
        });
      }, 3000);
    } else {
      alert("Please upload a PDF or DOCX file.");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const resetUpload = () => {
    setFile(null);
    setResults(null);
    setParsing(false);
  };

  return (
    <div className="resume-tool-page container py-8">
      <div className="text-center mb-4">
        <h2>AI Resume Analyzer</h2>
        <p className="text-muted">Upload your resume to extract data for your profile and get instant feedback.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Upload Section */}
        <Card>
          <CardHeader>Upload Resume</CardHeader>
          <CardContent>
            {!file ? (
              <form 
                className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input 
                  type="file" 
                  id="resume-upload" 
                  accept=".pdf,.docx" 
                  onChange={handleChange} 
                  style={{ display: 'none' }} 
                />
                <div className="upload-icon">📄</div>
                <h3>Drag & Drop your resume</h3>
                <p>or click below to select file (PDF, DOCX)</p>
                <div className="mt-2">
                  <label htmlFor="resume-upload" className="btn btn-outline btn-md">
                    Browse Files
                  </label>
                </div>

              </form>
            ) : (
              <div className="file-status text-center py-4">
                <div className="upload-icon success">✅</div>
                <h3 className="mt-2 text-lg font-bold">{file.name}</h3>
                <p className="text-muted text-sm mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                
                {parsing && (
                  <div className="parsing-loader">
                    <div className="loader-spinner"></div>
                    <p>AI is analyzing your resume...</p>
                  </div>
                )}
                
                {!parsing && results && (
                  <Button variant="text" size="sm" onClick={resetUpload}>
                    Upload a different file
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card>
          <CardHeader>AI Feedback & Extraction</CardHeader>
          <CardContent className="results-content">
            {!file && (
              <div className="placeholder-results text-center py-4 text-muted">
                <div style={{ fontSize: '3rem', opacity: 0.3 }}>🤖</div>
                <p className="mt-2">Upload a resume to see AI analysis.</p>
              </div>
            )}
            
            {parsing && (
              <div className="placeholder-results text-center py-4">
                 <div className="skeleton-loader"></div>
                 <div className="skeleton-loader mt-2" style={{ width: '80%' }}></div>
                 <div className="skeleton-loader mt-2" style={{ width: '60%' }}></div>
              </div>
            )}

            {!parsing && results && (
              <div className="results-display animation-fade-in">
                <div className="score-container flex flex-center flex-col mb-3">
                  <div className="score-circle flex flex-center">
                    <span className="score-value">{results.score}</span>
                    <span className="score-total">/100</span>
                  </div>
                  <h4 className="mt-2 mb-1">Excellent Fit!</h4>
                </div>

                <div className="results-group mb-3">
                  <h5 className="mb-1 font-bold text-primary">Skills Extracted</h5>
                  <div className="skills-tags flex flex-wrap gap-1">
                    {results.skillsExtracted.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="results-group">
                  <h5 className="mb-1 font-bold text-primary">AI Suggestions</h5>
                  <div className="suggestion-box bg-gray-100 p-2 rounded-md border border-gray-200 text-sm">
                    {results.suggestion}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t">
                  <Button variant="primary" fullWidth onClick={() => window.location.href='/profile'}>
                    Autofill Profile with these details
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResumeUpload;