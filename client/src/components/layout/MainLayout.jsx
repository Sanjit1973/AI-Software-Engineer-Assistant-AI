import Sidebar from "./Sidebar";


const MainLayout = ({children}) => {

  return (
    <div className="flex bg-slate-950 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-6">
        {children}
      </div>

    </div>
  );

};


export default MainLayout;