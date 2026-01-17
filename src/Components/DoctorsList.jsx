import React, { useEffect, useState } from "react";
import { appliedDoctorList, getApprovedDoctorList } from "../api/doctorAPI";
import axiosInstance from "../api/axiosInstance";

function DoctorsList() {
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [approvedDoctors, setApprovedDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [updatedFees, setUpdatedFees] = useState("");
  const [updatedSpecialist, setUpdatedSpecialist] = useState("");

  useEffect(() => {
    fetchAllDoctors();
  }, []);

  const fetchAllDoctors = async () => {
    try {
      setLoading(true);

      const pending = await appliedDoctorList();
      setPendingDoctors(pending.data.doc);

      const approved = await getApprovedDoctorList();
      setApprovedDoctors(approved.data.doc);

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleStatusChange = async (doctorId, status) => {
    try {
      const res = await axiosInstance.patch(`/doc/docStatus/${doctorId}`, { status });
      if (res.data.success) fetchAllDoctors();
    } catch (error) {
      console.error("Status Update Error:", error);
    }
  };

  const handleEdit = (doctor) => {
    setEditingDoctor(doctor._id);
    setUpdatedFees(doctor.fees);
    setUpdatedSpecialist(doctor.specialist);
  };

  const handleSave = async (doctorId) => {
    try {
      const res = await axiosInstance.put(`/doc/update/${doctorId}`, {
        fees: updatedFees,
        specialist: updatedSpecialist,
      });

      if (res.data.success) {
        setEditingDoctor(null);
        fetchAllDoctors();
      }
    } catch (error) {
      console.error("Update Doctor Error:", error);
    }
  };

  const handleDisable = async (doctorId) => {
    if (!window.confirm("Are you sure you want to disable this doctor?")) return;

    try {
      const res = await axiosInstance.delete(`/doc/delete/${doctorId}`);
      if (res.data.success) fetchAllDoctors();
    } catch (error) {
      console.error("Delete Doctor Error:", error);
    }
  };

  return (
    <div className="container-fluid p-4">
      <h3 className="text-primary mb-4">Doctors Management</h3>

      {/* Pending Doctors */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-info text-white">
          <strong>Pending Doctor Applications</strong>
        </div>
        <div className="card-body table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="table-light text-uppercase text-secondary small">
              <tr>
                <th>#</th>
                <th>Doctor ID</th>
                <th>Specialist</th>
                <th>Fees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingDoctors.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center fw-medium py-3">
                    No Pending Doctors
                  </td>
                </tr>
              ) : (
                pendingDoctors.map((doc, index) => (
                  <tr key={doc._id}>
                    <td>{index + 1}</td>
                    <td className="text-wrap">{doc._id}</td>
                    <td>{doc.specialist}</td>
                    <td>
                      <span className="text-success fw-semibold">₹{doc.fees}</span>
                    </td>
                    <td>
                      <span className="badge bg-warning text-dark">Pending</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => handleStatusChange(doc._id, "Accepted")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleStatusChange(doc._id, "Rejected")}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approved Doctors */}
      <div className="card shadow-sm">
        <div className="card-header bg-success text-white">
          <strong>Approved Doctors</strong>
        </div>
        <div className="card-body table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="table-light text-uppercase text-secondary small">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Specialist</th>
                <th>Fees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {approvedDoctors.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center fw-medium py-3">
                    No Approved Doctors
                  </td>
                </tr>
              ) : (
                approvedDoctors.map((doc, index) => (
                  <tr key={doc._id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{doc.createdBy?.name || "N/A"}</td>
                    <td className="text-muted small">{doc.createdBy?.email || "N/A"}</td>

                    {/* Specialist */}
                    <td className="text-wrap">
                      {editingDoctor === doc._id ? (
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={updatedSpecialist}
                          onChange={(e) => setUpdatedSpecialist(e.target.value)}
                        />
                      ) : (
                        doc.specialist
                      )}
                    </td>

                    {/* Fees */}
                    <td>
                      {editingDoctor === doc._id ? (
                        <input
                          type="number"
                          className="form-control form-control-sm"
                          value={updatedFees}
                          onChange={(e) => setUpdatedFees(e.target.value)}
                        />
                      ) : (
                        <span className="text-success fw-semibold">₹{doc.fees}</span>
                      )}
                    </td>

                    <td>
                      <span className="badge bg-success">Approved</span>
                    </td>

                    <td>
                      {editingDoctor === doc._id ? (
                        <>
                          <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => handleSave(doc._id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => setEditingDoctor(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={() => handleEdit(doc)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDisable(doc._id)}
                          >
                            Disable
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {loading && (
        <div className="text-center mt-3">
          <div className="spinner-border text-primary"></div>
        </div>
      )}
    </div>
  );
}

export default DoctorsList;

