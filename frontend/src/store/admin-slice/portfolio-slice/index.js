import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  portfolio: [],
};

export const addPortfolio = createAsyncThunk(
  "/admin/addPortfolio",
  async (formData) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/portfolio/add",
      formData
    );
    return response.data;
  }
);

export const getAllPortfolio = createAsyncThunk(
  "/admin/getAllPortfolio",
  async () => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/portfolio/get"
    );
    return response.data;
  }
);
const AdminPortfolioSlice = createSlice({
  name: "adminPortfolio",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllPortfolio.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllPortfolio.fulfilled, (state, action) => {
        state.isLoading = false;
        state.portfolio = action.payload.data;
      })
      .addCase(getAllPortfolio.rejected, (state) => {
        state.isLoading = false;
        state.portfolio = [];
      });
  },
});

export default AdminPortfolioSlice.reducer;
