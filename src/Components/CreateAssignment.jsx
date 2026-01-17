import React, { useState, useEffect } from "react";
import { getDoctorList } from "../api/userAPI";
import { saveAppointment } from "../api/appointmentAPI";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CreateAppointment = ({ onCreated }) => {
  const [doctors, setDoctors] = useState([]);
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [doctorID, setDoctorId] = useState("");

  useEffect(() => {
  async function fetchData() {
    try {
      const res = await getDoctorList();
      if (res?.data?.success) {
        setDoctors(res.data.doctors ?? []);
      }
    } catch (err) {
      console.error("Error fetching doctors:", err);
      // Remove toast here!
    }
  }
  fetchData();
}, []);


  async function handleSubmit(e) {
  e.preventDefault();

  // Validation → koi bhi field empty ho toh error
  if (!dateTimeInput || !doctorID) {
    toast.error("Please select date/time & doctor");
    return; // yahan return zaroori hai!
  }

  try {
    const res = await saveAppointment({
      dateTime: dateTimeInput,
      doctorId: doctorID,
    });

    if (res?.data?.success) {
      toast.success("Appointment created successfully!");
      onCreated(); // parent ko refresh karne ke liye
    } else {
    
    }
  } catch (err) {
    console.error("Error creating appointment:", err);
    
  }
}


  return (
    <>
      <div
        className="card shadow-lg rounded-4 mx-auto my-5 p-3 d-flex align-item-center"
        style={{
          maxWidth: "720px",
          background: "linear-gradient(135deg, #f8f9fa, #d4e3f7)",
        }}
      >
        {/* Header */}
        <div
          className="text-center text-white p-3 rounded-3"
          style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}
        >
          <h4 className="fw-bold mb-0 text-shadow">Create Appointment</h4>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleSubmit} className="g-3">
            {/* Date & Time */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Date & Time</label>
              <input
                type="datetime-local"
                className="form-control form-control-lg border-info"
                value={dateTimeInput}
                onChange={(e) => setDateTimeInput(e.target.value)}
                required
              />
            </div>

            {/* Doctor Select */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Choose Doctor</label>
              <select
  className="form-select form-select-lg border-info"
  value={doctorID}
  onChange={(e) => setDoctorId(e.target.value)}
  required
>
  <option value="">Select Doctor</option>
  {doctors.map((doc) => (
    <option key={doc._id ?? doc.id} value={doc._id ?? doc.id}>
      {doc.name} {doc.specialization ? `– ${doc.specialization}` : ""}
    </option>
  ))}
</select>

            </div>

            {/* Submit */}
            <div className="text-center mt-4">
              <button
                type="submit"
                className="btn btn-gradient px-5 fw-bold text-white"
                style={{ background: "linear-gradient(90deg, #4eb6f7, #429871)" }}
              >
                Book Appointment
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toastify container */}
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

export default CreateAppointment;
