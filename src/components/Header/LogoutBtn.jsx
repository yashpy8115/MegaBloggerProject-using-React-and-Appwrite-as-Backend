import React from "react";
import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";

/**
 * LogoutBtn Component
 * A button that handles the user logout process.
 * Calls the Appwrite logout service and updates the Redux store.
 */
function LogoutBtn() {
  const dispatch = useDispatch();

  /**
   * logoutHandler
   * Invoked when the logout button is clicked.
   */
  const logoutHandler = () => {
    // Call Appwrite logout service
    authService
      .logout()
      .then(() => {
        // Upon success, dispatch logout action to Redux
        dispatch(logout());
      })
      .catch((error) => {
        console.error("Appwrite service :: logout :: error", error);
      });
  };

  return (
    <button
      className="inline-block px-6 py-2 duration-200 
        bg-gradient-to-r from-red-500 to-rose-600 
        text-white font-semibold rounded-full 
        hover:from-red-600 hover:to-rose-700 
        hover:shadow-lg hover:scale-105 
        transition-all"
      onClick={logoutHandler}
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
