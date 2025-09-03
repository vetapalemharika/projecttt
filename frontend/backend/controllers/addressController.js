import * as Address from "../models/addressModel.js";
import { logger } from "../utils/logger.js";

export const addAddress = async (req, res, next) => {
  try {
    const address = await Address.create(req.params.customerId, req.body);
    res.status(201).json({ message: "Address added", data: address });
  } catch (err) {
    logger.error(err.message);
    next(err);
  }
};

export const getAddressesByCustomer = async (req, res, next) => {
  try {
    const addresses = await Address.findByCustomerId(req.params.customerId);
    res.json(addresses);
  } catch (err) {
    next(err);
  }
};

export const updateAddress = async (req, res, next) => {
  try {
    const updated = await Address.update(req.params.id, req.body);
    res.json({ message: "Address updated", data: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteAddress = async (req, res, next) => {
  try {
    await Address.remove(req.params.id);
    res.json({ message: "Address deleted" });
  } catch (err) {
    next(err);
  }
};
