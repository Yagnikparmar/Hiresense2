// import React from 'react';
// import { Card, CardContent } from '../../components/common/Card';

// const Interviews = () => {
//   return (
//     <div className="admin-page container mx-auto space-y-6">
//       <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
//         <div>
//           <h1 className="text-3xl font-bold">Interview & Reports</h1>
//           <p className="text-muted">Schedule interviews and keep hiring reports up to date.</p>
//         </div>
//       </div>

//       <Card>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <Card className="p-4">
//               <h3 className="text-xl font-semibold mb-2">Schedule New Interview</h3>
//               <p className="text-muted">Assign interviewers, set calendar slots, and confirm candidate availability.</p>
//             </Card>
//             <Card className="p-4">
//               <h3 className="text-xl font-semibold mb-2">Generate Hiring Report</h3>
//               <p className="text-muted">Analyze time-to-hire, offer acceptance, and recruitment pipeline performance.</p>
//             </Card>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Interviews;


import React from 'react';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import './Interviews.css';

const Interviews = () => {
  return (
    <div className="admin-page container mx-auto space-y-6">

      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold">Interview & Reports</h1>
          <p className="text-muted">
            Schedule interviews and keep hiring reports up to date.
          </p>
        </div>
      </div>

      <Card>
        <CardContent>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <Card className="p-5 border hover-shadow">

              <CardHeader>
                Schedule New Interview
              </CardHeader>

              <CardContent>
                <p className="text-muted mb-4">
                  Assign interviewers, set calendar slots, and confirm candidate availability.
                </p>

                <Button variant="primary">
                  Create Interview
                </Button>
              </CardContent>

            </Card>

            <Card className="p-5 border hover-shadow">

              <CardHeader>
                Generate Hiring Report
              </CardHeader>

              <CardContent>
                <p className="text-muted mb-4">
                  Analyze time-to-hire, offer acceptance, and recruitment pipeline performance.
                </p>

                <Button variant="outline">
                  View Reports
                </Button>
              </CardContent>

            </Card>

          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default Interviews;
