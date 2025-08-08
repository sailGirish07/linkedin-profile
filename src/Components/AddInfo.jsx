import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../Styles/AddInfo.css";

export default function AddInfo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [about, setAbout] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [currentStatus, setCurrentStatus] = useState("");  // New state
  const [profileImg, setProfileImg] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  const convertToBase64 = (file, callback) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => callback(reader.result);
    reader.onerror = (err) => console.error("File conversion error", err);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      convertToBase64(file, (base64) => setProfileImg(base64));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      convertToBase64(file, (base64) =>
        setUploadedFile({
          name: file.name,
          type: file.type,
          data: base64
        })
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedInfo = {
      fullName,
      about,
      education,
      skills,
      hobbies,
      currentStatus,  // Include new field in update
      profileImg,
      uploadedFile
    };

    await fetch(`http://localhost:5000/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedInfo)
    });

    alert("Information added successfully! Please log in.");
    navigate("/");
  };

  return (
    <div className="add-info-container">
      <h2>Add Your Information</h2>
      <form className="add-info-form" onSubmit={handleSubmit}>
        <label>Profile Image:</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {profileImg && <img src={profileImg} alt="Preview" className="preview-img" />}

        <label>Full Name:</label>
        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />

        <label>About:</label>
        <textarea value={about} onChange={(e) => setAbout(e.target.value)} />

        <label>Education:</label>
        <input type="text" value={education} onChange={(e) => setEducation(e.target.value)} />

        <label>Skills:</label>
        <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} />

        <label>Hobbies:</label>
        <input type="text" value={hobbies} onChange={(e) => setHobbies(e.target.value)} />

        <label>Current Status:</label> {/* New field */}
        <input type="text" value={currentStatus} onChange={(e) => setCurrentStatus(e.target.value)} />

        <label>Upload File:</label>
        <input type="file" onChange={handleFileChange} />

        <button type="submit">Save Info</button>
      </form>
    </div>
  );
}
