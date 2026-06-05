// وارد کردن React
import React from "react";

// اتصال React به صفحه HTML
import ReactDOM from "react-dom/client";

// کتابخانه مدیریت مسیرها
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// صفحه اصلی سایت
import App from "./App";

// پنل مدیریت
import Admin from "./Admin";

// صفحه ورود مدیر
import LoginAdmin from "./LoginAdmin";

// فایل استایل سراسری
import "./index.css";

// ساخت ریشه برنامه و اتصال به div#root
ReactDOM.createRoot(
  document.getElementById("root")
).render(

  // فعال‌سازی سیستم مسیریابی
  <BrowserRouter>

    {/* تعریف مسیرهای سایت */}
    <Routes>

      {/* صفحه اصلی مشتری */}
      <Route
        path="/"
        element={<App />}
      />

      {/* پنل مدیریت */}
      <Route
        path="/admin"
        element={<Admin />}
      />

      {/* صفحه ورود مدیر */}
      <Route
        path="/admin/login"
        element={<LoginAdmin />}
      />

    </Routes>

  </BrowserRouter>

);