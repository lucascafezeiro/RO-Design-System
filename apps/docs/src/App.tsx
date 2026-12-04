import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { TopBar } from "./components/TopBar";
import { SidebarContent } from "./components/Sidebar";
import { Home } from "./pages/Home";
import { ComponentPage } from "./pages/ComponentPage";

export function App() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar onToggleMenu={() => setMenuAberto(true)} />

      <div className="mx-auto flex max-w-screen-2xl">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-zinc-200 px-3 py-6 md:block">
          <SidebarContent />
        </aside>

        {menuAberto && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setMenuAberto(false)}
              aria-hidden="true"
            />
            <div className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-white p-4 shadow-xl">
              <SidebarContent onNavigate={() => setMenuAberto(false)} />
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-8 md:px-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/components/:slug" element={<ComponentPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
