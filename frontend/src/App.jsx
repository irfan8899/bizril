import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

// USER PAGES
import Home from "./pages/user/Home";
import CheckStatus from "./pages/user/CheckStatus";
import LoginUser from "./pages/user/LoginUser";
import RegisterUser from "./pages/user/RegisterUser";
import Tentang from "./pages/user/Tentang";
import ServiceDetail from "./pages/user/ServiceDetail";
import UnitDetail from "./pages/user/UnitDetail";
import BookingFlow from "./pages/user/booking/BookingFlow";
import MyBooking from "./pages/user/MyBooking";
import TicketPage from "./pages/user/TicketPage";
import PaymentSuccess from "./pages/user/PaymentSuccess";

// TAMBAHAN
import VisiMisi from "./pages/user/VisiMisi";
import Struktur from "./pages/user/Struktur";
import Gedung from "./pages/user/Gedung";
import EventPage from "./pages/user/EventPage";
import Custom from "./pages/user/Custom";
import Blog from "./pages/user/Blog";
import FAQ from "./pages/user/FAQ";
import TestimoniPage from "./pages/user/TestimoniPage";
import Kontak from "./pages/user/Kontak";

// ADMIN
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import PaymentList from "./pages/admin/PaymentList";
import Services from "./pages/admin/Services";
import Units from "./pages/admin/Units";
import Reports from "./pages/admin/Reports";
import AdminUsers from "./pages/admin/AdminUsers";
import BookingList from "./pages/admin/BookingList";
import Events from "./pages/admin/Events";

// GUARDS
import AdminLayout from "./components/admin/AdminLayout";
import PrivateRoute from "./routes/PrivateRoute";
import RoleRoute from "./routes/RoleRoute";
import UserRoute from "./routes/UserRoute";

//////////////////////////////////////////////////
// WRAPPER (BIAR NAVBAR HILANG DI ADMIN)
//////////////////////////////////////////////////
function AppWrapper() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isLoginPage = location.pathname === "/admin/login";

  return (
    <>
      {!isAdminRoute && !isLoginPage && <Navbar />}
      
      {/* ✅ PERBAIKAN: className="h-20" bukan "20" */}
      {!isAdminRoute && !isLoginPage && <div className="h-"></div>}

      <Routes>
        {/* ================= USER PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/cek-status" element={<CheckStatus />} />

        <Route path="/login" element={<LoginUser />} />
        <Route path="/user/login" element={<LoginUser />} />

        <Route path="/register" element={<RegisterUser />} />
        <Route path="/user/register" element={<RegisterUser />} />

        <Route path="/layanan/:id" element={<ServiceDetail />} />
        <Route path="/unit/:id" element={<UnitDetail />} />

        <Route path="/my-booking" element={<MyBooking />} />
        <Route path="/ticket/:id" element={<TicketPage />} />

        <Route path="/payment-success" element={<PaymentSuccess />} />

        {/* PROFIL */}
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/visi-misi" element={<VisiMisi />} />
        <Route path="/struktur" element={<Struktur />} />

        {/* LAYANAN */}
        <Route path="/gedung" element={<Navigate to="/layanan/gedung" replace />} />
        <Route path="/layanan/gedung" element={<Gedung />} />
        
        <Route path="/event" element={<Navigate to="/layanan/event" replace />} />
        <Route path="/layanan/event" element={<EventPage />} />
        
        <Route path="/custom" element={<Navigate to="/layanan/custom" replace />} />
        <Route path="/layanan/custom" element={<Custom />} />

        {/* INFORMASI */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/testimoni" element={<TestimoniPage />} />
        <Route path="/kontak" element={<Kontak />} />

        {/* ================= USER PRIVATE ================= */}
        <Route
          path="/booking"
          element={
            <UserRoute>
              <BookingFlow />
            </UserRoute>
          }
        />

        <Route
          path="/user/bookings"
          element={
            <UserRoute>
              <MyBooking />
            </UserRoute>
          }
        />

        {/* ================= ADMIN ================= */}
        <Route path="/admin/login" element={<Login />} />

        <Route
          path="/admin/bookings"
          element={
            <PrivateRoute roles={["SUPER_ADMIN", "ADMIN_OPS"]}>
              <BookingList />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <PrivateRoute roles={["SUPER_ADMIN", "ADMIN_OPS"]}>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="payments" element={<PaymentList />} />
          <Route path="reports" element={<Reports />} />

          <Route
            path="services"
            element={
              <RoleRoute allow={["SUPER_ADMIN"]}>
                <Services />
              </RoleRoute>
            }
          />

          <Route
            path="units"
            element={
              <RoleRoute allow={["SUPER_ADMIN"]}>
                <Units />
              </RoleRoute>
            }
          />

          <Route
            path="admins"
            element={
              <RoleRoute allow={["SUPER_ADMIN"]}>
                <AdminUsers />
              </RoleRoute>
            }
          />

          <Route
            path="events"
            element={
              <RoleRoute allow={["SUPER_ADMIN"]}>
                <Events />
              </RoleRoute>
            }
          />
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

// 404 Component
function NotFound() {
  const navigate = useNavigate();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-8xl font-bold text-[#D4AF37]">404</div>
      <h1 className="mt-4 text-2xl font-semibold text-gray-800">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-gray-500">Maaf, halaman yang Anda cari tidak tersedia.</p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-2 mt-6 text-white bg-[#D4AF37] rounded-lg hover:bg-[#C59B27] transition-colors"
      >
        Kembali ke Beranda
      </button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}