import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  portfolioList: [],
};

export const addPortfolio = createAsyncThunk(
  "/admin/addPortfolio",
  async (formData) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/portfolio/add",
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  }
);

export const getAllPortfolio = createAsyncThunk(
  "/admin/getAllPortfolio",
  async () => {
    const response = await axios.get(
      "http://localhost:5000/api/admin/portfolio/get"
    );
    return response.data;
  }
);

export const editPortfolio = createAsyncThunk(
  "/admin/editPortfolio",
  async ({ id, formData }) => {
    const response = await axios.put(
      `http://localhost:5000/api/admin/portfolio/update/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  }
);

export const deletePortfolio = createAsyncThunk(
  "/admin/deletePortfolio",
  async (id) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/portfolio/delete/${id}`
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
        state.portfolioList = action.payload.data;
      })
      .addCase(getAllPortfolio.rejected, (state) => {
        state.isLoading = false;
        state.portfolioList = [];
      });
  },
});

export default AdminPortfolioSlice.reducer;
