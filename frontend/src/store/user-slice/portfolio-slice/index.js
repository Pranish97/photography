import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  portfolioList: [],
};

export const fetchAllPortfolio = createAsyncThunk(
  "/admin/fetchAllPortfolio",
  async () => {
    const response = await axios.get(
      "http://localhost:5000/api/user/portfolio/get"
    );
    return response.data;
  }
);

const UserPortfolioSlice = createSlice({
  name: "userPortfolio",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllPortfolio.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllPortfolio.fulfilled, (state, action) => {
        state.isLoading = false;
        state.portfolioList = action.payload.data;
      })
      .addCase(fetchAllPortfolio.rejected, (state) => {
        state.isLoading = false;
        state.portfolioList = [];
      });
  },
});

export default UserPortfolioSlice.reducer;
