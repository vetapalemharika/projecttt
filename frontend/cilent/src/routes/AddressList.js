import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAddresses, addAddress } from "../services/customerApi";
import { useForm } from "../hooks/useForm";

function AddressList() {
  const { id } = useParams();
  const [addresses, setAddresses] = useState([]);
  const { values, handleChange, reset } = useForm({
    address_line: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    const data = await getAddresses(id);
    setAddresses(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addAddress(id, values);
    reset();
    loadAddresses();
  };

  return (
    <div>
      <h2>Addresses</h2>
      <ul>
        {addresses.map((a) => (
          <li key={a.id}>
            {a.address_line}, {a.city}, {a.state} - {a.pincode}
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="address_line" placeholder="Address Line" value={values.address_line} onChange={handleChange} required />
        <input name="city" placeholder="City" value={values.city} onChange={handleChange} required />
        <input name="state" placeholder="State" value={values.state} onChange={handleChange} required />
        <input name="pincode" placeholder="Pincode" value={values.pincode} onChange={handleChange} required />
        <button type="submit" className="btn btn-success">Add Address</button>
      </form>
    </div>
  );
}

export default AddressList;
