import { Route, Routes } from "react-router-dom";
import UserLayout from "./components/user/layout";
import Home from "./pages/user/Home";
import Portfolio from "./pages/user/Portfolio";
import About from "./pages/user/About";
import AuthLayout from "./components/auth/layout";
import AuthLogin from "./pages/auth/login";
import AdminLayout from "./components/admin/layout";
import AdminPortfolio from "./pages/admin/portfolio";
import AdminImages from "./pages/admin/images";
import NotFound from "./pages/not-found";
import CheckAuth from "./components/common/checkAuth";
import AdminContact from "./pages/admin/contact";
import UnauthPage from "./pages/unauth-page";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./store/auth-slice";
import Loading from "./components/loading";
import AdminPortfolioImage from "./pages/admin/images";
import AdminUser from "./pages/admin/user";
import PortfolioImages from "./pages/user/PortfolioImages";
import Contact from "./pages/user/Contact";

const App = () => {
  const {isAuthenticated, user, isLoading} = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(checkAuth())
  },[dispatch])

  if(isLoading) return <Loading/>
  return (
    <div>
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route path="" element={<Home />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="portfolio/:id" element={<PortfolioImages />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        <Route path="/auth" element={<CheckAuth isAuthenticated={isAuthenticated} user={user}>
          <AuthLayout />
        </CheckAuth>}>
          <Route path="login" element={<AuthLogin />} />
        </Route>

        <Route path="/admin" element={<CheckAuth isAuthenticated={isAuthenticated} user={user}>
          <AdminLayout />
        </CheckAuth>}>
          <Route path="portfolio" element={<AdminPortfolio />} />
          <Route path="portfolio/:id" element={<AdminPortfolioImage />} />
          <Route path="contact" element={<AdminContact />} />
          <Route path="user" element={<AdminUser />} />
        </Route>
        <Route path="*" element={<NotFound/>}/>
        <Route path="/unauth-page" element={<UnauthPage/>}/>
      </Routes>
    </div>
  );
};

export default App;
