import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

/**
 * Protected Component (AuthLayout)
 * A wrapper component to protect routes based on authentication status.
 * It conditionally renders children only after verifying if the user's auth status matches the required `authentication` prop.
 *
 * @param {node} children - The component(s) to render if access is granted.
 * @param {boolean} authentication - Required auth status for this route. 
 *                                   true = only logged-in users can see.
 *                                   false = only logged-out users can see (e.g., login/signup pages).
 */
export default function Protected({ children, authentication = true }) {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(true);
  // Get current auth status from Redux store (with safe fallback)
  const authStatus = useSelector((state) => state.auth?.status ?? false);

  useEffect(() => {
    // Determine if redirection is needed
    
    // Logic:
    // 1. If the route requires authentication (authentication = true) 
    //    but the user is not authenticated (authStatus = false), redirect to Login.
    if (authentication && authStatus !== authentication) {
      navigate("/login");
    } 
    // 2. If the route is public-only (authentication = false, like login page) 
    //    but the user IS authenticated (authStatus = true), redirect to Home.
    else if (!authentication && authStatus !== authentication) {
      navigate("/");
    }
    
    // Once checks are done, stop loading and show children
    setLoader(false);
  }, [authStatus, navigate, authentication]);

  // Show a loading text while performing the check, otherwise render the page content
  return loader ? <h1>Loading...</h1> : <>{children}</>;
}
