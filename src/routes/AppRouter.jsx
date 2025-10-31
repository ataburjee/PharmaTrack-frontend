import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import Dashboard from "../pages/Dashboard";
import Medicines from "../pages/Medicines";
import Analytics from "../pages/Analytics";
import Alerts from "../pages/Alerts";
import Suppliers from "../pages/Suppliers";
import Orders from "../pages/Orders";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Help from "../pages/Help";
import LandingPage from "../pages/LandingPage";
import PrivateRoute from "./PrivateRoute";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/login" element={ <Login /> } />
        <Route path="/register" element={ <Register /> } />
        {/* <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} /> */}

        {/* <Route element={ <PrivateRoute /> }> */}
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
          </Route>
        {/* </Route> */}

      </Routes>

    </BrowserRouter>  
  );
}
