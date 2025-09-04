import React from 'react';
import { useState, useRef } from 'react';
import { FaCamera, FaSignOutAlt, FaUserEdit } from 'react-icons/fa';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Raja Sekhar',
    email: 'rajasekhar@gmail.com',
    password: '',
    role: 'User',
    profilePic: '',
  });

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = () => {
    alert('Profile updated!');
    console.log(user);
  };

  const handleLogout = () => {
    alert('Logged out!');
  };

  const handleCameraClick = () => {
    fileInputRef.current.click(); // Open file dialog
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser((prev) => ({ ...prev, profilePic: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitial = (name) => name.charAt(0).toUpperCase();

  return (
    <div style={styles.page}>
      <div style={styles.profileCard}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <div style={styles.avatarWrapper}>
            {user.profilePic ? (
              <img src={user.profilePic} alt="Profile" style={styles.avatar} />
            ) : (
              <div style={styles.initialAvatar}>{getInitial(user.name)}</div>
            )}
            <div style={styles.cameraIcon} onClick={handleCameraClick}>
              <FaCamera />
            </div>
            {/* Hidden File Input */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
          </div>
          <h2 style={styles.userName}>{user.name}</h2>
          <p style={styles.userRole}>{user.role}</p>
          <button style={styles.logoutButton} onClick={handleLogout}>
            <FaSignOutAlt /> Log Out
          </button>
        </div>

        {/* Right Panel */}
        <div style={styles.rightPanel}>
          <h3 style={styles.sectionTitle}><FaUserEdit /> Edit Profile</h3>
          <label>Username</label>
          <input name="name" value={user.name} onChange={handleChange} style={styles.input} />

          <label>Email</label>
          <input name="email" value={user.email} onChange={handleChange} style={styles.input} />

          <label>Password</label>
          <input name="password" type="password" value={user.password} onChange={handleChange} style={styles.input} />

          <label>Role</label>
          <input name="role" value={user.role} onChange={handleChange} style={styles.input} />

          <button style={styles.updateButton} onClick={handleUpdate}>
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  /* same as previous styles */
  page: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e2f6ec, #d7f7e4, #aef1cb)',
    fontFamily: 'Poppins, Arial, sans-serif',
    padding: '20px',
  },
  profileCard: {
    display: 'flex',
    maxWidth: '900px',
    width: '100%',
    background: '#fff',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  leftPanel: {
    flex: '1',
    background: 'linear-gradient(135deg, #0a7f4f, #0da85a)',
    color: '#fff',
    textAlign: 'center',
    padding: '2rem 1.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    width: '140px',
    height: '140px',
    marginBottom: '1rem',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '4px solid #fff',
  },
  initialAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    backgroundColor: '#fff',
    color: '#0a7f4f',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '50px',
    fontWeight: 'bold',
    border: '4px solid #fff',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: '10px',
    right: '10px',
    backgroundColor: '#0da85a',
    color: '#fff',
    borderRadius: '50%',
    padding: '0.5rem',
    fontSize: '14px',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
  },
  userName: { fontSize: '1.6rem', fontWeight: '600', marginBottom: '0.2rem' },
  userRole: { fontSize: '1rem', opacity: 0.9, marginBottom: '1rem' },
  logoutButton: {
    backgroundColor: '#fff',
    color: '#0a7f4f',
    border: 'none',
    padding: '0.6rem 1.5rem',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: '0.3s',
  },
  rightPanel: { flex: '2', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' },
  sectionTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#0a7f4f',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  input: {
    padding: '0.6rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '1rem',
  },
  updateButton: {
    marginTop: '1rem',
    alignSelf: 'flex-end',
    padding: '0.6rem 1.5rem',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    backgroundColor: '#0a7f4f',
    color: '#fff',
    fontWeight: '600',
    boxShadow: '0 3px 6px rgba(0,0,0,0.2)',
  },
};

export default Profile;
