import { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTiktok,
  FaGraduationCap,
  FaPhoneAlt,
} from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { FaHome, FaUser, FaBriefcase } from "react-icons/fa";
import { VscLightbulbSparkle } from "react-icons/vsc";
import {Button} from "../ui/button"
import { Link } from "react-router";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    {
      id: 1,
      title: "Home",
      icon: <FaHome />,
      link: "/",
    },
    {
      id: 2,
      title: "Portfolio",
      icon: <FaBriefcase />,
      link:"/portfolio"
    },
    {
      id: 3,
      title: "About Me",
      icon: <FaUser />,
      link:"/about"
    },
  ];

  const bottomLinks = [
    {
      id: 1,
      title: "Experience",
      icon: <VscLightbulbSparkle />,
      path: "/experience",
    },
    {
      id: 2,
      title: "Education",
      icon: <FaGraduationCap />,
      path: "/education",
    },
    {
      id: 3,
      title: "Contact",
      icon: <FaPhoneAlt />,
      path: "/contact",
    },
  ];

  return (
    <div className="navbar absolute top-0 left-0 w-full flex justify-between items-center px-6 py-4 z-50 bg-black">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white text-3xl z-50"
      >
        {isOpen ? (
          <IoMdClose
            size={40}
            className="hover:bg-black hover:text-white bg-custom-green text-white rounded-4xl text-4xl transition p-2 cursor-pointer"
          />
        ) : (
          <RxHamburgerMenu
            size={40}
            className="hover:bg-black bg-custom-green hover:text-white text-white rounded-4xl cursor-pointer text-4xl transition p-2"
          />
        )}
      </button>

      {isOpen ? (
        <h1 className="text-white text-lg font-bold tracking-widest z-50">
          Buthey Vibes!
        </h1>
      ) : (
        <h1 className="text-white text-lg font-bold tracking-widest">
          Buthey Vibes!
        </h1>
      )}


      {isOpen ? (
        <Link to="/portfolio" className="z-50" onClick={() => setIsOpen(false)}>
        <Button className="bg-custom-green text-white hover:bg-black cursor-pointer px-4 py-3 rounded-full font-medium">
          Explore
        </Button>
        </Link>
        
      ) : (
        <Link to="/portfolio">
        <Button className="bg-custom-green text-white hover:bg-black cursor-pointer px-4 py-3 rounded-full font-medium">
          Explore
        </Button>
        </Link>
      )}

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-95 flex flex-col justify-center items-center text-white">
          <ul className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-16 text-4xl font-bold text-center">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.link}
                className="hover:text-gray-400 cursor-pointer flex gap-3 "
              >
                {item.icon}
                {item.title}
              </a>
            ))}
          </ul>

          <div className="mt-16 flex space-x-8 text-base tracking-widest">
            {bottomLinks.map((link) => (
              <a
                key={link}
                href={link.path}
                className="hover:text-gray-400 flex justify-center items-center gap-3"
              >
                {link.icon}
                {link.title}
              </a>
            ))}
          </div>

          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col space-y-10 text-xl">
            <FaInstagram className="hover:text-gray-400 hover:scale-110 cursor-pointer" />
            <FaTiktok className="hover:text-gray-400 hover:scale-110  cursor-pointer" />
            <FaFacebookF className="hover:text-gray-400 hover:scale-110 cursor-pointer" />
            <FaYoutube className="hover:text-gray-400 hover:scale-110 cursor-pointer" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
