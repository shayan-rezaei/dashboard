import { FaTriangleExclamation } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const Exit = () => {
  return (
    <div className="flex h-screen bg-gray-200">
      <div className="m-auto rounded-xl bg-white px-32 py-10">
        <FaTriangleExclamation className="mx-auto text-7xl text-amber-300" />
        <h1 className="mt-3">شما از داشبورد خارج شده اید!</h1>
        <NavLink to="/">
          <h1 className="mt-10 cursor-pointer rounded-xl bg-sky-400 px-8 py-2 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl">
            بازگشت به داشبورد
          </h1>
        </NavLink>
      </div>
    </div>
  );
};

export default Exit;
