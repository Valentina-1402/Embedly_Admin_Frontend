import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import setupInterceptors from "../../api/api"
import { addTokenStatusToLocalStorage, addUserToLocalStorage, getTokenStatusFromLocalStorage, getUserFromLocalStorage, removeRequestFromLocalStorage, removeTokenStaFromLocalStorage, removeUserFromLocalStorage } from "../../helper/localstorage";
import { deCrypter } from "../../helper/encrypt";
import { toast } from 'react-toastify';
let { apiWithToken } = setupInterceptors();

const initialState = {
    isLoading: false,
    user: true,
    showLogOutModal: false,
    userData: getUserFromLocalStorage(),
    errorMessage: null,
    loginStatus: null,
    otpData: getTokenStatusFromLocalStorage(),
    otpStatus: null,
};

// Create async thunk outside of createSlice
export const login = createAsyncThunk(
    'StaffAuth/login',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'post';
            const url = '/StaffAuth/login';

            const response = await apiWithoutToken({
                method,
                url,
                data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('Signin Error:', error);

            if (error.response) {
                // Server responded with an error status
                return thunkAPI.rejectWithValue(error.response.data);
            } else if (error.request) {
                // The request was made but no response was received
                return thunkAPI.rejectWithValue('No response received');
            } else {
                // Something else happened while setting up the request
                return thunkAPI.rejectWithValue('Failed to make the request');
            }
        }
    }
);

export const otpE = createAsyncThunk(
    '/staffAuth/authenticate-signin',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'post';
            const url = '/StaffAuth/authenticate-signin'; // Endpoint URL without query parameters

            // for endpoints that require a query params this how to handle it @tobechukwu
            // const response = await apiWithoutToken({
            //     method,
            //     url,
            //     params: {
            //         token: String(data.token),
            //         userName: String(data.userName),
            //     }, // Include params here
            // });


            const response = await apiWithoutToken({
                method,
                url,
                data
            });

            console.log(response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('otp Error:', error.response);

            if (error.response) {
                // Server responded with an error status
                return thunkAPI.rejectWithValue(error.response);
            } else if (error.request) {
                // The request was made but no response was received
                return thunkAPI.rejectWithValue('No response received');
            } else {
                // Something else happened while setting up the request
                return thunkAPI.rejectWithValue('Failed to make the request');
            }
        }
    }
);



const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: async (state, { payload }) => {

            try {
                const method = 'post';
                const url = '/StaffAuth/logout';
                const response = await apiWithToken({
                    method,
                    url,
                    // payload,
                });
                localStorage.removeItem("activeButton");
                if (response) {
                    removeUserFromLocalStorage()
                    removeTokenStaFromLocalStorage()
                    removeRequestFromLocalStorage()
                    console.log('logging out');
                    state.user = false;
                    state.userData = null;
                    state.otpData = false;
                    state.loginStatus = null;
                    toast.success(payload, { style: { fontSize: '14px', backgroundColor: "#27AE60" } });
                    window.location.assign(window.location.origin);
                } else {
                    // console.log('logging out');
                    toast.error(`Server logout failed, try again`);
                }
            } catch (error) {
                toast.error(`Server logout failed, try again`);
            }

        },
        toggleLogoutModal: (state, { payload }) => {
            console.log('show logout modal');
            state.showLogOutModal = payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.loginStatus = "pending";
            })
            .addCase(login.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.userData = payload;
                console.log({ payload })
                addUserToLocalStorage(payload)
                state.loginStatus = "fulfilled";
            })
            .addCase(login.rejected, (state, { payload }) => {
                state.isLoading = false;
                let data = deCrypter(payload);
                state.errorMessage = data?.data?.ResponseDescription;
                state.userData = null;
                state.loginStatus = "failed";
            })
            .addCase(otpE.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.otpStatus = "pending";
            })
            .addCase(otpE.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.otpData = payload;
                // addUserToLocalStorage(payload)
                addTokenStatusToLocalStorage(payload)
                state.otpStatus = "fulfilled";
            })
            .addCase(otpE.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = payload || 'Failed to validate OTP';
                state.otpData = payload;
                state.otpStatus = "failed";
            })
    }
});


export const { logout, toggleLogoutModal } = authSlice.actions;
export default authSlice.reducer;