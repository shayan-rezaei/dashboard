import { create } from "zustand";
import { persist } from "zustand/middleware";

type Admin = {
  id: number;
  name: string;
  role: string;
};

type adminStore = {
  admin: Admin[];
  addAdmin: (admin: Admin) => void;
  removeAdmin: (admin: Admin) => void;
};

const useAdminStore = create<adminStore>()(
  persist(
    (set) => ({
      admin: [],
      addAdmin: (admin) => set((state) => ({ admin: [...state.admin, admin] })),
      removeAdmin: (admin) =>
        set((state) => ({
          admin: state.admin.filter((item) => item.id !== admin.id),
        })),
    }),
    { name: "admin-storage" },
  ),
);

export default useAdminStore;
