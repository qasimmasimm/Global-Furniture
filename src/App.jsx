import { Suspense, lazy, useContext } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import { UserContext } from "./context/UserContext";
import Mainlayout from "./layout/mainlayout";
import Home from "./pages/home";

const Services = lazy(() => import("./pages/services"));
const Furniture = lazy(() => import("./pages/furniture"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ProductDetails = lazy(() => import("./components/ProductDetails"));

// const Login = lazy(() => import("./pages/auth/login"));
// const Signup = lazy(() => import("./pages/auth/signup"));

// const AdminLayout = lazy(() => import("./layout/adminlayout"));
// const Dashboard = lazy(() => import("./admin/dashboard"));

function EmptyPage() {
  return <div className="min-vh-100" />;
}

function NotFoundPage() {
  return (
    <div className="product-not-found d-flex flex-column align-items-center justify-content-center text-center py-5 px-3">
      <h2 className="font-serif brand-text mb-2">Page Not Found</h2>
      <p className="muted-copy mb-4">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="home-btn rounded-pill text-decoration-none">
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  const { user,loading } = useContext(UserContext);
  return (
    <Suspense fallback={<div className="main-content" />}>
      <Routes>
        <Route path="/" element={<Mainlayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="furniture" element={<Furniture />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="furniture/product/:id" element={<ProductDetails />} />
          <Route path="shipping-policy" element={<EmptyPage />} />
          <Route path="terms-conditions" element={<EmptyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        {/* <Route path="login" element={<Login />} />
        <Route path="register" element={<Signup />} />

        <Route
          path="/admin"
          element={
            loading ? (
              <div>Loading...</div>
            ) : user?.role === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<Dashboard />} />
        </Route> */}
      </Routes>
    </Suspense>
  );
}

export default App;
