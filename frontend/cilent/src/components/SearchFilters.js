import React, { useState } from "react";

function SearchFilters({ onSearch, onClear }) {
  const [filters, setFilters] = useState({ city: "", state: "", pincode: "" });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <div className="filters">
      <input name="city" placeholder="City" value={filters.city} onChange={handleChange} />
      <input name="state" placeholder="State" value={filters.state} onChange={handleChange} />
      <input name="pincode" placeholder="Pincode" value={filters.pincode} onChange={handleChange} />
      <button onClick={handleSearch}>Search</button>
      <button onClick={onClear}>Clear</button>
    </div>
  );
}

export default SearchFilters;
