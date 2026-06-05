import { useEffect, useState } from "react";
// useState => برای ذخیره داده‌ها (رزروها + تب فعال)
// useEffect => برای اجرای کد هنگام لود شدن صفحه

export default function Admin() {

    // =========================
    // STATE ها (حافظه داخلی کامپوننت)
    // =========================

    const [bookings, setBookings] = useState([]);
    // bookings => لیست تمام رزروها از سرور

    const [tab, setTab] = useState("reservations");
    // tab => مشخص می‌کند الان کدام صفحه (رزرو / آمار / خدمات) باز است

    // =========================
    // useEffect => هنگام لود صفحه اجرا می‌شود
    // =========================

    useEffect(() => {

        // بررسی لاگین بودن ادمین
        const logged = localStorage.getItem("adminLogged");

        // اگر لاگین نبود → انتقال به صفحه ورود
        if (!logged) {
            window.location.href = "/admin/login";
            return;
        }

        // اگر لاگین بود → گرفتن رزروها از سرور
        loadBookings();

    }, []);
    // [] یعنی فقط یک بار هنگام باز شدن صفحه اجرا شود

    // =========================
    // متد گرفتن رزروها از API
    // =========================
    const loadBookings = async () => {

        const res = await fetch(
            "http://localhost:5000/api/admin/reservations"
        );

        const data = await res.json();

        // 🔥 تبدیل ساعت به عدد و مرتب‌سازی
        const sorted = data.sort((a, b) => {

            const timeA = parseInt(a.hour.replace(":", ""));
            const timeB = parseInt(b.hour.replace(":", ""));

            return timeA - timeB; // صعودی (10:00 → 20:00)

        });

        setBookings(sorted);

    };
    // توضیح: این تابع دیتابیس را می‌خواند و UI را آپدیت می‌کند

    // =========================
    // متد حذف رزرو
    // =========================
    const deleteBooking = async (id) => {

        // ارسال درخواست DELETE به سرور
        await fetch(
            `http://localhost:5000/api/admin/reservations/${id}`,
            { method: "DELETE" }
        );

        // بعد از حذف → دوباره لیست را رفرش کن
        loadBookings();

    };
    // توضیح: این متد یک رزرو را از دیتابیس پاک می‌کند

    // =========================
    // متد ویرایش رزرو (فقط ساعت)
    // =========================
    const updateBooking = async (item) => {

        // گرفتن مقدار جدید از کاربر
        const newHour = prompt("ساعت جدید", item.hour);

        // اگر چیزی وارد نکرد → خروج
        if (!newHour) return;

        // ارسال تغییر به سرور
        await fetch(
            `http://localhost:5000/api/admin/reservations/${item._id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    hour: newHour
                })
            }
        );

        // بعد از آپدیت → رفرش لیست
        loadBookings();

    };
    // توضیح: فقط ساعت رزرو را تغییر می‌دهد

    // =========================
    // متد خروج از پنل
    // =========================
    const logout = () => {

        // حذف وضعیت لاگین از مرورگر
        localStorage.removeItem("adminLogged");

        // انتقال به صفحه لاگین
        window.location.href = "/admin/login";

    };
    // توضیح: کاربر را از پنل خارج می‌کند

    // =========================
    // UI (رندر صفحه)
    // =========================

    return (

        // کل صفحه (RTL فعال شده)
        <div className="admin-page" style={{ direction: "rtl", textAlign: "right" }}>

            {/* ================= HEADER ================= */}
            <div className="admin-header">

                <h2>پنل مدیریت اقدام مکانیک</h2>

                {/* دکمه خروج */}
                <button className="btn-delete" onClick={logout}>
                    خروج
                </button>

            </div>

            {/* ================= TAB MENU ================= */}
            <div className="admin-tabs">

                {/* تب رزروها */}
                <div
                    className={`admin-tab ${tab === "reservations" ? "active" : ""}`}
                    onClick={() => setTab("reservations")}
                >
                    رزروها
                </div>

                {/* تب آمار */}
                <div
                    className={`admin-tab ${tab === "stats" ? "active" : ""}`}
                    onClick={() => setTab("stats")}
                >
                    آمار روزانه
                </div>

                {/* تب خدمات */}
                <div
                    className={`admin-tab ${tab === "services" ? "active" : ""}`}
                    onClick={() => setTab("services")}
                >
                    خدمات
                </div>

            </div>

            {/* ================= TAB: STATS ================= */}
            {tab === "stats" && (

                <div className="admin-grid">

                    {/* کارت تعداد رزروها */}
                    <div className="admin-card">
                        <h3>کل رزروها</h3>
                        <p>{bookings.length}</p>
                    </div>

                    {/* کارت رزرو امروز (فعلاً ساده) */}
                    <div className="admin-card">
                        <h3>رزرو امروز</h3>
                        <p>{bookings.length}</p>
                    </div>

                    {/* کارت ساعات کاری */}
                    <div className="admin-card">
                        <h3>ساعات فعال</h3>
                        <p>9</p>
                    </div>

                </div>

            )}

            {/* ================= TAB: RESERVATIONS ================= */}
            {tab === "reservations" && (

                <div className="admin-table-wrapper">

                    {/* جدول رزروها */}
                    <table className="admin-table">

                        {/* عنوان ستون‌ها */}
                        <thead>
                            <tr>

                                {/* در RTL اول عملیات مهم‌تر است */}
                                <th>عملیات</th>
                                <th>ساعت</th>
                                <th>خدمت</th>
                                <th>خودرو</th>
                                <th>نام مشتری</th>

                            </tr>
                        </thead>

                        <tbody>

                            {/* حلقه روی تمام رزروها */}
                            {bookings.map(item => (

                                <tr key={item._id}>

                                    {/* عملیات */}
                                    <td>

                                        {/* دکمه ویرایش */}
                                        <button
                                            className="btn-edit"
                                            onClick={() => updateBooking(item)}
                                        >
                                            ویرایش
                                        </button>

                                        {/* دکمه حذف */}
                                        <button
                                            className="btn-delete"
                                            onClick={() => deleteBooking(item._id)}
                                        >
                                            حذف
                                        </button>

                                    </td>

                                    <td>{item.hour}</td>
                                    <td>{item.service}</td>
                                    <td>{item.car}</td>
                                    <td>{item.name}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {/* ================= TAB: SERVICES ================= */}
            {tab === "services" && (

                <div className="admin-card">

                    <h3>مدیریت خدمات</h3>

                    <p>
                        این بخش برای نسخه بعدی (ویرایش قیمت خدمات) استفاده می‌شود
                    </p>

                </div>

            )}

        </div>

    );

}