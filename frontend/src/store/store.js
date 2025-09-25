import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";
import adminPortfolioSlice from "./admin-slice/portfolio-slice";
import adminPortfolioImageSlice from "./admin-slice/portfolio-image-slice";
import adminContactSlice from "./admin-slice/contact-slice";

import userPortfolioSlice from "./user-slice/portfolio-slice";
import userPortfolioImageSlice from "./user-slice/portfolio-image-slice";
import userContactSlice from "./user-slice/contact-slice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    adminPortfolio: adminPortfolioSlice,
    adminPortfolioImage: adminPortfolioImageSlice,
    adminContact: adminContactSlice,

    userPortfolio: userPortfolioSlice,
    userPortfolioImage: userPortfolioImageSlice,
    userContact: userContactSlice,
  },
});

export default store;
