import { useContext } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { UserContext } from "../../provider/AuthProvider";
import { toast } from "react-toastify";
import { IoHome } from "react-icons/io5";
import { MdDashboard, MdPayments, MdReviews, MdSettings } from "react-icons/md";
import {
  FaBus,
  FaMoneyBill,
  FaRoute,
  FaSignOutAlt,
  FaUser,
  FaUsers,
} from "react-icons/fa";
import { BsBuildings } from "react-icons/bs";
import { RiGalleryFill } from "react-icons/ri";
import { BiEnvelope, BiSolidCoupon } from "react-icons/bi";
import { FaGear } from "react-icons/fa6";

const dashboardLinks = [
  { text: "Home", href: "/", icon: IoHome },
  { text: "Dashboard", href: "/admin", icon: MdDashboard },
  { text: "Bus Routes", href: "/admin/bus-routes", icon: FaRoute },
  { text: "Units", href: "/admin/units", icon: BsBuildings },
  { text: "Buses", href: "/admin/buses", icon: FaBus },
  { text: "Bookings", href: "/admin/bookings", icon: FaMoneyBill },
  { text: "Payments", href: "/admin/payments", icon: MdPayments },
  { text: "Gallery", href: "/admin/gallery", icon: RiGalleryFill },
  { text: "Messages", href: "/admin/messages", icon: BiEnvelope },
  { text: "Reviews", href: "/admin/reviews", icon: MdReviews },
  { text: "Coupons", href: "/admin/coupons", icon: BiSolidCoupon },
  { text: "Users", href: "/admin/users", icon: FaUsers },
  { text: "Settings", href: "/admin/settings", icon: MdSettings },
];
const Dashboard = () => {
  const settings = JSON.parse(localStorage.getItem("settings"));
  console.log(settings);
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);
  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setUser(null);
    navigate("/");
  };
  return (
    <>
      <div>
        <div className="drawer lg:drawer-open">
          <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content h-[calc(100vh-2px)] overflow-auto ">
            <div
              data-theme="light"
              className=" navbar shadow-md sticky top-0 z-[99] bg-gradient-to-l from-teal-700  to-teal-600"
            >
              <div className="flex-1">
                <label htmlFor="my-drawer-2" className=" text-white lg:hidden">
                  <GiHamburgerMenu size={20} />
                </label>
                <Link
                  to={"/"}
                  className=" lg:hidden text-white block w-full pb-1 text-2xl"
                >
                  <img
                    src={settings?.siteLogo}
                    className=" mx-auto md:mx-4 h-10 sm:h-12"
                    alt=""
                  />
                </Link>
              </div>
              <div className="flex-none sm:gap-2 mx-10">
                <div className="hidden md:block form-control">
                  <input
                    type="text"
                    placeholder="Search"
                    className="input input-bordered w-24 md:w-auto"
                  />
                </div>
              </div>
            </div>
            {/* Page content here */}
            <div className="p-4 lg:p-8 h-[calc(100vh-80px)] overflow-auto ">
              <Outlet></Outlet>
            </div>
          </div>
          <div className="drawer-side  h-full">
            <label
              htmlFor="my-drawer-2"
              aria-label="close sidebar"
              className="drawer-overlay"
            ></label>
            <ul
              style={{ minHeight: "calc(100vh - 2px)" }}
              className="menu bg-teal-700 overflow-hidden  text-white font-medium text-base    w-80 p-4"
            >
              {/* Sidebar content here */}
              <Link
                to={"/"}
                className="  text-white block w-full pb-1 text-2xl"
              >
                <img
                  src={settings?.siteLogo}
                  className=" mx-auto h-10 sm:h-12"
                  alt=""
                />
              </Link>
              <hr className="my-4" />
              {dashboardLinks?.map((link, index) => {
                return (
                  <NavLink
                    key={index}
                    to={link?.href}
                    end
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "font-bold  text-white p-1 bg-teal-900 rounded-sm"
                          : ""
                      } p-2 flex items-center gap-4
                    `
                    }
                  >
                    {link?.icon && <link.icon className="text-lg" />}
                    <span className="uppercase">{link?.text}</span>
                  </NavLink>
                );
              })}
              <div className="flex gap-2  bg-teal-800 rounded mt-auto">
                <div className="dropdown dropdown-top w-full py-2">
                  <div
                    tabIndex={0}
                    role="button"
                    className=" w-full items-center btn-ghost hover:bg-transparent gap-2 px-4 flex"
                  >
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS Navbar component"
                        src="/assets/profile.jpg"
                        className="rounded-full"
                      />
                    </div>
                    <div className="text-start">
                      <p className="text-zinc-300 font-semibold text-sm sm:text-base">
                        {user?.userName}
                      </p>
                      <p className="text-zinc-300 font-semibold text-xs sm:text-sm">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <ul
                    tabIndex={0}
                    className="menu menu-base dropdown-content bg-teal-800  rounded-t  mt-3 w-full p-2 shadow"
                  >
                    <li>
                      <Link to={""} className="">
                        <FaUser></FaUser>Profile
                      </Link>
                    </li>
                    <li>
                      <Link to={"/admin/settings"}>
                        <FaGear></FaGear>Settings
                      </Link>
                    </li>
                    <li>
                      <button onClick={handleLogout}>
                        <FaSignOutAlt></FaSignOutAlt>Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
