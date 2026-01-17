import React, { useEffect, useState } from "react";
import { showAllAppointmentsAdmin } from "../api/appointmentAPI";

const AdminAppointmentsList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await showAllAppointmentsAdmin();
      if (res.data.success) {
        setAppointments(res.data.appointments);
      } else {
        setError("Failed to fetch");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
  <h3 className="text-primary fw-bold mb-3">
    <i className="bi bi-calendar-check-fill me-2"></i>
    All Appointments (Admin)
  </h3>

  {loading && (
    <div className="d-flex justify-content-center py-4">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  )}

  {error && (
    <div className="alert alert-danger text-center">{error}</div>
  )}

  {!loading && appointments.length === 0 && (
    <div className="alert alert-info text-center">
      No appointments found
    </div>
  )}

  <div className="row g-3">
    {appointments.map((app) => (
      <div key={app._id} className="col-md-6 col-lg-4">
        <div className="card h-100 shadow-sm border-0 rounded-4">

          {/* Card Header */}
          <div
            className="card-header text-white text-center"
            style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}
          >
            <strong>Appointment</strong>
          </div>

          {/* Card Body */}
          <div className="card-body p-3">

            <ul className="list-group list-group-flush">

              <li className="list-group-item px-0 py-2">
                <strong className="text-secondary">Patient:</strong>{" "}
                {app.userID?.name || "No Name"}
              </li>

              <li className="list-group-item px-0 py-2">
                <strong className="text-secondary">Doctor:</strong>{" "}
                {app.doctorId?.name || "No Name"}
              </li>

              <li className="list-group-item px-0 py-2">
                <strong className="text-secondary">Date:</strong>{" "}
                {new Date(app.dateTime).toLocaleString()}
              </li>

              <li className="list-group-item px-0 py-2 d-flex align-items-center justify-content-between">
                <strong className="text-secondary">Status:</strong>
                <span
                  className={`badge ${
                    app.status === "Confirmed"
                      ? "bg-success"
                      : app.status === "Cancelled"
                      ? "bg-danger"
                      : "bg-secondary text-light"
                  }`}
                >
                  {app.status || "Pending"}
                </span>
              </li>

            </ul>

          </div>

        </div>
      </div>
    ))}
  </div>
</div>


  );
};

export default AdminAppointmentsList;
