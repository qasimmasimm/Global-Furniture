import { Outlet } from "react-router-dom";

export default function AdminLayout() {

  return (
    <div className="">
        <main>
          <Outlet />
        </main>
      </div>
  );
}
