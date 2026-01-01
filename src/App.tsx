import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Sell from "./routes/Sell";
import Admin from "./routes/Admin";
import Dashboard from "./routes/Dashboard";
import PhoneAuth from "./components/PhoneAuth";
import ProtectedRoute from "./components/ProtectedRoute";
import SchedulePickup from "./routes/SchedulePickup";
import AdminRoute from "./components/AdminRoute";
import OrderSummary from "./routes/OrderSummary";
import HelpWidget from "./components/HelpWidget";
import Contact from "./routes/Contact";
import AdminOrderDetails from "./routes/AdminOrderDetails";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Partner from "./routes/Partner";


function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<PhoneAuth />} />
      <Route path="/partner" element={<Partner />} />


        {/* USER PROTECTED */}
        <Route
          path="/sell"
          element={
            <ProtectedRoute>
              <Sell />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sell/schedule"
          element={
            <ProtectedRoute>
              <SchedulePickup />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order/:orderId"
          element={
            <ProtectedRoute>
              <OrderSummary />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

 {/* ✅ CONTACT ROUTE (PUBLIC) */}
  <Route path="/contact" element={<Contact />} />

        {/* ADMIN ONLY */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />
        <Route
  path="/admin/order/:orderId"
  element={
    <AdminRoute>
      <AdminOrderDetails />
    </AdminRoute>
  }
/>

      </Routes>

      {/* GLOBAL HELP */}
      <HelpWidget />
      <Footer />
    </>

    
  );
  
}

export default App;
