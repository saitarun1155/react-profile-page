import { createSlice } from "@reduxjs/toolkit";
import profile from "../profile.js";

const profileSlice = createSlice({
  name: "profile",
  initialState: profile,
  reducers: {
    replaceProfile: (_state, action) => action.payload,
    updateProfileField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
  },
});

export const { replaceProfile, updateProfileField } = profileSlice.actions;
export default profileSlice.reducer;
