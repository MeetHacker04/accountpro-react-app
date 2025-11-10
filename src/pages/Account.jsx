import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [form, setForm] = useState(user);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(form));
    alert("Account updated!");
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My Account</h2>
      <form className="mx-auto col-md-6" onSubmit={handleUpdate}>
        <input className="form-control mb-3" name="name" value={form.name} onChange={handleChange} />
        <input className="form-control mb-3" name="email" value={form.email} onChange={handleChange} />
        <input className="form-control mb-3" type="password" name="password" value={form.password} onChange={handleChange} />
        <button className="btn btn-primary w-100 mb-3">Update</button>
        <button className="btn btn-danger w-100" type="button" onClick={logout}>Logout</button>
      </form>
    </div>
  );
};

export default Account;
