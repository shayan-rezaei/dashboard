import { FaChartBar, FaReact, FaUser, FaUserGroup } from "react-icons/fa6";
import { MdLogout } from "react-icons/md";
import { NavLink, type NavLinkRenderProps } from "react-router-dom";
import { LuListTodo } from "react-icons/lu";

import Logo from "./Logo";
import Version from "./Version";

const SideBar = () => {
  return (
    <div className="flex h-screen flex-col justify-between bg-gray-100 p-3 shadow-xl sm:w-1/7">
      <div className="space-y-2">
        <Logo>
          <FaReact className="text-6xl text-sky-400 transition-all duration-300 hover:-rotate-180" />
          <h1 className="hidden text-3xl font-black text-sky-400 sm:block">
            داشبورد
          </h1>
        </Logo>
        <NavLink
          to="/"
          className={({ isActive }: NavLinkRenderProps) =>
            isActive
              ? "flex w-full cursor-pointer items-center gap-3 rounded-lg bg-gray-300 p-3 transition-all duration-200"
              : "flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-gray-300"
          }
        >
          <FaChartBar className="text-2xl" />
          <span className="hidden sm:block sm:flex-1 sm:font-semibold">
            وضعیت
          </span>
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }: NavLinkRenderProps) =>
            isActive
              ? "flex w-full cursor-pointer items-center gap-3 rounded-lg bg-gray-300 p-3 transition-all duration-200"
              : "flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-gray-300"
          }
        >
          <LuListTodo className="text-2xl" />
          <span className="hidden sm:block sm:flex-1 sm:font-semibold">
            وظایف
          </span>
        </NavLink>
        <NavLink
          to="/admins"
          className={({ isActive }: NavLinkRenderProps) =>
            isActive
              ? "flex w-full cursor-pointer items-center gap-3 rounded-lg bg-gray-300 p-3 transition-all duration-200"
              : "flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-gray-300"
          }
        >
          <FaUser className="text-2xl" />
          <span className="hidden sm:block sm:flex-1 sm:font-semibold">
            ادمین‌ها
          </span>
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }: NavLinkRenderProps) =>
            isActive
              ? "flex w-full cursor-pointer items-center gap-3 rounded-lg bg-gray-300 p-3 transition-all duration-200"
              : "flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-gray-300"
          }
        >
          <FaUserGroup className="text-2xl" />
          <span className="hidden sm:block sm:flex-1 sm:font-semibold">
            کاربران
          </span>
        </NavLink>
      </div>
      <div>
        <NavLink
          to="/exit"
          className={({ isActive }: NavLinkRenderProps) =>
            isActive
              ? "flex w-full cursor-pointer items-center gap-3 rounded-lg bg-gray-300 p-3 transition-all duration-200"
              : "flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-gray-300"
          }
        >
          <MdLogout className="text-2xl" />
          <span className="hidden sm:block sm:flex-1 sm:font-semibold">
            خروج
          </span>
        </NavLink>
        <Version />
      </div>
    </div>
  );
};

export default SideBar;
