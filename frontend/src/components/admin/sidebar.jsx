import { Fragment } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  UserRound,
} from "lucide-react";
import {Sheet, SheetContent, SheetHeader, SheetTitle} from "../ui/sheet"
import { FaBriefcase, FaPhoneAlt } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";

const adminSideBarMenu = [
  {
    id: "portfolio",
    label: "Portfolio",
    path: "/admin/portfolio",
    icon: <FaBriefcase />,
  },
  {
    id: "contact",
    label: "Contact",
    path: "/admin/contact",
    icon: <FaPhoneAlt />,
  },
  {
    id: "user",
    label: "User",
    path: "/admin/user",
    icon: <UserRound />,
  },
];

function MenuItems({setOpen}) {

    console.log(setOpen ,'setopen')
  return (
    <nav className="mt-8 flex-col flex gap-4 cursor-pointer">
      {adminSideBarMenu.map((menuItem) => (
        <NavLink
          key={menuItem.id}
          to={menuItem.path}
          onClick={ () => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2 text-lg hover:bg-custom-green-hover hover:text-white ${
              isActive ? "bg-custom-green-hover text-white" : ""
            }`
          }
        >
          {menuItem.icon}
          <span>{menuItem.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

function AdminSideBar({open, setOpen}) {
  const navigate = useNavigate();
  return (
    <Fragment>
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent side="left" className="w-64 px-5 ">
                <div className="flex flex-col h-full">
                    <SheetHeader className="border-b">
                        <SheetTitle onClick={() => navigate("/admin/dashboard")}>
                            <h1 className="flex gap-3 text-2xl  items-center"><MdAdminPanelSettings/>Admin Panel</h1>
                        </SheetTitle>
                    </SheetHeader>
                    <MenuItems/>
                </div>
            </SheetContent>
        </Sheet>
      <aside className="hidden w-64 flex-col border-r  border-gray-300 bg-background p-6 lg:flex ">
        <div
          onClick={() => navigate("/admin/dashboard")}
          className="flex cursor-pointer items-center gap-2 font-bold text-2xl"
        >
          <MdAdminPanelSettings /> Admin Panel
        </div>
        <MenuItems setOpen={setOpen} />
      </aside>
    </Fragment>
  );
}

export default AdminSideBar;
