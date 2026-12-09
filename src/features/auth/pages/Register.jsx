import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import "../auth.form.scss";

const Register = () => {
 
  const navigate = useNavigate();
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const {loading,handleRegister}=useAuth()

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      await toast.promise(handleRegister({ username, email, password }), {
        pending: "Creating your account...",
        success: "Account created successfully!",
        error: "Registration failed. Please try again.",
      });
      navigate("/");
    } catch {
      return;
    }
  };
  if (loading) {
    return (
      <main className="auth-page">
        <h1>Loading...</h1>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <div className="form-container">
        <header className="auth-heading">
          <h1>
            Welcome to <span>AI Resume Generator</span>
          </h1>
          <p>Create an account and start preparing for your next opportunity.</p>
        </header>
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input onChange={(e)=>{setUsername(e.target.value)}}
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input onChange={(e)=>{setEmail(e.target.value)}}
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input onChange={(e)=>{setPassword(e.target.value)}}
              type="password"
              id="password"
              name="password"
              placeholder="Enter password"
            />
          </div>
          <button className="button primary-button">Register</button>
        </form>
        <p>
          Already have an account? 
          <Link to="/login" styles={{ textDecoration: "underline" }}> 
             Login
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
