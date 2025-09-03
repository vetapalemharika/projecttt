import api from "./api";

export const getCustomers = async (filters = {}) => {
  if (filters.city || filters.state || filters.pincode) {
    const { data } = await api.get("/customers/search", { params: filters });
    return data;
  }
  const { data } = await api.get("/customers");
  return data;
};

export const getCustomer = async (id) => {
  const { data } = await api.get(`/customers/${id}`);
  return data;
};

export const createCustomer = async (customer) => {
  const { data } = await api.post("/customers", customer);
  return data;
};

export const deleteCustomer = async (id) => {
  await api.delete(`/customers/${id}`);
};

export const getAddresses = async (customerId) => {
  const { data } = await api.get(`/addresses/${customerId}`);
  return data;
};

export const addAddress = async (customerId, address) => {
  const { data } = await api.post(`/addresses/${customerId}`, address);
  return data;
};
