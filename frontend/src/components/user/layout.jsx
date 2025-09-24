import { Outlet } from "react-router";

import { Fragment } from "react";
import Navbar from "./Navbar";

const UserLayout = () => {
  return (
    <Fragment >
        <Navbar />
        <div className="flex-1 flex-col flex font-montserrat">
            <Outlet/>
        </div>
    </Fragment>
  )
}

export default UserLayout