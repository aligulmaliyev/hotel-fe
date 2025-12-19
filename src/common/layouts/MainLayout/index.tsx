import { Outlet } from "react-router";
import { Sidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";

export const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-3 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
