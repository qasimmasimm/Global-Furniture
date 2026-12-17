import { Outlet } from "react-router-dom";
import Footer from "../components/footer";
import Navbarr from "../components/navbar";

export default function Mainlayout() {
  return (
    <>
      <Navbarr />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
