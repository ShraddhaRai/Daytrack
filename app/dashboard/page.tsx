export default function DashboardPage() {
  return (
  <div className="flex min-h-screen">
  {/* Sidebar */}
  <aside className="w-64 bg-teal-600 text-teal-50 flex flex-col">
  <div className="px-5 pt-6 pb-4">
  <h1 className="text-2xl font-bold text-white tracking-tight">
    DayTrack
  </h1>
  <p className="mt-1 text-sm text-teal-100/70">
    Daily planner & tracker
  </p>
</div>
  </aside>
  
  
  {/* Main area */}
  <section className="flex-1 bg-white">
  {/* dashboard main content */}
  </section>
  </div>
  );
  }