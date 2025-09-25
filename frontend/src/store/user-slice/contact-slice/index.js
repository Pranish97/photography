import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  success: false,
};

export const addContact = createAsyncThunk(
  "user/addContact",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/user/contact/add",
        formData
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

const UserContactSlice = createSlice({
  name: "userContact",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addContact.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addContact.fulfilled, (state) => {
        state.isLoading = false;
        state.success = true;
      })
      .addCase(addContact.rejected, (state) => {
        state.isLoading = false;
        state.success = false;
      });
  },
});

export default UserContactSlice.reducer;
