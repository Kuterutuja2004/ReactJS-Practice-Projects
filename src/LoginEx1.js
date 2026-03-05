import { useState } from "react";
import "./Style1.css";
import { Link, useNavigate } from "react-router-dom";

function LoginEx1() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "password123") {
      setError("");
      navigate("/home", { state: { message: "Login Successful!" } });
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <div className="title">Login Form</div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Email or Phone</label>
          <input
            type="text"
            id="username"
            placeholder="Email or Phone"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <div className="error">{error}</div>}

        <div className="login-btn">
          <button type="submit">LOGIN</button>
        </div>

        <div className="signup">
          Not a Member?{""}
          <a href="/SignUp" onClick={(e) => e.preventDefault()}>
            SignUp
          </a>
        </div>
      </form>
    </div>
  );
}

export default LoginEx1;
