import React, { useEffect, useState } from "react";
import {
  FaSignOutAlt,
  FaCalendarAlt,
  FaUserMd,
  FaUsers,
  FaPlus,
  FaUser,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getLoggedUser } from "../api/userAPI";

import CreateAppointment from "../Components/CreateAssignment";
import UsersList from "../Components/UseList";
import DoctorsList from "../Components/DoctorsList";
import Profile from "../Components/Profile";
import AppointmentsList from "../Components/Appointments";
import ApplyDoctor from "../Components/ApplyDoctor";
import "./dashboard.css";
import AdminAppointmentsList from "../Components/AdminComponentsList";
import DoctorAppointmentsList from "../Components/DoctorAppointmentsList";

const DashboardNavbar = () => {
  const [user, setUser] = useState();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");

  function handleLogout() {
    localStorage.removeItem("token6163");
    navigate("/", { replace: true });
  }

  async function fetchUser() {
    const res = await getLoggedUser();
    if (res.data.success) setUser(res.data.user);
  }

  useEffect(() => {
  fetchUser();
}, []);

async function fetchUser() {
  const res = await getLoggedUser();
  if (res.data.success) {
    console.log("Logged user role:", res.data.user.role);
    setUser(res.data.user);
  }
}

  const renderContent = () => {
  if (!user) return null;

  switch (activePage) {
    case "profile":
      return <Profile />;

    case "appointments":
      // Show different component based on role
      if (user.role === "Admin"){

        return <AdminAppointmentsList />;
      }
      if (user.role === "Doctor") {
    return <DoctorAppointmentsList />;
  }
      return <AppointmentsList />;

    case "create-appointment":
      return <CreateAppointment />;

    case "doctors":
      return <DoctorsList />;

    case "users":
      return <UsersList />;

    case "apply-doctor":
      return <ApplyDoctor />;

    default:
      return (
        <div className="page-container">
          <div className="welcome-box">
            <h3 className="welcome-title">Welcome, {user.name}!</h3>
            <p className="welcome-text">Select a menu option to start.</p>
          </div>
        </div>
      );
  }
};


  const renderMenu = () => {
    if (!user) return null;

    // ADMIN MENU
    if (user.role === "Admin") {
      return (
        <>
          <MenuBtn
            label="Profile"
            icon={<FaUser />}
            onClick={() => setActivePage("profile")}
            active={activePage === "profile"}
          />
          <MenuBtn
            label="Appointments"
            icon={<FaCalendarAlt />}
            onClick={() => setActivePage("appointments")}
            active={activePage === "appointments"}
          />
          <MenuBtn
            label="All Doctors"
            icon={<FaUserMd />}
            onClick={() => setActivePage("doctors")}
            active={activePage === "doctors"}
          />
          <MenuBtn
            label="All Users"
            icon={<FaUsers />}
            onClick={() => setActivePage("users")}
            active={activePage === "users"}
          />
          <MenuBtn
            label="Create Appointment"
            icon={<FaPlus />}
            onClick={() => setActivePage("create-appointment")}
            active={activePage === "create-appointment"}
          />
        </>
      );
    }

    // DOCTOR MENU
    if (user.role === "Doctor") {
      return (
        <>
          <MenuBtn
            label="Profile"
            icon={<FaUser />}
            onClick={() => setActivePage("profile")}
            active={activePage === "profile"}
          />
          <MenuBtn
            label="Create Appointment"
            icon={<FaPlus />}
            onClick={() => setActivePage("create-appointment")}
            active={activePage === "create-appointment"}
          />
          <MenuBtn
            label="Appointments"
            icon={<FaCalendarAlt />}
            onClick={() => setActivePage("appointments")}
            active={activePage === "appointments"}
          />
        </>
      );
    }

    // USER MENU
    return (
      <>
        <MenuBtn
          label="Profile"
          icon={<FaUser />}
          onClick={() => setActivePage("profile")}
          active={activePage === "profile"}
        />
        <MenuBtn
          label="Create Appointment"
          icon={<FaPlus />}
          onClick={() => setActivePage("create-appointment")}
          active={activePage === "create-appointment"}
        />
        <MenuBtn
          label="Appointments"
          icon={<FaCalendarAlt />}
          onClick={() => setActivePage("appointments")}
          active={activePage === "appointments"}
        />
        <MenuBtn
          label="Apply for Doctor"
          icon={<FaUserMd />}
          onClick={() => setActivePage("apply-doctor")}
          active={activePage === "apply-doctor"}
        />
      </>
    );
  };


  return (
    <div className="d-flex vh-100">
      {/* Sidebar */}
      <div className="sidebar custom-sidebar-gradient p-3 shadow">

        <div className="text-center mb-4">
          <h5 className="fw-bold">👤 {user ? user.name : "User"}</h5>
          <p className="text-muted small">{user?.role}</p>
        </div>

        <ul className="nav flex-column">
          {renderMenu()}

          <li className="nav-item mt-4">
            <button
              className="btn btn-danger w-100 text-start"
              onClick={handleLogout}
            >
              <FaSignOutAlt className="me-2" />
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4 bg-light dashboard-content-border">
        {renderContent()}
      </div>
    </div>

  );
};

const MenuBtn = ({ label, icon, onClick, active }) => (
  <li className="nav-item mb-2">
    <button
      className={`btn w-100 text-start d-flex align-items-center sidebar-btn 
        ${active ? "active-btn" : "text-white"}`}
      onClick={onClick}
    >
      {icon && <span className="me-3 fs-5">{icon}</span>}
      <span className="fw-semibold">{label}</span>
    </button>
  </li>
);



export default DashboardNavbar;
