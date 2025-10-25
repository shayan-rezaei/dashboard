import { useQuery } from "@tanstack/react-query";
import OrbitProgress from "react-loading-indicators/OrbitProgress";

import SideBar from "../components/SideBar";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

const Users = () => {
  const queryKey = ["users"];
  const queryFn = () => {
    return fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
      res.json(),
    );
  };

  const { data, isPending } = useQuery<User[]>({ queryKey, queryFn });

  return (
    <div className="flex h-screen overflow-hidden bg-gray-200">
      <SideBar />
      {isPending ? (
        <div className="mx-auto mt-5">
          <OrbitProgress color="#01beff" size="medium" text="" textColor="" />
        </div>
      ) : (
        <div className="mx-auto mt-5 overflow-y-auto">
          <h1 className="mb-3 text-xl font-semibold">کاربران:</h1>
          <div className="xl:grid-cols-4xl grid gap-3 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            {data?.map((user) => (
              <div key={user.id} className="rounded-2xl bg-white p-1">
                <h1 className="bg-white px-1 py-2">نام: {user.name}</h1>
                <h1 className="bg-white px-1 py-2">
                  نام کاربری: {user.username}
                </h1>
                <h1 className="bg-white px-1 py-2">ایمیل: {user.email}</h1>
                <h1 className="bg-white px-1 py-2">
                  محل زندگی: {user.address.city}
                </h1>
                <h1 className="bg-white px-1 py-2">شماره تماس: {user.phone}</h1>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
