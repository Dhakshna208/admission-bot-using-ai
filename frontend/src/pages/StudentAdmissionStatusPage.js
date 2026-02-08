import React, { useEffect, useState } from "react";
import { admissionApi } from "../services/api";

const StudentAdmissionStatusPage = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    admissionApi.myApplications().then(({ data }) => setApplications(data)).catch(() => {});
  }, []);

  return (
    <div className="page">
      <h2>My Admission Status</h2>
      <div className="card">
        {applications.map((app) => (
          <p key={app._id}>
            {app.courseId?.name} - <strong>{app.status}</strong>
          </p>
        ))}
      </div>
    </div>
  );
};

export default StudentAdmissionStatusPage;
