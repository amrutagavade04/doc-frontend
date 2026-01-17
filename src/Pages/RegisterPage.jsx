import { useState } from "react";
import { registerUser } from "../api/userAPI";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
    specialization: "",
    profilePhoto: null, // file
  });

  const [fileName, setFileName] = useState(""); // to show selected file name

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePhoto: file });
      setFileName(file.name); // display only filename
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Build FormData for the API
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    const res = await registerUser(data); // must handle multipart on backend
    if (res.data.success) {
      toast.success(res.data.msg);
      navigate("/");
    } else {
      toast.error(res.data.msg);
    }
  };

  return (
   <div
  className="min-vh-100 d-flex justify-content-center align-items-center"
  style={{
    background: "url('https://pixabay.com/get/g2e1795315b1ca0c8203a78a2b2f2a91b8b5a1d43242e5b8f8b5ac7fae0bb7a89e627fb2560c5d43d96628f3b29d10f0fb_1280.jpg') center/cover no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
  }}
>
  <div
    className="card shadow-lg rounded-4 border-0 p-4"
    style={{
      backdropFilter: "blur(10px)",
      background: "rgba(255,255,255,0.85)",
      maxWidth: "700px",
      width: "100%",
    }}
  >
    {/* Header */}
    <div
      className="text-center text-white py-3 rounded-top mb-3"
      style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}
    >
      <h3 className="fw-bold mb-0">Doctor Registration</h3>
      <p className="small">Join our healthcare community</p>
    </div>

    {/* Form */}
    <div className="card-body p-4">
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        
        {/* Name */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            <i className="bi bi-person-circle me-2"></i>Name *
          </label>
          <input
            type="text"
            className="form-control form-control-lg"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            <i className="bi bi-envelope me-2"></i>Email *
          </label>
          <input
            type="email"
            className="form-control form-control-lg"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            <i className="bi bi-lock me-2"></i>Password *
          </label>
          <input
            type="password"
            className="form-control form-control-lg"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Contact Number */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            <i className="bi bi-telephone me-2"></i>Contact Number *
          </label>
          <input
            type="text"
            className="form-control form-control-lg"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />
        </div>

        {/* Address */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            <i className="bi bi-geo-alt me-2"></i>Address
          </label>
          <textarea
            className="form-control form-control-lg"
            name="address"
            rows="3"
            value={formData.address}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Image Upload */}
        <div className="mb-3">
          <label className="form-label fw-semibold">
            <i className="bi bi-file-earmark-image me-2"></i>Upload Image
          </label>
          <input
            type="file"
            className="form-control form-control-lg"
            name="profilePhoto"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
          {fileName && (
            <p className="mt-2 text-secondary">
              Selected file: <strong>{fileName}</strong>
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary btn-lg w-100 fw-bold"
          style={{
            background: "linear-gradient(90deg, #2563eb, #1e40af)",
          }}
        >
          Register as Doctor
        </button>

        {/* Bottom Link */}
        <div className="text-center mt-3">
          <p className="mb-0">
            Already registered?{" "}
            <Link to="/" className="text-primary fw-semibold">
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  </div>
</div>

  );
};

export default RegisterPage;
