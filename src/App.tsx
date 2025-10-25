import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";

import Status from "./pages/Status";
import Admins from "./pages/Admins";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
import Exit from "./pages/Exit";

const queryClient = new QueryClient();

const App = () => {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/" element={<Status />} />
          <Route path="/admins" element={<Admins />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/users" element={<Users />} />
          <Route path="/exit" element={<Exit />} />
        </Routes>
      </QueryClientProvider>
    </div>
  );
};

export default App;
