import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import { useDispatch } from "react-redux";
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";

/**
 * Login Component
 * Handles user authentication by interacting with the Appwrite backend
 * and updating the Redux store upon successful login.
 */
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // useForm hook for validation and form handling
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");

  /**
   * login function
   * Authenticates the user using provided credentials.
   * @param {object} data - Form data containing email and password.
   */
  const login = async (data) => {
    setError(""); // Clear previous errors
    try {
      // API call to login the user
      const session = await authService.login(data);
      if (session) {
        // If login successful, fetch current user details
        const userData = await authService.getCurrentUser();
        // Update Redux state with user data
        if (userData) dispatch(authLogin(userData));
        // Redirect to home page
        navigate("/");
      }
    } catch (error) {
      // Display error message if login fails
      setError(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-25">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign Up
          </Link>
        </p>
        
        {/* Error Display */}
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        
        {/* Login Form */}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            {/* Email Input */}
            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              // Register input with validation rules
              {...register("email", {
                required: true,
                validate: {
                  matchPatern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                },
              })}
            />
            
            {/* Password Input */}
            <Input
              label="Password: "
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
              })}
            />
            
            {/* Submit Button */}
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
