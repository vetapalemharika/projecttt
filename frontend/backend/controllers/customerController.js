import * as Customer from "../models/customerModel.js";
import { logger } from "../utils/logger.js";

export const createCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json({ message: "Customer created", data: customer });
  } catch (err) {
    logger.error(err.message);
    next(err);
  }
};

export const getCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (err) {
    next(err);
  }
};

export const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ error: "Customer not found" });
    res.json(customer);
  } catch (err) {
    next(err);
  }
};

export const updateCustomer = async (req, res, next) => {
  try {
    const updated = await Customer.update(req.params.id, req.body);
    res.json({ message: "Customer updated", data: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteCustomer = async (req, res, next) => {
  try {
    await Customer.remove(req.params.id);
    res.json({ message: "Customer deleted" });
  } catch (err) {
    next(err);
  }
};

export const searchCustomers = async (req, res, next) => {
  try {
    const { city, state, pincode } = req.query;
    const results = await Customer.search(city, state, pincode);
    res.json(results);
  } catch (err) {
    next(err);
  }
};
