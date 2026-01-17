import React, { useEffect, useState } from "react";
import { getLoggedUser, updateProfilePhoto } from "../api/userAPI";

const BACKEND_BASE = "http://localhost:7006"; // update if needed

const Profile = () => {
  const [user, setUser] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch user profile
  const fetchData = async () => {
    try {
      const res = await getLoggedUser();
      if (res.data.success) {
        setUser(res.data.user);
      } else {
        setError(res.data.msg || "Failed to fetch user");
      }
    } catch (err) {
      setError("Error fetching user");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle file input change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Upload to backend
  const handleUpload = async () => {
  if (!selectedImage) return;

  const formData = new FormData();
  formData.append("userImage", selectedImage);

  try {
    setLoading(true);
    setError("");

    const res = await updateProfilePhoto(formData);

    if (res.data.success) {
      alert("Photo updated successfully!");
      setSelectedImage(null);
      setPreview(null);
      fetchData(); // refresh user info
    } else {
      setError(res.data.msg || "Update failed!");
    }
  } catch (err) {
    console.error("Upload error:", err);
    setError("Upload failed!");
  } finally {
    setLoading(false);
  }
};


  return (
    <div
      className="min-vh-98 d-flex align-items-center p-5"
      style={{
        height: "90vh",
        background: "linear-gradient(135deg, #ecf0f1, #d4e3f7)",
      }}
    >
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-9 col-lg-7">
            <div className="card shadow-lg border-0 rounded-4">
              {/* Banner */}
              <div
                className="rounded-top-4"
                style={{
                  background: "linear-gradient(90deg, #4b6cb7, #182848)",
                  height: "120px",
                }}
              ></div>

              <div className="card-body text-center pt-0">
                {/* Profile Image */}
                <div
                  className="profile-img mx-auto"
                  style={{
                    marginTop: "-60px",
                    width: "220px",
                    height: "220px",
                    borderRadius: "50%",
                    border: "1px solid #fff",
                    overflow: "hidden",
                    boxShadow: "0px 0px 15px rgba(0,0,0,0.2)",
                  }}
                >
                 <img
  src={
    preview
      ? preview
      : user?.imagePath
      ? `${user.imagePath.startsWith("http") ? user.imagePath : `http://localhost:7006/uploads/${user.imagePath}`}`
      : "/default-avatar.png"
  }
  alt={user?.name}
  style={{
    width: "220px",
    height: "220px",
    objectFit: "cover",
    borderRadius: "50%",
  }}
/>






                </div>

                {/* Upload Buttons */}
                <div className="d-flex justify-content-center gap-2 mt-3">
                  <label className="btn btn-sm btn-outline-secondary">
                    Choose Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      hidden
                    />
                  </label>

                  {selectedImage && (
                    <button
                      className="btn btn-sm btn-success"
                      onClick={handleUpload}
                      disabled={loading}
                    >
                      {loading ? "Saving…" : "Save Photo"}
                    </button>
                  )}
                </div>

                {/* Error Message */}
                {error && (
                  <p className="text-danger small mt-2">{error}</p>
                )}

                {/* User Info */}
                <h3 className="mt-3">{user?.name}</h3>
                <p className="text-muted mb-1">{user?.email}</p>
                <small className="text-secondary">
                  {user?.role || "Member"}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
