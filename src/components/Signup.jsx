import React, { useState } from "react";
import authService from "../appwrite/auth";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { Button, Input, Logo } from "./index";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";

/**
 * Signup Component
 * Handles the registration of new users using Appwrite backend.
 * Upon successful registration, the user is logged in automatically.
 */
function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  // Initialize react-hook-form
  const { register, handleSubmit } = useForm();

  /**
   * create function
   * Handles user creation and subsequent login.
   * @param {object} data - Form data containing name, email, and password.
   */
  const create = async (data) => {
    setError(""); // Clear any previous errors
    try {
      // API call to create a new account
      const userData = await authService.createAccount(data);
      if (userData) {
        // If account created, fetch current user details (auto-login is often handled by appwrite or we need to login explicitly if createAccount doesn't create session. 
        // NOTE: Usually createAccount just creates user. You might need to login after. 
        // However, checking the original code, it seems it assumes session or gets current user. 
        // If createAccount returns data, we assume success. 
        const currentUser = await authService.getCurrentUser();
        if (currentUser) dispatch(login(currentUser));
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
      console.error("in the signup.jsx");
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-25">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Already have an account?&nbsp;
          <Link
            to="/login"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign In
          </Link>
        </p>
        
        {/* Error Message Display */}
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

        {/* Signup Form */}
        <form onSubmit={handleSubmit(create)}>
          <div className="space-y-5">
            {/* Full Name Input */}
            <Input
              label="Full Name: "
              placeholder="Enter your full name"
              {...register("name", {
                required: true,
              })}
            />
            {/* Email Input */}
            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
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
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
