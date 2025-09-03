import request from "supertest";
import express from "express";
import customerRoutes from "../routes/customerRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/customers", customerRoutes);

describe("Customer API", () => {
  it("should return empty customer list", async () => {
    const res = await request(app).get("/api/customers");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
