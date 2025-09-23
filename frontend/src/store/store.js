import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";
import adminPortfolioSlice from "./admin-slice/portfolio-slice";
import userPortfolioSlice from "./user-slice/portfolio-slice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    adminPortfolio: adminPortfolioSlice,

    userPortfolio: userPortfolioSlice,
  },
});

export default store;
