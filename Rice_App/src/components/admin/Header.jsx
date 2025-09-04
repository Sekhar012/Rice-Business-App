
import React, { useState, useEffect } from "react";
import { FaUserCircle, FaCog, FaQuestionCircle, FaSignOutAlt, FaSearch } from "react-icons/fa";

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setCurrentTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleOptionClick = (option) => {
    alert(`${option} clicked`);
    setDropdownOpen(false);
  };

  const menuOptions = [
    { label: "Profile", icon: <FaUserCircle color="#333" /> },
    { label: "Settings", icon: <FaCog color="#333" /> },
    { label: "Help Center", icon: <FaQuestionCircle color="#333" /> },
    { label: "Logout", icon: <FaSignOutAlt color="red" />, color: "red" },
  ];

  const styles = {
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 32px",
      background: "linear-gradient(to right, #f5f7fa, #c3cfe2)",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      fontFamily: "Segoe UI, sans-serif",
    },
    logo: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#1565C0",
    },
    searchWrapper: {
      position: "relative",
    },
    searchInput: {
      padding: "10px 16px 10px 36px",
      width: "350px",
      border: "1px solid #ccc",
      borderRadius: "6px",
      fontSize: "14px",
      outline: "none",
    },
    searchIcon: {
      position: "absolute",
      left: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#999",
    },
    rightSection: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    clock: {
      fontSize: "15px",
      color: "#333",
      fontWeight: 500,
    },
    profileWrapper: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      cursor: "pointer",
    },
    profileName: {
      marginRight: "10px",
      fontWeight: 600,
      color: "#333",
    },
    profileImage: {
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #90CAF9",
      transition: "transform 0.3s",
    },
    dropdown: {
      position: "absolute",
      top: "52px",
      right: "0",
      backgroundColor: "#fff",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      borderRadius: "10px",
      overflow: "hidden",
      zIndex: 999,
      minWidth: "180px",
      animation: "fadeIn 0.3s ease-in-out",
    },
    dropdownItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 18px",
      borderBottom: "1px solid #eee",
      fontSize: "14px",
      cursor: "pointer",
      transition: "background 0.2s",
    },
  };

  return (
    <div style={styles.header}>
      {/* Logo */}
      <div style={styles.logo}>RiceWala</div>

      {/* Search */}
      <div style={styles.searchWrapper}>
        <FaSearch style={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search by Store ID, Email, Keyword"
          style={styles.searchInput}
        />
      </div>

      {/* Clock and Profile */}
      <div style={styles.rightSection}>
        <div style={styles.clock}>{currentTime}</div>

        <div style={styles.profileWrapper} onClick={toggleDropdown}>
          <span style={styles.profileName}>Rajasekhar</span>
          <img
            src="./src/assets/admin_pic.jpeg" 
            alt="Rajasekhar"
            style={styles.profileImage}
          />

          {dropdownOpen && (
            <div style={styles.dropdown}>
              {menuOptions.map((item) => (
                <div
                  key={item.label}
                  style={{
                    ...styles.dropdownItem,
                    color: item.color || "#333",
                  }}
                  onClick={() => handleOptionClick(item.label)}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f9f9f9")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;

