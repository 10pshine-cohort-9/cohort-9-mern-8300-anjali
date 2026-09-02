
const { expect } = require("chai");
const request = require("supertest");
const app = require("../app");

describe("Notes API", () => {
  let token;
  let noteId;

  // Create a test user before running note tests
  before(async () => {
    const email = `notes_${Date.now()}@example.com`;

    const response = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Notes Test User",
        email,
        password: "123456",
      });

    token = response.body.token;
  });


  // Test 1: Notes should require authentication
  it("should reject getting notes without token", async () => {
    const response = await request(app)
      .get("/api/notes");

    expect(response.status).to.equal(401);
    expect(response.body.success).to.equal(false);
  });


  // Test 2: Note title is required
  it("should reject creating a note without title", async () => {
    const response = await request(app)
      .post("/api/notes")
      .set("Authorization", `Bearer ${token}`)
      .send({
        content: "This note has no title",
      });

    expect(response.status).to.equal(400);
    expect(response.body.success).to.equal(false);
  });


  // Test 3: Create note
  it("should create a note successfully", async () => {
    const response = await request(app)
      .post("/api/notes")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Note",
        content: "This is a test note.",
      });

    expect(response.status).to.equal(201);
    expect(response.body.success).to.equal(true);
    expect(response.body).to.have.property("note");

    noteId = response.body.note.id;
  });


  // Test 4: Get notes
  it("should get user's notes successfully", async () => {
    const response = await request(app)
      .get("/api/notes")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).to.equal(200);
    expect(response.body.success).to.equal(true);
    expect(response.body).to.have.property("notes");
    expect(response.body.notes).to.be.an("array");
  });


  // Test 5: Update note
  it("should update the note successfully", async () => {
    const response = await request(app)
      .put(`/api/notes/${noteId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Updated Test Note",
        content: "Updated content.",
      });

    expect(response.status).to.equal(200);
    expect(response.body.success).to.equal(true);
    expect(response.body.note.title).to.equal("Updated Test Note");
  });


  // Test 6: Delete note
  it("should delete the note successfully", async () => {
    const response = await request(app)
      .delete(`/api/notes/${noteId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).to.equal(200);
    expect(response.body.success).to.equal(true);
  });
});
