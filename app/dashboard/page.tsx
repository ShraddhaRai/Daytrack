import AddTask from "./AddTask";
export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-teal-600 text-teal-50 flex flex-col">
        <div className="px-5 pt-6 pb-4">
          <h1 className="text-2xl font-bold text-white tracking-tight">
            DayTrack
          </h1>
          <p className="mt-1 text-sm text-teal-100/70">Daily planner & tracker</p>
        </div>

        <nav className="mt-4 flex-1 px-2 space-y-1">
          <a
            href="#"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium bg-teal-500/40 text-white"
          >
            <span>Home</span>
          </a>
        </nav>

        <div className="border-t border-teal-500/40 px-5 py-4">
          <p className="text-xs text-teal-100/70">You are logged in as</p>
          <p className="text-sm font-medium">Shraddha</p>
        </div>
      </aside>

      {/* Main area */}
      <section className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between bg-teal-600 px-6 py-4">
          <div>
            <h2 className="mt-1 text-2xl font-bold text-white">Welcome back</h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex h-9 w-9 items-center justify-center rounded-full border border-teal-500/50 bg-teal-500/30 text-white text-sm hover:bg-teal-500/50">
              ?
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full border border-teal-500/50 bg-teal-500/30 text-white text-sm hover:bg-teal-500/50">
              ⚙
            </button>
          </div>
        </header>

        {/* Page content */}
        <AddTask />
      </section>
    </div>
  );
}
