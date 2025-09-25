import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  contactList: [],
};
export const getAllContact = createAsyncThunk(
  "/admin/getAllContact",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/contact/get`
    );
    return response.data;
  }
);

export const deleteContact = createAsyncThunk(
  "/admin/deleteContact",
  async (id) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/contact/delete/${id}`
    );
    return response.data;
  }
);

const AdminContactSlice = createSlice({
  name: "adminContact",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllContact.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllContact.fulfilled, (state, action) => {
        state.isLoading = false;
        state.contactList = action.payload.data;
      })
      .addCase(getAllContact.rejected, (state) => {
        state.isLoading = false;
        state.contactList = [];
      });
  },
});

export default AdminContactSlice.reducer;
