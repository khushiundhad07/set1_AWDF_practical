import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import OrderPage from "./pages/OrderPage";

const AdminPanel = lazy(() => import("./pages/AdminPanel"));

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<HomePage />} />

        {/* Restaurants Page */}
        <Route path="/restaurants" element={<RestaurantsPage />} />

        {/* Protected Order Page */}
        <Route
          path="/order"
          element={
            <ProtectedRoute>
              <OrderPage />
            </ProtectedRoute>
          }
        />

        {/* Lazy-loaded Admin Panel */}
        <Route
          path="/admin"
          element={
            <Suspense fallback={<p>Loading Admin Panel...</p>}>
              <AdminPanel />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;