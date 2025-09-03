import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCustomers, deleteCustomer } from "../services/customerApi";
import Pagination from "../components/Pagination";
import SearchFilters from "../components/SearchFilters";

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadCustomers();
  }, [filters, page]);

  const loadCustomers = async () => {
    const data = await getCustomers(filters);
    setCustomers(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      await deleteCustomer(id);
      loadCustomers();
    }
  };

  return (
    <div>
      <h2>Customer List</h2>
      <SearchFilters onSearch={setFilters} onClear={() => setFilters({})} />
      <Link to="/customers/new" className="btn btn-primary">+ Add Customer</Link>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Phone</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.first_name} {c.last_name}</td>
              <td>{c.phone}</td>
              <td>
                <Link to={`/customers/${c.id}`} className="btn btn-info">View</Link>
                <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination page={page} onPageChange={setPage} />
    </div>
  );
}

export default CustomerList;
