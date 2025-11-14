import { configureStore } from "@reduxjs/toolkit";
import modalSlice from "./features/modal/modalSlice";
import authSlice from "./features/auth/authSlice";
import profileTabSlice from "./features/profileTab/profileTabSlice";
import requestSlice from "./features/requests/requestSlice";
import setupInterceptors from "./api/api";
import adminSlice from "./features/admin/adminSlice";
import checkboxSlice from "./features/checkbox/checkboxSlice";

// import dummySlice from "./features/dummyletter/dummyletterSlice";

export const store = configureStore({
  reducer: {
    modal: modalSlice,
    auth: authSlice,
    profileTab: profileTabSlice,
    requests: requestSlice,
    admin: adminSlice,
    checkbox: checkboxSlice,
  },
});

// Set up axios interceptors after store initialization
setupInterceptors(store); 