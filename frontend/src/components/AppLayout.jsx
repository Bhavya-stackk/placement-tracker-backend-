import Sidebar from "./Sidebar";

// Wraps every authenticated page with the sidebar and consistent spacing.
const AppLayout = ({ children }) => {
  return (
    <div className="md:flex min-h-screen bg-surface">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">{children}</main>
    </div>
  );
};

export default AppLayout;
