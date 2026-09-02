
const { expect } = require("chai");
const request = require("supertest");
const app = require("../app");

describe("Authentication API", () => {

  // Test 1: Signup without required fields
  it("should return error when signup fields are missing", async () => {
    const response = await request(app)
      .post("/api/auth/signup")
      .send({});

    expect(response.status).to.equal(400);
    expect(response.body.success).to.equal(false);
  });


  // Test 2: Login without required fields
  it("should return error when login fields are missing", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({});

    expect(response.status).to.equal(400);
    expect(response.body.success).to.equal(false);
  });


  // Test 3: Successful signup
  it("should signup a new user successfully", async () => {
    const uniqueEmail = `test_${Date.now()}@example.com`;

    const response = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Test User",
        email: uniqueEmail,
        password: "123456",
      });

    expect(response.status).to.equal(201);
    expect(response.body.success).to.equal(true);
    expect(response.body).to.have.property("token");
    expect(response.body).to.have.property("user");
    expect(response.body.user.email).to.equal(uniqueEmail);
  });


  // Test 4: Login with wrong password
  it("should reject login with wrong password", async () => {
    const uniqueEmail = `login_${Date.now()}@example.com`;

    // First create a user
    await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Login Test User",
        email: uniqueEmail,
        password: "123456",
      });

    // Then try wrong password
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: uniqueEmail,
        password: "wrongpassword",
      });

    expect(response.status).to.equal(401);
    expect(response.body.success).to.equal(false);
  });


  // Test 5: Successful login
  it("should login successfully with correct credentials", async () => {
    const uniqueEmail = `success_${Date.now()}@example.com`;

    // Create user
    await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Successful Login User",
        email: uniqueEmail,
        password: "123456",
      });

    // Login
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: uniqueEmail,
        password: "123456",
      });

    expect(response.status).to.equal(200);
    expect(response.body.success).to.equal(true);
    expect(response.body).to.have.property("token");
    expect(response.body).to.have.property("user");
    expect(response.body.user.email).to.equal(uniqueEmail);
  });

});
