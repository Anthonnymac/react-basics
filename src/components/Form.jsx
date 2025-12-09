import { LogIn } from "lucide-react";
import React, { useEffect } from "react";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export function Form() {
  const [formData, setFormData] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    document.title = formData ? "Sign Up" : "Log In";
  }, [formData]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    if (name.trim().length === 0 && formData) {
      toast.error("Name is required");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    toast.success(formData ? "Account created!" : "Logged in!");
  };

  return (
    <>
      <div className="form-container">
        <form className="form-card" onSubmit={handleSubmit}>
          <h1 className="form-title">{formData ? "Create Account" : "Welcome Back"}</h1>
          <p className="form-sub">
            {formData ? "Sign up to get started" : "Login to continue"}
          </p>

          <input
            type="email"
            placeholder="Email Address"
            onChange={(event) => setEmail(event.target.value)}
          />

          {formData && (
            <input
              type="text"
              placeholder="Full Name"
              onChange={(event) => setName(event.target.value)}
            />
          )}

          <input
            type="password"
            placeholder="Password"
            onChange={(event) => setPassword(event.target.value)}
          />

          <button type="submit" className="submit-btn">
            {formData ? "Create Account" : "Login"}
          </button>

          <p className="toggle-text">
            {formData ? "Already have an account? " : "Don't have an account? "}
            <span
              className="toggle-link"
              onClick={() => setFormData(!formData)}
            >
              {formData ? "Login" : "Sign Up"}
            </span>
          </p>
        </form>
      </div>

      <Toaster />
    </>
  );
}
