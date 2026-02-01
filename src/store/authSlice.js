import { createSlice } from "@reduxjs/toolkit";

/**
 * INITIAL STATE
 * This is the default state when the app first loads.
 * * Improvements made:
 * 1. Added 'loading': To show a spinner while we check if the user is logged in.
 */
const initialState = {
  status: false, // Boolean: Is the user logged in?
  userData: null, // Object: Stores user details (ID, email, name)
  loading: true, // Boolean: Are we currently fetching the user?
};

const authSlice = createSlice({
  name: "auth", // The name used to identify this slice in the Redux DevTools
  initialState,
  reducers: {
    /**
     * LOGIN ACTION
     * Dispatched when the user successfully signs in.
     * * @param state - The current state (handled by Immer, so we can mutate directly)
     * @param action - Contains the payload (data) sent from the component
     */
    login: (state, action) => {
      state.status = true;
      // We assume action.payload contains the user object directly
      state.userData = action.payload;
      state.loading = false;
    },

    /**
     * LOGOUT ACTION
     * Dispatched when the user signs out.
     * It wipes the state back to logged-out defaults.
     */
    logout: (state) => {
      state.status = false; // Fixed: Use semicolon, not comma
      state.userData = null;
      state.loading = false;
    },

    /**
     * SET LOADING ACTION (New Feature)
     * Useful to manually toggle the loading spinner if needed
     */
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

// Export the actions so components can use them: dispatch(login(data))
export const { login, logout, setLoading } = authSlice.actions;

// Export the reducer to be registered in the store.js
export default authSlice.reducer;
