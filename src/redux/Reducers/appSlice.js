import { createSlice } from '@reduxjs/toolkit';

export const appSlice = createSlice({
    name: 'app',
    initialState: {
        appContent: null
    },
    reducers: {
        saveAppData: (state, { payload }) => {
            state.appContent = payload.content;
        },
        saveUserId: (state, { payload }) => {
            state.user_id = payload.user_id;
        },
        startSession: (state, { payload }) => {
            state.loginSession = payload;
        },
    },
});

export const { saveAppData, saveUserId, startSession } = appSlice.actions;
export default appSlice.reducer;
