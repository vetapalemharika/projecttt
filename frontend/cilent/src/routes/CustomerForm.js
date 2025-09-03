import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "../hooks/useForm";
import { createCustomer } from "../services/customerApi";

function CustomerForm() {
  const navigate = useNavigate();
  const { values, handleChange, reset } = useForm({
    first_name: "",
    last_name: "",
    phone: "",
    email: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCustomer(values);
    reset();
    navigate("/");
  };

  return (
    <div>
      <h2>Create New Customer</h2>
      <form onSubmit={handleSubmit}>
        <input name="first_name" placeholder="First Name" value={values.first_name} onChange={handleChange} required />
        <input name="last_name" placeholder="Last Name" value={values.last_name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={values.phone} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={values.email} onChange={handleChange} />
        <button type="submit" className="btn btn-success">Save</button>
      </form>
    </div>
  );
}

export default CustomerForm;
