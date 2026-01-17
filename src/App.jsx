import { Route, Routes } from "react-router-dom"
import LoginPage from "./Pages/LoginPage"
import RegisterPage from "./Pages/RegisterPage"
import DashboardNavbar from "./Pages/Dashboard"
import ProtectedRoute from "./Components/ProtectedRoutes"
import AdminAppointmentsList from "./Components/AdminComponentsList"


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path='/dashboard' element={<DashboardNavbar />} />
          <Route path="/admin/appointments" element={<AdminAppointmentsList />} />

        </Route>
      </Routes>
      

    </>
  )
}

export default App
