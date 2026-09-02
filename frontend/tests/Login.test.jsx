
/**
 * @jest-environment jsdom
 */

const { TextEncoder, TextDecoder } = require("util");

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

require("@testing-library/jest-dom");

const { render, screen, fireEvent, waitFor } = require("@testing-library/react");
const { MemoryRouter } = require("react-router-dom");

const Login = require("../src/pages/Login").default;
const api = require("../src/services/api").default;

jest.mock("../src/services/api");

describe("Login Page", () => {

  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });


  // TEST 1: Login form display
  test("should display login form", () => {

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    expect(
      screen.getByPlaceholderText(/enter your email/i)
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/enter your password/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /^login$/i
      })
    ).toBeInTheDocument();
  });


  // TEST 2: Empty fields
  test("should show error when fields are empty", () => {

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const loginButton = screen.getByRole("button", {
      name: /^login$/i
    });

    fireEvent.click(loginButton);

    expect(
      screen.getByText(
        "Please enter your email and password."
      )
    ).toBeInTheDocument();

    expect(api.post).not.toHaveBeenCalled();
  });


  // TEST 3: Successful login
  test("should login successfully", async () => {

    api.post.mockResolvedValue({
      data: {
        success: true,
        token: "test-token-123",
        user: {
          id: 1,
          name: "Test User",
          email: "test@example.com",
        },
      },
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByPlaceholderText(
      /enter your email/i
    );

    const passwordInput = screen.getByPlaceholderText(
      /enter your password/i
    );

    const loginButton = screen.getByRole("button", {
      name: /^login$/i
    });

    fireEvent.change(emailInput, {
      target: {
        value: "test@example.com",
      },
    });

    fireEvent.change(passwordInput, {
      target: {
        value: "123456",
      },
    });

    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        "/auth/login",
        {
          email: "test@example.com",
          password: "123456",
        }
      );
    });

    expect(
      localStorage.getItem("token")
    ).toBe("test-token-123");

    expect(
      JSON.parse(localStorage.getItem("user"))
    ).toEqual({
      id: 1,
      name: "Test User",
      email: "test@example.com",
    });
  });

});
