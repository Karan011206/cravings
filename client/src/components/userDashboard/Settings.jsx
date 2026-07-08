import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../config/api.config.js";
import toast from "react-hot-toast";

const Settings = () => {
  const { user, setUser } = useAuth();

  const [isEditable, setIsEditable] = useState(false);
  const [tempUser, setTempUser] = useState(user);
  const [photoFile, setPhotoFile] = useState(null); // the actual File to upload
  const [photoPreview, setPhotoPreview] = useState(user?.photo || ""); // local preview url

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTempUser((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Basic client-side validation (mirrors the server-side rules)
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG or WEBP images are allowed");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }

    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file)); // instant preview
  };

  const handleSave = async () => {
    setIsEditable(false);

    // Use FormData so we can send the image file alongside the text fields
    const formData = new FormData();
    formData.append("email", tempUser.email.toLowerCase());
    formData.append("fullName", tempUser.fullName);
    formData.append("phone", tempUser.phone);
    if (photoFile) {
      formData.append("photo", photoFile);
    }

    try {
      const res = await api.put("/user/edit-profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUser(res.data.data);
      setPhotoFile(null);
      setPhotoPreview(res.data.data.photo);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response.status + " | " + error.response?.data?.message ||
          error.message,
      );
    }
  };
  return (
    <>
      <div className="w-24 h-24 rounded-full overflow-hidden relative">
        <img
          src={photoPreview}
          alt="Profile"
          className="w-full h-full object-cover"
        />
        {isEditable === true && (
          <label
            htmlFor="photo-upload"
            className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-xs cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
          >
            Change
            <input
              id="photo-upload"
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </label>
        )}
      </div>
      {isEditable === true ? (
        <>
          <div className="grid w-sm gap-3">
            <input
              type="text"
              name="fullName"
              value={tempUser.fullName}
              className="border p-2"
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              value={tempUser.email}
              className="border p-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
              disabled
            />
            <input
              type="number"
              name="phone"
              value={tempUser.phone}
              className="border p-2"
              onChange={handleChange}
            />
          </div>
        </>
      ) : (
        <>
          <div>
            <div>{user.fullName}</div>
            <div>{user.email}</div>
            <div>{user.phone}</div>
          </div>
        </>
      )}

      {isEditable === true ? (
        <>
          <button
            onClick={() => {
              setIsEditable(false);
              setTempUser(user);
              setPhotoFile(null);
              setPhotoPreview(user.photo);
            }}
            className="border p-3 "
          >
            Cancel
          </button>
          <button onClick={handleSave} className="border p-3 ">
            Save
          </button>
        </>
      ) : (
        <button onClick={() => setIsEditable(true)} className="border p-3 ">
          Edit
        </button>
      )}
    </>
  );
};

export default Settings;
