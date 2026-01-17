import React, { useState } from "react";
import axios from "axios";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ApplyDoctor = () => {
  const [specialist, setSpecialist] = useState("");
  const [fees, setFees] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token6163");

    if (!token) {
      toast.error("Login first. Token missing.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:7006/api/doc/apply",
        {
          specialist: specialist,
          fees: Number(fees),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Application sent successfully!");
      console.log(response.data);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.msg || "Something went wrong!");
    }
  };

  return (
    <>
      <div
        className="min-vh-90 d-flex justify-content-center align-items-center p-5"
        style={{ background: "linear-gradient(135deg, #e0f7fa, #fff)" }}
      >
        <div className="card shadow-lg rounded-4 p-5" style={{ maxWidth: "600px", width: "90%" }}>

          {/* Header */}
          <div
            className="text-center text-white py-3 rounded-top"
            style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}
          >
            <h3 className="fw-bold mb-0">Apply to be a Doctor</h3>
          </div>

          {/* Body */}
          <div className="card-body">
            <form onSubmit={handleSubmit} className="needs-validation">

              {/* Speciality */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  <i className="bi bi-briefcase-medical-fill me-2"></i>Speciality
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg shadow-sm"
                  value={specialist}
                  onChange={(e) => setSpecialist(e.target.value)}
                  placeholder="Enter your speciality"
                  required
                />
              </div>

              {/* Fees */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  <i className="bi bi-currency-dollar me-2"></i>Fees
                </label>
                <input
                  type="number"
                  className="form-control form-control-lg shadow-sm"
                  value={fees}
                  onChange={(e) => setFees(e.target.value)}
                  placeholder="Enter your fees (e.g., 500)"
                  required
                />
              </div>

              {/* Submit */}
              <div className="d-grid">
                <button
                  type="submit"
                  className="btn btn-lg text-white fw-semibold"
                  style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}
                >
                  <i className="bi bi-send-fill me-2"></i>Submit Application
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
};

export default ApplyDoctor;
