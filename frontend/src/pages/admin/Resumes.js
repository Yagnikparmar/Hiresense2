import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import './Resumes.css';


const Resumes = () => {
  const [resumes] = useState([
    { id: 1, name: 'Alice Smith', job: 'Frontend Developer', score: 92 },
    { id: 2, name: 'Bob Jones', job: 'Backend Engineer', score: 75 },
    { id: 3, name: 'Charlie Day', job: 'Frontend Developer', score: 45 }
  ]);

  const getScoreColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#facc15';
    return '#ef4444';
  };

  return (
    <div className="admin-resumes p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">Resume Screening</h1>
        <p className="text-muted">
          Review candidate fit and move top applicants forward.
        </p>
      </div>

      <Card>
        <CardHeader>All Resumes ({resumes.length})</CardHeader>

        <CardContent>

          <div className="overflow-x-auto">
            <table className="admin-table w-full">

              <thead>
                <tr>
                  <th>Candidate Name</th>
                  <th>Applied For</th>
                  <th>AI Match Score</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {resumes.map((res) => (
                  <tr key={res.id}>

                    <td className="font-bold">{res.name}</td>
                    <td className="text-muted">{res.job}</td>

                    <td>
                      <div className="flex items-center gap-3">

                        <div className="w-full max-w-xs h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            style={{
                              width: `${res.score}%`,
                              backgroundColor: getScoreColor(res.score),
                              height: '100%',
                              transition: 'width 0.4s ease'
                            }}
                          />
                        </div>

                        <span
                          className="font-bold"
                          style={{ color: getScoreColor(res.score) }}
                        >
                          {res.score}%
                        </span>

                      </div>
                    </td>

                    <td className="space-x-2">
                      <Button variant="text" size="sm">
                        Review
                      </Button>

                      <Button
                        variant="text"
                        size="sm"
                        style={{ color: 'var(--color-primary)' }}
                      >
                        Download CV
                      </Button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default Resumes;