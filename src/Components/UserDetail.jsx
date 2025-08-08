import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../Styles/UserDetail.css";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const auth = JSON.parse(localStorage.getItem("auth")); // get logged in user info

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    // Check if logged in user matches the profile user
    if (!auth || auth.user.id !== user.id) {
      alert("You can only delete your own profile.");
      return;
    }

    if (window.confirm("Are you sure you want to delete your profile?")) {
      try {
        const res = await fetch(`http://localhost:5000/users/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete user");
        alert("User deleted successfully");
        // After deleting, remove auth and navigate home
        localStorage.removeItem("auth");
        navigate("/home");
      } catch (err) {
        alert(err.message);
      }
    }
  };

  if (loading) return <p>Loading user details...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>No user data found.</p>;

  const fieldsToShow = [
    { label: "Full Name", value: user.fullName },
    { label: "About", value: user.about },
    { label: "Education", value: user.education },
    { label: "Skills", value: user.skills },
    { label: "Hobbies", value: user.hobbies },
    { label: "Current Status", value: user.currentStatus },
    { label: "Uploaded File", value: user.uploadedFile?.name || "N/A" },
  ];

  return (
    <div className="user-detail-container">
      <h2>User Details</h2>
      <img
        src={user.profileImg || "https://via.placeholder.com/150"}
        alt={user.fullName || "Profile Image"}
        className="profile-img-large"
      />
      <div className="user-info">
        {fieldsToShow.map(({ label, value }) => (
          <p key={label}>
            <strong>{label}:</strong> {value || "N/A"}
          </p>
        ))}
      </div>
      <div className="buttons">
        {/* Update button removed */}
        {/* Show Delete button only if logged in user is the same */}
        {auth && auth.user.id === user.id && (
          <button onClick={handleDelete} className="delete-btn">
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
