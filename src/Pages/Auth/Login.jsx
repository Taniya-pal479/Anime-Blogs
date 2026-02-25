import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { SetUsers } from "../../redux/AuthSlice";
import { useLoginUserMutation } from "../../services/apiSlice"; // Hook import karein

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [value, setValue] = useState({ email: "", password: "" });

  // RTK Query Mutation Hook
  const [loginUser, { isLoading, error }] = useLoginUserMutation();

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // .unwrap() use karne se direct response milta hai ya error throw hota hai
      const res = await loginUser(value).unwrap();

      if (res.success) {
        // Token aur User dono save ho jayenge (Slice handle karega)
        dispatch(SetUsers({ user: res.user, token: res.token }));
        navigate("/");
      }
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  return (
    <div className="LoginCon">
      <div className="LoginPage">
        {/* ... Image section ... */}
        <form onSubmit={handleSubmit} className="loginInput">
          <h2 style={{ color: "red" }}>Log In</h2>
          {/* Error message dikhane ke liye */}
          {error && (
            <p style={{ color: "yellow" }}>
              {error.data?.message || "Invalid Credentials"}
            </p>
          )}

          <input
            onChange={handleChange}
            value={value.email}
            type="email"
            placeholder="Email"
            name="email"
            required
          />
          <input
            onChange={handleChange}
            value={value.password}
            type="password"
            placeholder="Password"
            name="password"
            required
          />

          <button type="submit" className="login" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>

          <Link
            to={"/register"}
            style={{ display: "block", color: "red", marginTop: "10px" }}
          >
            Create new account
          </Link>
        </form>
      </div>
    </div>
  );
}
