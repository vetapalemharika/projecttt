import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CustomerList from "./routes/CustomerList";
import CustomerForm from "./routes/CustomerForm";
import CustomerDetails from "./routes/CustomerDetails";
import AddressList from "./routes/AddressList";
import "./styles/main.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<CustomerList />} />
          <Route path="/customers/new" element={<CustomerForm />} />
          <Route path="/customers/:id" element={<CustomerDetails />} />
          <Route path="/customers/:id/addresses" element={<AddressList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
