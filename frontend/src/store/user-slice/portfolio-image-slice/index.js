import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  images: [],
};

export const fetchPortfolioImage = createAsyncThunk(
  "portfolio/fetchPortfolioImage",
  async (id) => {
    const response = await axios.get(
      `http://localhost:5000/api/user/portfolioImage/get/${id}`
    );
    console.log(response.data, "data");
    return response.data;
  }
);

const UserPortfolioImageSlice = createSlice({
  name: "userPortfolioImage",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPortfolioImage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPortfolioImage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.images = action.payload.data;
      })
      .addCase(fetchPortfolioImage.rejected, (state) => {
        state.isLoading = false;
        state.images = [];
      });
  },
});

export default UserPortfolioImageSlice.reducer;
