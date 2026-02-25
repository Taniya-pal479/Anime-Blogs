import { Link, useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { BaseUrl } from "../services/Endpoint";
import { RemoveUser } from "../redux/AuthSlice"; // Logout action

function Navbar({ toggleSidebar }) {
  // toggleSidebar prop sidebar open karne ke liye
  const [open, setOpen] = useState(false);
  const user = useSelector((state) => state.auth?.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dropRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleDrop = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleDrop);
    return () => document.removeEventListener("mousedown", handleDrop);
  }, []);

  const handleLogout = () => {
    dispatch(RemoveUser());
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav>
      {/* Mobile Menu Icon (Hamburger) */}
      <div className="menu-icon" onClick={toggleSidebar}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="logo-section">
        <Link to="/" style={{ textDecoration: "none" }}>
          <h2 style={{ color: "red", fontStyle: "italic" }}>Burogu</h2>
        </Link>
        <p className="jp-text">ブログ</p>
      </div>

      <div ref={dropRef} className="profile">
        {user ? (
          <div
            className="avatar-wrapper"
            onClick={() => setOpen((prev) => !prev)}
          >
            <img
              src={
                user.profile
                  ? `${BaseUrl}/Images/${user.profile}`
                  : "/default-avatar.png"
              }
              alt="User"
            />
          </div>
        ) : (
          <Link to="/login">
            <button className="loginBtn">Sign in</button>
          </Link>
        )}

        {open && user && (
          <div className="dropdown">
            <div className="user-info">
              <p className="user-name">{user.name}</p>
              <hr
                className="red-line-hr"
                style={{ width: "100%", margin: "5px 0" }}
              />
            </div>
            {user.role === "Admin" && (
              <Link to="/dashboard" onClick={() => setOpen(false)}>
                <p>Dashboard</p>
              </Link>
            )}
            <Link to="/profile" onClick={() => setOpen(false)}>
              <p>Profile</p>
            </Link>
            <p className="logout-text" onClick={handleLogout}>
              Sign out
            </p>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
