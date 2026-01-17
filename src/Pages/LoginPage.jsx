import { useState } from "react";
import { loginUser, registerUser } from "../api/userAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import './login.css'

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    const res = await loginUser(formData)
    if(res.data.success){
        toast.success(res.data.msg)
        localStorage.setItem('token6163',res.data.token)
        navigate('/dashboard')
    }else{
        toast.error(res.data.msg)
    }
  };

  return (
  <div className="login-bg">
  <div className="container d-flex justify-content-center align-items-center vh-100">
    <div className="col-md-6">
      <div className="card shadow login-card">

        {/* Header */}
        <div className="card-header text-center text-white login-header" style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}>
          <h4 className="header fw-bold">Doctor Appointment Login</h4>
        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary w-100 fw-bold"
              style={{ background: "linear-gradient(90deg, #4b6cb7, #182848)", border: "none" }}
            >
              Login
            </button>
          </form>

          {/* Register Link */}
          <div className="text-center mt-3">
            <p className="mb-0 text-muted">
              Don’t have an account?{" "}
              <a href="/register" className="text-primary fw-semibold">
                Register
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>

  );
};

export default LoginPage;