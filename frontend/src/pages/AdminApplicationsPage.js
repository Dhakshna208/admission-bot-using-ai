import React, { useEffect, useState } from "react";
import { admissionApi } from "../services/api";

const AdminApplicationsPage = () => {
  const [applications, setApplications] = useState([]);

  const load = async () => {
    const { data } = await admissionApi.allApplications();
    setApplications(data);
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id, status) => {
    await admissionApi.updateStatus(id, status);
    load();
  };

  return (
    <div className="page">
      <h2>Student Applications</h2>
      <div className="card">
        {applications.map((app) => (
          <div key={app._id}>
            <p>
              {app.studentId?.name} applied for {app.courseId?.name} - {app.status}
            </p>
            <button onClick={() => setStatus(app._id, "approved")}>Approve</button>
            <button onClick={() => setStatus(app._id, "rejected")}>Reject</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminApplicationsPage;
