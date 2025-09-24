import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  imageList: [],
};

export const addPortfolioImage = createAsyncThunk(
  "/admin/addPortfolioImage",
  async ({ id, imageUrl }) => {
    const response = await axios.post(
      `http://localhost:5000/api/admin/portfolioImage/add/${id}`,
      { imageUrl }
    );
    return response.data;
  }
);

export const getPortfolioImages = createAsyncThunk(
  "portfolio/getPortfolioImages",
  async (id) => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/portfolioImage/get/${id}`
    );
    return response.data;
  }
);

export const deletePortfolioImage = createAsyncThunk(
  "portfolio/deletePortfolioImage",
  async (id) => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/portfolioImage/delete/${id}`
    );
    return response.data;
  }
);

const AdminPortfolioImageSlice = createSlice({
  name: "adminPortfolioImage",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPortfolioImages.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getPortfolioImages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.imageList = action.payload.data;
      })
      .addCase(getPortfolioImages.rejected, (state) => {
        state.isLoading = false;
        state.imageList = [];
      });
  },
});

export default AdminPortfolioImageSlice.reducer;
