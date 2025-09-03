export const validateCustomer = (req, res, next) => {
  const { first_name, last_name, phone } = req.body;
  if (!first_name || !last_name || !phone) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  next();
};

export const validateAddress = (req, res, next) => {
  const { address_line, city, state, pincode } = req.body;
  if (!address_line || !city || !state || !pincode) {
    return res.status(400).json({ error: "Missing required address fields" });
  }
  next();
};
