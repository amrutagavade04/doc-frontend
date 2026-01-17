import axiosInstance from "./axiosInstance";

import axios from 'axios';
// 🔹 Register User
export const saveAppointment = (data) => {
  return axiosInstance.post("/appointment/createAppoint", data);
};

export const showAppointmentlist = (data) => {
  return axiosInstance.get("/appointment/getAppointmentsByUser", data)
};



export const getDoctorList = () => {
  return axiosInstance.get("/user/doctorlist");
};


// appointmentAPI.js

export const deleteAppointment = (id) =>
  axiosInstance.delete(`/appointment/appointments/${id}`);

// update appointment
export const updateAppointment = (id, data) =>
  axiosInstance.put(`/appointment/appointments/${id}`, data);

export const getAllAppointmentsAdmin = () =>
  axiosInstance.get("/appointment/all");

// Admin: fetch all appointments
export const showAllAppointmentsAdmin = () =>
  axiosInstance.get("/appointment/all");

// fetch doctor-specific appointments
export const showDoctorAppointments = () =>
  axiosInstance.get("/appointment/showAppointmentsOfDoctor");

// status update call
export const updateAppointmentStatus = (id, status) =>
  axiosInstance.patch(`/appointment/statusUpdateByDoctor/${id}`, { status });
