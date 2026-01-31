import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [activeTab, setActiveTab] = useState("user"); // "user" or "other"
  const [isRegister, setIsRegister] = useState(false); // Toggle between login/register in user section
  
  // User section states
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userConfirmPassword, setUserConfirmPassword] = useState("");
  const [userName, setUserName] = useState("");

  // Other roles section states
  const [otherEmail, setOtherEmail] = useState("");
  const [otherPassword, setOtherPassword] = useState("");
  const [role, setRole] = useState("agent");

  const navigate = useNavigate();

  // 🔹 User Register Handler
  const handleUserRegister = (e) => {
    e.preventDefault();

    if (userPassword !== userConfirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!userName || !userEmail || !userPassword) {
      alert("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user already exists
    if (users.find((u) => u.email === userEmail)) {
      alert("Email already registered");
      return;
    }

    // Add new user
    const newUser = {
      name: userName,
      email: userEmail,
      password: userPassword,
      role: "user",
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! Please login.");
    setIsRegister(false);
    setUserEmail("");
    setUserPassword("");
    setUserConfirmPassword("");
    setUserName("");
  };

  // 🔹 User Login Handler
  const handleUserLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) => u.email === userEmail && u.password === userPassword && u.role === "user"
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(foundUser));
    navigate("/user");
  };

  // 🔹 Other Roles Login Handler
  const handleOtherLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) => u.email === otherEmail && u.password === otherPassword && u.role === role
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(foundUser));

    if (foundUser.role === "agent") {
      navigate("/agent");
    } else if (foundUser.role === "admin") {
      navigate("/admin");
    } else if (foundUser.role === "superadmin") {
      navigate("/superadmin");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Helpdesk Portal</h2>

        {/* 🔹 Tabs for User and Other Roles */}
        <div className="login-tabs">
          <button
            type="button"
            className={`tab ${activeTab === "user" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("user");
              setIsRegister(false);
              setUserEmail("");
              setUserPassword("");
            }}
          >
            User Login & Register
          </button>
          <button
            type="button"
            className={`tab ${activeTab === "other" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("other");
              setOtherEmail("");
              setOtherPassword("");
            }}
          >
            Other Roles
          </button>
        </div>

        {/* 🔹 USER SECTION - Login & Register */}
        {activeTab === "user" && (
          <div className="tab-content">
            {/* Register Form */}
            {isRegister ? (
              <form onSubmit={handleUserRegister}>
                <h3>User Registration</h3>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email ID"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={userConfirmPassword}
                  onChange={(e) => setUserConfirmPassword(e.target.value)}
                  required
                />
                <button type="submit" className="login-btn">
                  Register
                </button>
                <p className="toggle-text">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsRegister(false)}
                    className="toggle-link"
                  >
                    Login
                  </button>
                </p>
              </form>
            ) : (
              /* Login Form */
              <form onSubmit={handleUserLogin}>
                <h3>User Login</h3>
                <input
                  type="email"
                  placeholder="Email ID"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  required
                />
                <div className="options">
                  <label className="remember">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="/forgot-password" className="forgot">
                    Forgot Password?
                  </a>
                </div>
                <button type="submit" className="login-btn">
                  Login
                </button>
                <p className="toggle-text">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsRegister(true)}
                    className="toggle-link"
                  >
                    Register here
                  </button>
                </p>
              </form>
            )}
          </div>
        )}

        {/* 🔹 OTHER ROLES SECTION */}
        {activeTab === "other" && (
          <div className="tab-content">
            <form onSubmit={handleOtherLogin}>
              <h3>Staff Login</h3>
              <div className="role-selector">
                <label htmlFor="role">Select Role:</label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                >
                  <option value="agent">Agent</option>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>
              <input
                type="email"
                placeholder="Email ID"
                value={otherEmail}
                onChange={(e) => setOtherEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={otherPassword}
                onChange={(e) => setOtherPassword(e.target.value)}
                required
              />
              <div className="options">
                <label className="remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="/forgot-password" className="forgot">
                  Forgot Password?
                </a>
              </div>
              <button type="submit" className="login-btn">
                Login
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}