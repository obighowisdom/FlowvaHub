import Topbar from "@/components/MenuBars/Topbar";
import Sidebar from "@/components/MenuBars/Sidebar";

export default function MainLayout({
  children,
}) {
  return (
    
      <div className="bg-gray-50">
        <Sidebar />

        <div className="lg:ml-64 min-h-screen">
          <Topbar />

          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
   
  );
}

