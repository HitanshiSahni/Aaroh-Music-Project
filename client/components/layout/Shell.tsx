import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Shell() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-aurora">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block sticky top-0 h-screen p-4">
          <div className="glass rounded-2xl h-full overflow-hidden">
            <Sidebar />
          </div>
        </aside>
        <div className="min-h-screen flex flex-col">
          <header className="p-4 lg:p-6">
            <div className="glass rounded-2xl">
              <Topbar />
            </div>
          </header>
          <main className="px-4 lg:px-6 pb-8">
            <div className="grid">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
