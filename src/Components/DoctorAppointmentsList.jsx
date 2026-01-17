import React, { useEffect, useState } from "react";
import {
  showDoctorAppointments,
  updateAppointmentStatus,
} from "../api/appointmentAPI";

// 🟩 Import toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DoctorAppointmentsList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDoctorAppointments();
  }, []);

  const fetchDoctorAppointments = async () => {
    setLoading(true);
    try {
      const res = await showDoctorAppointments();
      if (res.data.success) {
        setAppointments(res.data.appointments);
      } else {
        setError("Failed to fetch appointments");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await updateAppointmentStatus(id, status);
      if (res.data.success) {
        setAppointments(prev =>
          prev.map(app =>
            app._id === id ? { ...app, status } : app
          )
        );

        // 🔔 Show toast based on status
        if (status === "Accepted") {
          toast.success("Appointment accepted successfully!");
        }
        if (status === "Reject" || status === "Rejected") {
          toast.error("Appointment rejected");
        }
      }
    } catch (err) {
      console.error("Status update failed", err);
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="container my-4">
      <h3>My Appointments (Doctor)</h3>

      {loading && <p>Loading...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && appointments.length === 0 && (
        <div className="alert alert-info">No appointments found</div>
      )}

      {appointments.map(app => (
        <div key={app._id} className="card mb-2">
          <div className="card-body">
            <strong>Patient:</strong> {app.userID?.name}
            <p>
              <strong>Date & Time:</strong>{" "}
              {new Date(app.dateTime).toLocaleString()}
            </p>
            <p>
              <strong>Status:</strong> {app.status}
            </p>

            {/* Accept / Reject Buttons */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={() =>
                  handleStatusChange(app._id, "Accepted")
                }
              >
                Accept
              </button>

              <button
                className="btn btn-danger"
                onClick={() =>
                  handleStatusChange(app._id, "Reject")
                }
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* 🟧 Toast container goes here */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
};

export default DoctorAppointmentsList;
