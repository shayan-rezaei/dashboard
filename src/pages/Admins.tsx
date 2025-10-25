import { FaTrashCan } from "react-icons/fa6";
import { IoMdPersonAdd } from "react-icons/io";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";

import SideBar from "../components/SideBar";
import useAdminStore from "../stores/useAdminStore";

type Admin = {
  id: number;
  name: string;
  role: string;
};

const Admins = () => {
  const [admin, setAdmin] = useState({
    id: Date.now(),
    name: "",
    role: "مدیر",
  });

  const admins = useAdminStore((state) => state.admin);
  const addAdmin = useAdminStore((state) => state.addAdmin);
  const removeAdmin = useAdminStore((state) => state.removeAdmin);

  const handleAddAdmin = (admin: Admin) => {
    if (admin.name === "") {
      toast.error("نام کاربر رو وارد کنید!");
    } else {
      addAdmin(admin);
      toast.success(`${admin.name} در نقش ${admin.role} با موفقیت افزوده شد!`);
      setAdmin({
        id: Date.now(),
        name: "",
        role: "مدیر",
      });
    }
  };

  const handleRemoveAdmin = (admin: Admin) => {
    removeAdmin(admin);
    toast.success(`${admin.name} در نقش ${admin.role} با موفقیت حذف شد!`);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-200">
      <Toaster position="top-center" reverseOrder={false} />
      <SideBar />
      <div className="mx-auto overflow-y-auto text-center">
        <div className="mx-auto mt-5 w-xs rounded-lg bg-white p-3 shadow-lg sm:w-lg md:w-xl lg:w-2xl xl:w-4xl 2xl:w-7xl">
          <div className="mt-5 mb-2 flex justify-between">
            <h1 className="w-2xl font-semibold">نام کاربر</h1>
            <h1 className="w-2xl font-semibold">نقش</h1>
            <h1 className="w-2xl font-semibold">وضعیت</h1>
            <h1 className="w-2xl font-semibold">حذف کاربر</h1>
          </div>
          <hr />
          <div className="my-5 flex items-center justify-between">
            <h1 className="w-2xl">شما</h1>
            <div className="flex w-2xl justify-center">
              <div className="rounded-2xl bg-green-100 px-5 py-1">
                <h1 className="text-green-600">مدیر</h1>
              </div>
            </div>
            <div className="flex w-2xl items-center justify-center gap-2">
              <span className="size-3 animate-ping rounded-full bg-green-500"></span>
              <h1>آنلاین</h1>
            </div>
            <div className="flex w-2xl items-center justify-center gap-2">
              <button className="mx-auto flex cursor-not-allowed items-center gap-2 rounded-xl bg-gray-300 px-3 py-2 font-semibold text-white transition-all duration-300 hover:shadow-xl lg:mx-0 lg:mt-0">
                <FaTrashCan className="text-lg" />
                حذف
              </button>
            </div>
          </div>
          {admins.map((admin) => (
            <div
              className="my-5 flex items-center justify-between"
              key={admin.id}
            >
              <h1 className="w-2xl">{admin.name}</h1>
              <div className="flex w-2xl justify-center">
                <div
                  className={`rounded-2xl px-5 py-1 ${
                    admin.role === "مدیر"
                      ? "bg-green-100"
                      : admin.role === "نویسنده"
                        ? "bg-sky-100"
                        : admin.role === "فروشنده"
                          ? "bg-orange-100"
                          : ""
                  }`}
                >
                  <h1
                    className={`${
                      admin.role === "مدیر"
                        ? "text-green-500"
                        : admin.role === "نویسنده"
                          ? "text-sky-500"
                          : admin.role === "فروشنده"
                            ? "text-orange-500"
                            : ""
                    }`}
                  >
                    {admin.role}
                  </h1>
                </div>
              </div>
              <div className="flex w-2xl items-center justify-center gap-2">
                <span className="size-3 rounded-full bg-rose-500"></span>
                <h1>آفلاین</h1>
              </div>
              <div className="flex w-2xl items-center justify-center gap-2">
                <button
                  onClick={() => handleRemoveAdmin(admin)}
                  className="mx-auto flex cursor-pointer items-center gap-2 rounded-xl bg-rose-500 px-3 py-2 font-semibold text-white transition-all duration-300 hover:shadow-xl lg:mx-0 lg:mt-0"
                >
                  <FaTrashCan className="text-lg" />
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-5 mb-10 w-xs rounded-lg bg-white p-3 shadow-lg sm:w-lg md:w-xl lg:w-2xl xl:w-4xl 2xl:w-7xl">
          <div className="items-center justify-between gap-7 p-3 lg:flex">
            <div className="gap-5 lg:flex">
              <div className="items-center gap-3 lg:flex">
                <h1 className="font-bold">نام کاربر:</h1>
                <input
                  onChange={(e) => setAdmin({ ...admin, name: e.target.value })}
                  value={admin.name}
                  type="text"
                  className="rounded-md border px-3 py-1 outline-0"
                />
              </div>
              <div className="items-center gap-3 lg:flex">
                <h1 className="mt-5 font-bold lg:mt-0">نقش:</h1>
                <select
                  onChange={(e) => setAdmin({ ...admin, role: e.target.value })}
                  value={admin.role}
                  className="rounded-md border px-2 py-1 outline-0"
                >
                  <option>مدیر</option>
                  <option>نویسنده</option>
                  <option>فروشنده</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => handleAddAdmin(admin)}
              className="mx-auto mt-10 flex cursor-pointer items-center gap-2 rounded-xl bg-sky-400 px-8 py-2 text-lg font-semibold text-white transition-all duration-300 hover:shadow-xl lg:mx-0 lg:mt-0"
            >
              <IoMdPersonAdd className="text-2xl" />
              افزودن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admins;
