import express from "express";
import {
  addAddress,
  getAddressesByCustomer,
  updateAddress,
  deleteAddress,
} from "../controllers/addressController.js";
import { validateAddress } from "../middlewares/validator.js";

const router = express.Router();

router.post("/:customerId", validateAddress, addAddress);
router.get("/:customerId", getAddressesByCustomer);
router.put("/:id", updateAddress);
router.delete("/:id", deleteAddress);

export default router;
