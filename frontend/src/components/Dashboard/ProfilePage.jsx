import React, { useState } from "react";
import { changePassword } from "../../services/api"; // Add this import

// Helper to get/set user profile in localStorage
function getProfile(email) {
  try {
    return JSON.parse(localStorage.getItem(`profile_${email}`)) || {};
  } catch {
    return {};
  }
}
function setProfile(email, data) {
  localStorage.setItem(`profile_${email}`, JSON.stringify(data));
}

export default function ProfilePage({ userName, setUserName }) {
  const email = localStorage.getItem("email") || "";
  const profile = getProfile(email);

  const [name, setName] = useState(profile.name || userName || "");
  const [profilePhoto, setProfilePhoto] = useState(profile.profilePhoto || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");

  // Handle profile photo upload
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setProfilePhoto(ev.target.result);
      setProfile(email, { ...getProfile(email), profilePhoto: ev.target.result, name });
    };
    reader.readAsDataURL(file);
  };

  // Delete profile photo
  const handleDeletePhoto = () => {
    setProfilePhoto("");
    setProfile(email, { ...getProfile(email), profilePhoto: "", name });
    setMsg("Profile photo removed.");
  };

  // Save name locally (and ideally send to backend)
  const handleSaveName = (e) => {
    e.preventDefault();
    setProfile(email, { ...getProfile(email), name, profilePhoto });
    setMsg("Name updated!");
    setUserName(name); // <-- Update Dashboard's name state
  };

  // Change password (ideally send to backend)
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setMsg("Password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setMsg("Passwords do not match.");
      return;
    }
    try {
      const res = await changePassword(email, newPassword);
      if (res.data.success) {
        setMsg("Password changed successfully!");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setMsg("Failed to change password.");
      }
    } catch (err) {
      setMsg(err.response?.data?.error || "Failed to change password.");
    }
  };

  return (
    <div style={{
      maxWidth: 500,
      margin: "0 auto",
      background: "#23272f",
      borderRadius: 16,
      padding: "36px 32px 32px 32px",
      boxShadow: "0 2px 12px #00000022",
      color: "#fff",
      position: "relative"
    }}>
      <h2 style={{ color: "#00bcd4", marginBottom: 18 }}>Your Profile</h2>
      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <label htmlFor="profile-photo-upload" style={{ cursor: "pointer" }}>
          {profilePhoto ? (
            <img
              src={profilePhoto}
              alt="Profile"
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #00bcd4",
                marginBottom: 8
              }}
            />
          ) : (
            <div style={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              background: "#181c23",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              color: "#00bcd4",
              border: "3px solid #00bcd4",
              marginBottom: 8
            }}>
              <span role="img" aria-label="user">👤</span>
            </div>
          )}
        </label>
        <input
          id="profile-photo-upload"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handlePhotoChange}
        />
        <div style={{ color: "#b0bec5", fontSize: 15, marginTop: 6 }}>
          Click photo to change
        </div>
        {profilePhoto && (
          <button
            type="button"
            onClick={handleDeletePhoto}
            style={{
              marginTop: 10,
              background: "#f44336",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "6px 18px",
              fontWeight: 500,
              fontSize: 14,
              cursor: "pointer",
              minWidth: 0,
              display: "inline-block",
              width: "120px", // <-- Make button small width
              transition: "transform 0.18s cubic-bezier(.4,2,.6,1), box-shadow 0.18s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-7px) scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform = "none"}
            onFocus={e => e.currentTarget.style.transform = "translateY(-7px) scale(1.04)"}
            onBlur={e => e.currentTarget.style.transform = "none"}
          >
            Delete Photo
          </button>
        )}
      </div>
      <form onSubmit={handleSaveName} style={{ marginBottom: 18 }}>
        <label style={{ color: "#b0bec5", fontSize: 15 }}>Name:</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ marginBottom: 10 }}
          required
        />
        <label style={{ color: "#b0bec5", fontSize: 15 }}>Email:</label>
        <input
          value={email}
          disabled
          style={{ marginBottom: 10, background: "#181c23", color: "#bbb" }}
        />
        <button
          type="submit"
          style={{
            background: "#00bcd4",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 28px",
            fontWeight: 500,
            fontSize: 15,
            marginTop: 10,
            cursor: "pointer",
            width: "auto",
            minWidth: 0,
            display: "inline-block",
            transition: "transform 0.18s cubic-bezier(.4,2,.6,1), box-shadow 0.18s"
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-7px) scale(1.04)"}
          onMouseLeave={e => e.currentTarget.style.transform = "none"}
          onFocus={e => e.currentTarget.style.transform = "translateY(-7px) scale(1.04)"}
          onBlur={e => e.currentTarget.style.transform = "none"}
        >
          Save Name
        </button>
      </form>
      <form onSubmit={handleChangePassword} style={{ marginBottom: 18 }}>
        <label style={{ color: "#b0bec5", fontSize: 15 }}>Change Password:</label>
        <input
          type="password"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          placeholder="New password"
          style={{ marginBottom: 10 }}
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          placeholder="Confirm password"
          style={{ marginBottom: 10 }}
        />
        <button
          type="submit"
          style={{
            background: "#00bcd4",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 28px",
            fontWeight: 500,
            fontSize: 15,
            marginTop: 10,
            cursor: "pointer",
            width: "auto",
            minWidth: 0,
            display: "inline-block",
            transition: "transform 0.18s cubic-bezier(.4,2,.6,1), box-shadow 0.18s"
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-7px) scale(1.04)"}
          onMouseLeave={e => e.currentTarget.style.transform = "none"}
          onFocus={e => e.currentTarget.style.transform = "translateY(-7px) scale(1.04)"}
          onBlur={e => e.currentTarget.style.transform = "none"}
        >
          Change Password
        </button>
      </form>
      {msg && <div style={{ color: "#4caf50", marginTop: 10 }}>{msg}</div>}
    </div>
  );
}