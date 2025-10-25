import {
  FaCartShopping,
  FaHandshake,
  FaMoneyBill,
  FaUserGroup,
} from "react-icons/fa6";

import SideBar from "../components/SideBar";
import Card from "../components/Card";
import LineChart from "../components/HorizontalBars";
import PieActiveArcFrontEnd from "../components/PieActiveArcFrontEnd";
import PieActiveArcBackEnd from "../components/PieActiveArcBackEnd";
import BasicLineChart from "../components/BasicLineChart";

const Status = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-200">
      <SideBar />
      <div className="mx-auto flex flex-col overflow-y-auto">
        <div className="mx-auto mt-5 grid h-fit grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Card>
            <div className="rounded-full bg-indigo-200 p-4">
              <FaUserGroup className="text-4xl text-indigo-500" />
            </div>
            <h1 className="text-2xl font-black">123456</h1>
            <h1>کاربر فعال</h1>
          </Card>
          <Card>
            <div className="rounded-full bg-green-200 p-4">
              <FaMoneyBill className="text-4xl text-green-500" />
            </div>
            <h1 className="text-2xl font-black">123/000 ریال</h1>
            <h1>درآمد خالص</h1>
          </Card>
          <Card>
            <div className="rounded-full bg-sky-200 p-4">
              <FaHandshake className="text-4xl text-sky-500" />
            </div>
            <h1 className="text-2xl font-black">123456</h1>
            <h1>مشتری</h1>
          </Card>
          <Card>
            <div className="rounded-full bg-rose-200 p-4">
              <FaCartShopping className="text-4xl text-rose-500" />
            </div>
            <h1 className="text-2xl font-black">123456</h1>
            <h1>محصولات فروخته شده</h1>
          </Card>
        </div>
        <div className="max-w-6xl gap-5 xl:flex">
          <div
            dir="ltr"
            className="mx-auto mt-5 w-64 rounded-xl bg-white p-3 shadow-lg transition-all duration-300 hover:shadow-2xl sm:w-xl lg:w-2xl xl:w-3xl"
          >
            <h1 className="text-center">نمودار فروش در یکسال گذشته</h1>
            <LineChart />
          </div>
          <div
            dir="ltr"
            className="mx-auto mt-5 w-72 rounded-xl bg-white p-3 shadow-lg transition-all duration-300 hover:shadow-2xl sm:w-xl lg:w-2xl xl:w-3xl"
          >
            <h1 className="text-center">نمودار محصولات فروش رفته</h1>
            <PieActiveArcFrontEnd />
            <PieActiveArcBackEnd />
          </div>
        </div>
        <div
          dir="ltr"
          className="mx-auto mt-5 w-72 rounded-xl bg-white p-3 shadow-lg transition-all duration-300 hover:shadow-2xl sm:w-xl lg:w-2xl xl:w-3xl"
        >
          <h1 className="text-center">نمودار درآمد خالص</h1>
          <BasicLineChart />
        </div>
      </div>
    </div>
  );
};

export default Status;
