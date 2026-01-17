import { useEffect, useState } from "react"
import axiosInstance from "../api/axiosInstance"

const BASE_URL = "http://localhost:7006/uploads/"

const UsersList = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axiosInstance
      .get("/user/allUsers")
      .then(res => {
        if (res.data.success) {
          setUsers(res.data.users)
        }
      })
      .catch(err => {
        console.error(err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading users...</p>

  return (
    <div className="card shadow-lg rounded-4 border-0">

  {/* Header */}
  <div
    className="card-header text-white text-center py-3"
    style={{ background: "linear-gradient(90deg, #4eb6f7, #68b599)" }}
  >
    <h4 className="mb-0 fw-bold">All Users</h4>
    <small className="text-light">Overview of registered users</small>
  </div>

  {/* Body */}
  <div className="card-body p-0">
    {users.length === 0 ? (
      <div className="text-center py-4 text-muted">
        <i className="bi bi-people-fill display-4 mb-2"></i>
        <p className="mb-0 fs-6">No users found</p>
      </div>
    ) : (
      <div className="table-responsive">
        <table className="table table-hover table-striped align-middle mb-0">
          <thead className="table-light text-secondary">
            <tr>
              <th scope="col" className="text-center">Image</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id || index}>

                {/* User Image */}
                <td className="text-center px-3">
                  <img
                    src={
                      user.imagePath
                        ? user.imagePath.startsWith("http")
                          ? user.imagePath
                          : BASE_URL + user.imagePath
                        : "https://via.placeholder.com/60"
                    }
                    alt={user.name || "User"}
                    width="60"
                    height="60"
                    className="rounded-circle border border-2"
                    style={{ objectFit: "cover" }}
                  />
                </td>

                <td className="fw-semibold text-dark">{user.name}</td>
                <td className="text-muted">{user.email}</td>

                <td>
                  <span
                    className={`badge ${
                      user.role === "Admin"
                        ? "bg-primary"
                        : user.role === "Doctor"
                        ? "bg-success"
                        : "bg-secondary text-light"
                    } px-2 py-1`}
                  >
                    {user.role}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>

</div>

  )
}

export default UsersList