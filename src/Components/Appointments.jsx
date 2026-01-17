import React, { useEffect, useState } from "react";
import { showAppointmentlist, deleteAppointment, updateAppointment } from "../api/appointmentAPI";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const AppointmentsList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editNotes, setEditNotes] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await showAppointmentlist();

      if (res.data?.success) {
        setAppointments(res.data.appointments || []);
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

  const handleDelete = async (id) => {
  try {
    await deleteAppointment(id);

    setAppointments((prev) =>
      prev.filter((app) => (app._id ?? app.id) !== id)
    );

    toast.success("Appointment deleted successfully!");
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete appointment");
  }
};




  const startEdit = (app) => {
    setEditingId(app._id || app.id);
    setEditNotes(app.notes || "");
  };

  const handleEditSave = async (id) => {
    try {
      const updated = { notes: editNotes };

      await updateAppointment(id, updated);

      setAppointments(prev =>
        prev.map(a => (a._id === id || a.id === id ? { ...a, notes: editNotes } : a))
      );

      setEditingId(null);
      setEditNotes("");
    } catch (err) {
      console.error(err);
      alert("Failed to update appointment");
    }
  };

  return (
    <div
      className="container my-4 p-4 rounded"
      style={{
        height: "90vh",
        background: "linear-gradient(135deg, #ecf0f1, #d4e3f7)"
      }}
    >
      <h3 className="text-primary mb-3">Appointments List</h3>

      {loading && (
        <div className="text-center py-3">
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
        {appointments.map((app) => {
          const id = app._id || app.id;
          const isEditing = editingId === id;

          return (
            <div key={id} className="col-md-6 col-lg-4">
              <div className="card text-bg-light shadow-sm h-100">

                {/* Optional header with color */}
                <div className="card-header bg-info text-white fw-bold">
                  Appointment
                </div>

                <div className="card-body">

                  <h5 className="card-title fw-bold mb-2">
                    <i className="bi bi-person-fill me-2"></i>
                    {app.patient?.name || "Unknown Patient"}
                  </h5>

                  <p className="card-text mb-1">
                    <strong>Date & Time:</strong>{" "}
                    {new Date(app.dateTime || app.date).toLocaleString()}
                  </p>

                  <p className="card-text mb-2">
                    <strong>Status:</strong>{" "}
                    <span className={`badge ${app.status === "Confirmed" ? "bg-success" :
                        app.status === "Cancelled" ? "bg-danger" :
                          "bg-secondary"
                      }`}>
                      {app.status || "Pending"}
                    </span>
                  </p>

                  {isEditing ? (
                    <textarea
                      className="form-control mb-2"
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                    />
                  ) : (
                    app.notes && (
                      <p className="text-muted small mb-2">{app.notes}</p>
                    )
                  )}
                </div>

                <div className="card-footer bg-light text-end">
                  {isEditing ? (
                    <>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => handleEditSave(id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => startEdit(app)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>

              </div>
            </div>
          );
        })}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
        />


      </div>
    </div>



  );

};

export default AppointmentsList;
