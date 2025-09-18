import { Route, Routes } from "react-router";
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

const App = () => {
  const isAuthenticated = false;
  const user = null
  return (
    <div>
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route path="" element={<Home />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="about" element={<About />} />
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
          <Route path="images" element={<AdminImages />} />
          <Route path="images" element={<AdminContact />} />
        </Route>
        <Route path="*" element={<NotFound/>}/>
        <Route path="/unauth-page" element={<UnauthPage/>}/>
      </Routes>
    </div>
  );
};

export default App;
