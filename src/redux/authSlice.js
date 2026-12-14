
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    initialized: false,
  },

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },

    setInitialized: (state, action) => {
      state.initialized = action.payload;
    },

    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, setInitialized, logout } = authSlice.actions;

export default authSlice.reducer;
