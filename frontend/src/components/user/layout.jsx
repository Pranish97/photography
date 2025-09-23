import { Outlet } from "react-router";

import { Fragment } from "react";
import Navbar from "./Navbar";

const UserLayout = () => {
  return (
    <Fragment >
        <Navbar />
        <div className="font-montserrat">
            <Outlet/>
        </div>
    </Fragment>
  )
}

export default UserLayout