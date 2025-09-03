import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCustomer } from "../services/customerApi";

function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    getCustomer(id).then(setCustomer);
  }, [id]);

  if (!customer) return <p>Loading...</p>;

  return (
    <div>
      <h2>Customer Details</h2>
      <p><b>ID:</b> {customer.id}</p>
      <p><b>Name:</b> {customer.first_name} {customer.last_name}</p>
      <p><b>Phone:</b> {customer.phone}</p>
      <p><b>Email:</b> {customer.email}</p>
      <Link to={`/customers/${id}/addresses`} className="btn btn-primary">View Addresses</Link>
    </div>
  );
}

export default CustomerDetails;
