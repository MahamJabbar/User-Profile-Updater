import { useEffect, useState } from "react";
import Notification from "./Notification";

export default function UserProfile() {
  const [userData, setUserData] = useState({ username: '', email: '', bio: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [formErrors, setFormErrors] = useState({ username: '', email: '', bio: '' });

  useEffect(() => {
    const savedUserData = localStorage.getItem("userProfileData");
    if (savedUserData) {
      try {
        setUserData(JSON.parse(savedUserData));
      } catch (error) {
        console.error("Error parsing saved user data:", error);
      }
    }
  }, []);

  const validateForm = () => {
    let valid = true;
    const errors = { username: '', email: '', bio: '' };

    if (!userData.username.trim()) {
      errors.username = 'Username is required';
      valid = false;
    } else if (userData.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
      valid = false;
    }

    if (!userData.email.trim()) {
      errors.email = 'Email is required';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
      errors.email = 'Please enter a valid email address';
      valid = false;
    }

    if (userData.bio.length > 200) {
      errors.bio = 'Bio must be 200 characters or less';
      valid = false;
    }

    setFormErrors(errors);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
    setFormErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      localStorage.setItem('userProfileData', JSON.stringify(userData));
      setSaveStatus('success');
      setIsEditing(false);
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      console.error('Error saving to localStorage:', err);
      setSaveStatus('error');
    }
  };

  const enableEditing = () => {
    setIsEditing(true);
    setSaveStatus(null);
  };

  return (
    <>
      {saveStatus === 'success' && (
        <Notification type="success" message="Profile updated successfully!" />
      )}

      {saveStatus === 'error' && (
        <Notification type="error" message="Error saving profile." />
      )}

      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Username</label>
            <input
              type="text"
              name="username"
              value={userData.username}
              onChange={handleChange}
              className="w-full px-3 py-2 text-indigo-900 rounded border focus:outline-none"
              placeholder="Enter username"
            />
            {formErrors.username && <p className="text-sm text-red-500 mt-1">{formErrors.username}</p>}
          </div>

          <div>
            <label className="block mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={userData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 text-indigo-900 rounded border focus:outline-none"
              placeholder="Enter email"
            />
            {formErrors.email && <p className="text-sm text-red-500 mt-1">{formErrors.email}</p>}
          </div>

          <div>
            <label className="block mb-1">Bio ({200 - userData.bio.length} left)</label>
            <textarea
              name="bio"
              rows="3"
              value={userData.bio}
              onChange={handleChange}
              className="w-full px-3 py-2 text-indigo-900 rounded border focus:outline-none"
              placeholder="Write about yourself"
            />
            {formErrors.bio && <p className="text-sm text-red-500 mt-1">{formErrors.bio}</p>}
          </div>

          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-blue-900 text-white py-2 rounded hover:bg-blue-800">
              Save
            </button>
            <button type="button" onClick={() => setIsEditing(false)} className="flex-1 bg-gray-200 text-indigo-900 py-2 rounded hover:bg-gray-300">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3">
          <div>
            <p className="text-sm font-semibold">Username</p>
            <p>{userData.username || 'Not set'}</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Email</p>
            <p>{userData.email || 'Not set'}</p>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-semibold">Bio</p>
              <p className="whitespace-pre-line">{userData.bio || 'No bio provided'}</p>
            </div>
            {!isEditing && (
              <button
                onClick={enableEditing}
                className="px-4 py-2 bg-indigo-900 text-white rounded hover:bg-indigo-800">
                Edit Profile
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
