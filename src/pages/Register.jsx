import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../utils/auth";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return alert("All fields required!");
    registerUser(form);
    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Create Account</h2>
      <form className="mx-auto col-md-6" onSubmit={handleSubmit}>
        <input className="form-control mb-3" name="name" placeholder="Full Name" onChange={handleChange} />
        <input className="form-control mb-3" name="email" placeholder="Email" onChange={handleChange} />
        <input className="form-control mb-3" type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button className="btn btn-primary w-100">Register</button>
      </form>
    </div>
  );
};

export default Register;
