// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../Styles/Home.css";

// export default function Home() {
//   const navigate = useNavigate();
//   const auth = JSON.parse(localStorage.getItem("auth"));

//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     if (!auth || !auth.loggedIn) {
//       navigate("/");
//       return;
//     }
//     // Fetch all users on mount
//     fetch("http://localhost:5000/users")
//       .then((res) => res.json())
//       .then((data) => setUsers(data))
//       .catch((err) => console.error("Error fetching users:", err));
//   }, [auth, navigate]);

//   const logout = () => {
//     localStorage.removeItem("auth");
//     navigate("/");
//   };

//   if (!auth || !auth.loggedIn) return null;

//   const loggedInUser = auth.user;

//   return (
//     <div className="home-container">
//       <div className="logged-in-user-card">
//         <h2>Welcome, {loggedInUser.username}</h2>
//         <img
//           src={loggedInUser.profileImg || "https://via.placeholder.com/100"}
//           alt="Profile"
//           className="profile-img"
//         />
//         <p><strong>ID:</strong> {loggedInUser.id}</p>
//         <p><strong>Current Status:</strong> {loggedInUser.currentStatus || "N/A"}</p>
//         <button onClick={logout} className="logout-btn">Logout</button>
//       </div>

//       {/* <h3>All Registered Users</h3> */}
//     <div className="users-list">
//   {users.map((user) => (
//     <div
//       key={user.id}
//       className="user-card"
//       onClick={() => navigate(`/user/${user.id}`)}
//       style={{ cursor: "pointer" }}
//       title="View Details"
//     >
//       <img
//         src={user.profileImg || "https://via.placeholder.com/80"}
//         alt={user.fullName || user.username}
//         className="profile-img"
//       />
//       <p><strong>Full Name:</strong> {user.fullName || "N/A"}</p>
//       <p><strong>Education:</strong> {user.education || "N/A"}</p>
//       <p><strong>Status:</strong> {user.currentStatus || "N/A"}</p>
//     </div>
//   ))}
// </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Home.css";
import Navbar from "../Components/Navbar";

export default function Home() {
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth"));

  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!auth || !auth.loggedIn) {
      navigate("/");
      return;
    }
    fetchUsers();
  }, [auth, navigate]);

  const fetchUsers = () => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  };

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  if (!auth || !auth.loggedIn) return null;

  const loggedInUser = auth.user;

  return (
    <>
     <Navbar />
     <div className="home-container">
      <div className="users-list">
        {users.map((user) => (
          <div
            key={user.id}
            className="user-card"
            onClick={() => navigate(`/user/${user.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={user.profileImg || "https://via.placeholder.com/80"}
              alt={user.fullName || user.username}
              className="profile-img"
            />
            <p>
              <strong>Full Name:</strong> {user.fullName || "N/A"}
            </p>
            <p>
              <strong>Education:</strong> {user.education || "N/A"}
            </p>
            <p>
              <strong>Status:</strong> {user.currentStatus || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
    </>
     );
}
    
      {/* <div className="logged-in-user-card">
        <h2>Welcome, {loggedInUser.username}</h2>
        <img
          src={loggedInUser.profileImg || "https://via.placeholder.com/100"}
          alt="Profile"
          className="profile-img"
        />
        <p>
          <strong>ID:</strong> {loggedInUser.id}
        </p>
        <p>
          <strong>Current Status:</strong> {loggedInUser.currentStatus || "N/A"}
        </p>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div> */}

     
 

