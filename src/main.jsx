import "./index.css";
import App from "./App.jsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
// import UserProvider from "./context/UserContext.jsx";
// import ProductsProvider from "./context/ProductContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* <UserProvider>
        <ProductsProvider> */}
          <App />
        {/* </ProductsProvider>
      </UserProvider> */}
    </BrowserRouter>
  </StrictMode>,
);
