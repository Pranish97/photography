import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";
import adminPortfolioSlice from "./admin-slice/portfolio-slice";
import adminPortfolioImageSlice from "./admin-slice/portfolio-image-slice";

import userPortfolioSlice from "./user-slice/portfolio-slice";
import userPortfolioImageSlice from "./user-slice/portfolio-image-slice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    adminPortfolio: adminPortfolioSlice,
    adminPortfolioImage: adminPortfolioImageSlice,

    userPortfolio: userPortfolioSlice,
    userPortfolioImage: userPortfolioImageSlice,
  },
});

export default store;
