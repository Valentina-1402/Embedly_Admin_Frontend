import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import setupInterceptors from "../../api/api"
import { addTokenStatusToLocalStorage, addUserToLocalStorage, getTokenStatusFromLocalStorage, getUserFromLocalStorage, removeUserFromLocalStorage } from "../../helper/localstorage";
import { deCrypter, encrypter } from "../../helper/encrypt";

const initialState = {
    isLoading: false,
    isLoadingSt: false,
    errorMessage: null,
    allPartnerData: [],
    allPartnerStatus: null,
    singlePartnerDetailData: [],
    singlePartnerDetailStatus: null,
    singlePartnerAccGenData: [],
    singlePartnerAccGenStatus: null,
    InitiatorApproverData: [],
    InitiatorApproverStatus: null,
    adminUserData: [],
    adminUserStatus: null,
    getAlladminData: [],
    getAlladminStatus: null,
    modifyadminData: [],
    modifyadminStatus: null,
    deleteAdminData: [],
    deleteAdminStatus: null,
    adminModifySuccess: false,
    AccByaccNumData: [],
    AccByaccNumStatus: null,
    SummaryData: [],
    SummaryStatus: null,
    InflowByMonthData: [],
    InflowByMonthStatus: null,
    AccCumulativeData: [],
    AccCumulativeDataStatus: null,
    AdminSumData: [],
    AdminSumDataStatus: null
};

// Create async thunk outside of createSlice
export const allPartner = createAsyncThunk(
    '/admin/get-all-partners',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        let param = encrypter({
            // Filter: data.logs,
            // Keyword: data.logs,
            PageIndex: 1,
            PageSize: 10,
        })
        try {
            const method = 'get';
            const url = `/Admin/get-all-partners?param=${param}`;

            const response = await apiWithToken({
                method,
                url,
                // data,
                // params: {
                //     Filter: "active",
                //     PageIndex: 1,
                //     PageSize: 10,
                // }, // Include params here
            });

            console.log("response:", response);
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

export const singlePartnerDetail = createAsyncThunk(
    '/admin/get-partner-details',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        let param = encrypter(data.AccountId || data)
        try {
            const method = 'get';
            const url = `/Admin/get-partner-details?param=${param}`;

            const response = await apiWithoutToken({
                method,
                url,
                // data,
                // params: {
                //     PageIndex: 1,
                //     PageSize: 10,
                // }, // Include params here
            });

            console.log("response:", response);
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
// /api/Admin/get-accounts-generated-by-account-id
export const singlePartnerAccGen = createAsyncThunk(
    '/admin/get-accounts-generated-by-account-id',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        let param = {
            // Filter: data.logs,
            // Keyword: data.logs,
            accountId: data.AccountId,
            PageIndex: 1,
            PageSize: 10,
        }

        // let param = encrypter(data.AccountId)
        // ?param=${ new URLSearchParams(param)}`;
        try {
            const method = 'get';
            const url = `/Admin/get-accounts-generated-by-account-id`

            const response = await apiWithTokenNoEncryption({
                method,
                url,
                // data,
                params: {
                    accountId: data.AccountId || data,
                    PageIndex: 1,
                    PageSize: 10,
                }, // Include params here
            });

            console.log("response:", response);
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

// /api/Transaction/get-transactions-by-account-number
export const getAccByaccNum = createAsyncThunk(
    '/admin/get-transactions-by-account-number',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();
        let param = encrypter(data)
        console.log({ param });
        try {
            const method = 'get';
            const url = `/Admin/get-transactions-by-account-number?param=${param}`;

            const response = await apiWithToken({
                method,
                url,
                // data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('acc admin details Error:', error);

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

export const InitiatorApprover = createAsyncThunk(
    '/Admin/get-audit-logs-for-initiator-approver',
    async (data, thunkAPI) => {
        console.log(data.logs, data);
        let param = encrypter({
            Filter: data.logs,
            // Keyword: data.logs,
            PageIndex: 1,
            PageSize: 10,
        })
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'get';
            const url = `/Admin/get-audit-logs-for-initiator-approver?param=${param}`;

            const response = await apiWithToken({
                method,
                url,
                // data,
                // params: {
                //     Filter: "initiator",
                //     Keyword: "initiator",
                //     PageIndex: 1,
                //     PageSize: 10,
                // }, // Include params here
            });

            console.log("response:", response);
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

// /api/StaffAuth/create-admin-user
export const adminUser = createAsyncThunk(
    'staffAuth/create-admin-user',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'post';
            const url = '/StaffAuth/create-admin-user';

            const response = await apiWithToken({
                method,
                url,
                data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('Create admin user Error:', error);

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


export const getAlladmin = createAsyncThunk(
    '/StaffAuth/get-all-admin',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'get';
            const url = `/StaffAuth/get-all-admin`;

            const response = await apiWithoutToken({
                method,
                url,
                // data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('get all admin user Error:', error);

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
// /api/StaffAuth/edit-admin-role
export const modifyadmin = createAsyncThunk(
    '/staffAuth/edit-admin-role',
    async (data, thunkAPI) => {
        console.log({ data });
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'post';
            const url = `/StaffAuth/edit-admin-role`;

            const response = await apiWithoutToken({
                method,
                url,
                data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('modify admin Error:', error);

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
// /api/StaffAuth/delete-admin
export const deleteAdmin = createAsyncThunk(
    '/staffAuth/delete-admin',
    async (data, thunkAPI) => {
        console.log(data);
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'post';
            const url = `/StaffAuth/delete-admin`;

            const response = await apiWithoutToken({
                method,
                url,
                data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('delete admin user Error:', error);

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

// /api/Admin/get-admin-summary
export const adminSummary = createAsyncThunk(
    '/admin/get-admin-summary',
    async (_, thunkAPI) => {
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'get';
            const url = `/Admin/get-admin-summary`;

            const response = await apiWithoutToken({
                method,
                url,
                // data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('admin summary user Error:', error);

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

// /api/Admin/get-inflows-by-months
export const adminInflowByMonth = createAsyncThunk(
    '/admin/get-inflows-by-months',
    async (_, thunkAPI) => {
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'get';
            const url = `/Admin/get-inflows-by-months`;

            const response = await apiWithoutToken({
                method,
                url,
                // data,
            });

            console.log("response:", response.data);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('admin inflow by month Error:', error);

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

export const getAccCulmulative = createAsyncThunk(
    '/api/Admin/get-infow-by-accountnumber/',
    async (data, thunkAPI) => {
        console.log(data);
        let param = encrypter(data)
        console.log({ param })
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'get';
            const url = `/Admin/get-inflow-by-accountnumber?param=${param}`;

            const response = await apiWithToken({
                method,
                url,
                // data,
                // params: {
                //     Filter: "initiator",
                //     Keyword: "initiator",
                //     PageIndex: 1,
                //     PageSize: 10,
                // }, // Include params here
            });

            console.log("response:", response);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('Get Account cumulative Error:', error);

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

export const getAdminSummary = createAsyncThunk(
    '/api/Admin/get-admin-card-summary',
    async (data, thunkAPI) => {
        // console.log(data.split("=")[1]);
        let param = data.split("=")[1]
        // console.log({ param })
        let { apiWithTokenNoEncryption, apiWithToken, apiWithoutToken } = setupInterceptors();

        try {
            const method = 'get';
            const url = `/Admin/get-admin-card-summary/?Filter=${param}`;

            const response = await apiWithToken({
                method,
                url,
                // data,
                // params: {
                //     Filter: "initiator",
                //     Keyword: "initiator",
                //     PageIndex: 1,
                //     PageSize: 10,
                // }, // Include params here
            });

            console.log("response:", response);
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('Get Account cumulative Error:', error);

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

const adminSlice = createSlice({
    name: 'admin',
    initialState,
    reducers: {
        resetAdminUserStatus: (state, { payload }) => {
            state.adminUserStatus = null;
        },
        hideAdminSuccessModal:(state, { payload }) => {
            state.adminModifySuccess = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(allPartner.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.allPartnerStatus = "pending";
            })
            .addCase(allPartner.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.allPartnerData = payload;
                // addUserToLocalStorage(payload)
                state.allPartnerStatus = "fulfilled";
            })
            .addCase(allPartner.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.allPartnerData = null;
                state.allPartnerStatus = "failed";
            })
            .addCase(singlePartnerDetail.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.singlePartnerDetailStatus = "pending";
            })
            .addCase(singlePartnerDetail.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.singlePartnerDetailData = payload;
                // addUserToLocalStorage(payload)
                state.singlePartnerDetailStatus = "fulfilled";
            })
            .addCase(singlePartnerDetail.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.singlePartnerDetailData = null;
                state.singlePartnerDetailStatus = "failed";
            })
            .addCase(singlePartnerAccGen.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.singlePartnerAccGenStatus = "pending";
            })
            .addCase(singlePartnerAccGen.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                // console.log(payload)
                state.singlePartnerAccGenData = payload;
                // addUserToLocalStorage(payload)
                state.singlePartnerAccGenStatus = "fulfilled";
            })
            .addCase(singlePartnerAccGen.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.singlePartnerAccGenData = null;
                state.singlePartnerAccGenStatus = "failed";
            })
            .addCase(InitiatorApprover.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.InitiatorApproverStatus = "pending";
            })
            .addCase(InitiatorApprover.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.InitiatorApproverData = payload;
                // addUserToLocalStorage(payload)
                state.InitiatorApproverStatus = "fulfilled";
            })
            .addCase(InitiatorApprover.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.InitiatorApproverData = null;
                state.InitiatorApproverStatus = "failed";
            })
            .addCase(adminUser.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.adminUserStatus = "pending";
            })
            .addCase(adminUser.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.adminUserData = payload;
                // addUserToLocalStorage(payload)
                state.adminUserStatus = "fulfilled";
            })
            .addCase(adminUser.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.adminUserData = null;
                state.adminUserStatus = "failed";
            })
            .addCase(getAlladmin.pending, (state) => {
                state.isLoadingSt = true;
                state.errorMessage = null;
                state.getAlladminStatus = "pending";
            })
            .addCase(getAlladmin.fulfilled, (state, { payload }) => {
                state.isLoadingSt = false;
                state.errorMessage = null;
                state.getAlladminData = payload;
                // addUserToLocalStorage(payload)
                state.getAlladminStatus = "fulfilled";
            })
            .addCase(getAlladmin.rejected, (state, { payload }) => {
                state.isLoadingSt = false;
                state.errorMessage = deCrypter(payload);
                state.getAlladminData = null;
                state.getAlladminStatus = "failed";
            })
            .addCase(modifyadmin.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.modifyadminStatus = "pending";
            })
            .addCase(modifyadmin.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.adminModifySuccess = true;
                state.modifyadminData = payload;
                // addUserToLocalStorage(payload)
                state.modifyadminStatus = "fulfilled";
            })
            .addCase(modifyadmin.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.modifyadminData = null;
                state.modifyadminStatus = "failed";
            })
            .addCase(deleteAdmin.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.deleteAdminStatus = "pending";
            })
            .addCase(deleteAdmin.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.modifyadminData = payload;
                state.adminModifySuccess = true;
                // addUserToLocalStorage(payload)
                state.deleteAdminStatus = "fulfilled";
            })
            .addCase(deleteAdmin.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.modifyadminData = null;
                state.deleteAdminStatus = "failed";
            })
            .addCase(getAccByaccNum.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.AccByaccNumStatus = "pending";
            })
            .addCase(getAccByaccNum.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.AccByaccNumData = payload;
                state.AccByaccNumStatus = "fulfilled";
            })
            .addCase(getAccByaccNum.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.AccByaccNumStatus = "failed";
            })
            .addCase(adminSummary.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.SummaryStatus = "pending";
            })
            .addCase(adminSummary.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.SummaryData = payload;
                state.SummaryStatus = "fulfilled";
            })
            .addCase(adminSummary.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.SummaryStatus = "failed";
            })
            .addCase(adminInflowByMonth.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.InflowByMonthStatus = "pending";
            })
            .addCase(adminInflowByMonth.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.InflowByMonthData = payload;
                state.InflowByMonthStatus = "fulfilled";
            })
            .addCase(adminInflowByMonth.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.InflowByMonthStatus = "failed";
            })
            .addCase(getAccCulmulative.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.AccCumulativeDataStatus = "pending";
            })
            .addCase(getAccCulmulative.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.AccCumulativeData = payload;
                state.AccCumulativeDataStatus = "fulfilled";
            })
            .addCase(getAccCulmulative.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.AccCumulativeDataStatus = "failed";
            })
            .addCase(getAdminSummary.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
                state.AdminSumDataStatus = "pending";
            })
            .addCase(getAdminSummary.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.AdminSumData = payload;
                state.AdminSumDataStatus = "fulfilled";
            })
            .addCase(getAdminSummary.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = deCrypter(payload);
                state.AdminSumDataStatus = "failed";
            });

    }
});

export const { resetAdminUserStatus, hideAdminSuccessModal } = adminSlice.actions;
export default adminSlice.reducer;