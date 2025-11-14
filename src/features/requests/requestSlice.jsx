import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getUserFromLocalStorage, addRequestToLocalStorage, getRequestFromLocalStorage } from "../../helper/localstorage";
import setupInterceptors from "../../api/api"
let { apiWithTokenNoEncryption, apiWithToken } = setupInterceptors();
import { encrypter } from "../../helper/encrypt";
let user = getUserFromLocalStorage();

const initialState = {
    activeRequest: getRequestFromLocalStorage(),
    isLoading:false,
    errorMessage: null,
    pendingCounts:0,
    pendingRequests: [],
    approvedCounts:0,
    approvedRequests: [],
    returnedCounts:0,
    returnedRequests: [],
    attachments:[],
    prefix: null,
    submitStatus:null,
};

// get all pending requests
export const getPendingRequests = createAsyncThunk(
    '/Admin/get-pending-request-initiator',
    async (payload, thunkAPI) => {
        let param = encrypter(payload.pagination);
        // console.log({payload})
        try {
            const method = 'get';
            let url;
            if(payload?.userData?.IsApprover){
                url = `/Admin/get-pending-request-initiator-approver?param=${param}`
            }else{
                url = `/Admin/get-pending-request-initiator?param=${param}`;
            }
            
            const response = await apiWithToken({
                method,
                url,
            });
            // console.log({ response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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

// get all approved requests
export const getApprovedRequests = createAsyncThunk(
    '/Admin/get-approved-request-initiator',
    async (payload, thunkAPI) => {
        let param = encrypter(payload)
        try {
            const method = 'get';
            let url;
            if(user?.IsApprover){
                url = `/Admin/get-approved-request-approver?param=${param}`
            }else{
                url = `/Admin/get-approved-request-initiator?param=${param}`
            }
            
            const response = await apiWithToken({
                method,
                url,
            });
            console.log({ response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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

// get all returned requests
export const getReturnedRequests = createAsyncThunk(
    '/Admin/get-returned-request-initiator',
    async (payload, thunkAPI) => {
        let param = encrypter(payload)
        try {
            const method = 'get';
            let url;
            if(user?.IsApprover){
                url = `/Admin/get-returned-request-approver?param=${param}`;
            }else{
                url = `/Admin/get-returned-request-initiator?param=${param}`;
            }
            const response = await apiWithToken({
                method,
                url,
            });
            console.log({ response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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

// get all pending requests
export const getAttachments = createAsyncThunk(
    '/Attachment/get-uploaded-files',
    async (payload, thunkAPI) => {
        let param = encrypter(payload)
        try {
            const method = 'get';
            const url = `/Attachment/get-uploaded-files?param=${param}`;
            const response = await apiWithToken({
                method,
                url,
            });
            console.log('attachments', { response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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

// create prefix
export const createPrefix = createAsyncThunk(
    '/Prefix/create-prefix',
    async (data, thunkAPI) => {
        try {
            // console.log({data})
            const method = 'post';
            const url = `/Prefix/create-prefix`;
            const response = await apiWithToken({
                method,
                url,
                data
            });
            // console.log('attachments', { response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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

// approve request
export const approveRequest = createAsyncThunk(
    '/Admin/approve-pending-request-initiator',
    async (payload, thunkAPI) => {
        try {
            // console.log({data})
            const method = 'post';
            let data = payload.payload


            let url = `/Admin/approve-pending-request-initiator`;
            if(payload.userData?.IsApprover){
                url = `/Admin/approve-pending-request-approver`;
            }
            
            const response = await apiWithToken({
                method,
                url,
                data
            });
            // console.log('attachments', { response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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

// reject request
export const rejectRequest = createAsyncThunk(
    '/Admin/reject-pending-request-initiator',
    async (payload, thunkAPI) => {
        try {
            // console.log({data})
            const method = 'post';
            let data = payload.payload

            let url = `/Admin/reject-pending-request-initiator`;
            if(payload.userData?.IsApprover){
                url = `/Admin/reject-pending-request-approver`;
            }
            const response = await apiWithToken({
                method,
                url,
                data
            });
            // console.log('attachments', { response });
            return response.data; // Assuming response.data contains relevant data
        } catch (error) {
            console.error('getPendingRequests Error:', error);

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



const requestSlice = createSlice({
    name: 'profileTab',
    initialState,
    reducers: {
        setActiveRequest: (state, { payload }) => {
            state.activeRequest = payload;
            addRequestToLocalStorage(payload);
        },
        resetSubmitStatus: (state, { payload }) => {
            state.submitStatus = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getPendingRequests.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(getPendingRequests.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.pendingRequests = payload.Items;
                state.pendingCounts = payload.TotalCount;
            })
            .addCase(getPendingRequests.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = payload;
            })
            .addCase(getApprovedRequests.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(getApprovedRequests.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.approvedRequests = payload.Items;
                state.approvedCounts = payload.TotalCount;
            })
            .addCase(getApprovedRequests.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = payload;
            })
            .addCase(getReturnedRequests.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(getReturnedRequests.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.returnedRequests = payload.Items;
                state.returnedCounts = payload.TotalCount;
            })
            .addCase(getReturnedRequests.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = payload;
            })
            .addCase(getAttachments.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(getAttachments.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.attachments = payload;
            })
            .addCase(getAttachments.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = payload;
            })
            .addCase(createPrefix.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(createPrefix.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.prefix = payload;
            })
            .addCase(createPrefix.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = payload;
            })
            .addCase(approveRequest.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(approveRequest.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.submitStatus = 'Request submitted successfully';
            })
            .addCase(approveRequest.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = 'Request failed, update token and try again';
                state.submitStatus = 'Request failed, update token and try again';
            })
            .addCase(rejectRequest.pending, (state) => {
                state.isLoading = true;
                state.errorMessage = null;
            })
            .addCase(rejectRequest.fulfilled, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = null;
                state.submitStatus = 'Request rejected successfully';
            })
            .addCase(rejectRequest.rejected, (state, { payload }) => {
                state.isLoading = false;
                state.errorMessage = 'Request failed, update token and try again';
                state.submitStatus = 'Request failed, update token and try again';
            });
    }
});


export const { setActiveRequest, resetSubmitStatus } = requestSlice.actions;
export default requestSlice.reducer;