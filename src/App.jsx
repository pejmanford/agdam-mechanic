import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {

  // وضعیت ثبت موفق نوبت
  const [booked, setBooked] = useState(false);

  // ساعت‌های رزرو شده
  const [reservedHours, setReservedHours] = useState([]);

  // خدمات دریافتی از دیتابیس
  const [services, setServices] = useState([]);

  // لیست خودروهای قابل انتخاب
  const cars = [
    "پژو 405","پژو پارس","پژو 206","پژو 206 SD","پژو 207",
    "سمند LX","سمند سورن","سورن پلاس",
    "رانا","رانا پلاس",
    "دنا","دنا پلاس","دنا توربو",
    "تارا دستی","تارا اتومات",
    "پراید 111","پراید 131","پراید 132",
    "تیبا","تیبا 2",
    "ساینا","ساینا S",
    "کوییک","کوییک S",
    "شاهین",
    "اطلس",
    "سهند",
    "ام وی ام 110","ام وی ام 315","ام وی ام X22","ام وی ام X33","ام وی ام X55",
    "آریزو 5","آریزو 6","آریزو 8",
    "تیگو 5","تیگو 7","تیگو 8 پرو",
    "جک J4","جک J5","جک S3","جک S5","جک J7",
    "فیدلیتی","دیگنیتی",
    "لاماری ایما",
    "فونیکس FX",
    "ریسپکت",
    "KMC J7","KMC K7","KMC T8",
    "فردا T5","فردا SX5"
  ];

  // ساعت‌های کاری تعمیرگاه
  const workingHours = [
    "10:00",
    "11:00",
    "12:00",
    "13:00-15:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00"
  ];

  // هنگام بارگذاری صفحه اجرا می‌شود
  useEffect(() => {
    loadReservedHours();
    loadServices();
  }, []);

  // دریافت ساعت‌های رزرو شده
  const loadReservedHours = () => {
    fetch("http://localhost:5000/api/reservations")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setReservedHours(data);
        }
      })
      .catch(() => {
        console.log("Server Error");
      });
  };

  // دریافت خدمات از سرور
  const loadServices = () => {
    fetch("http://localhost:5000/api/services")
      .then(res => res.json())
      .then(data => {
        setServices(data);
      })
      .catch(() => {
        console.log("Service Error");
      });
  };

  // ثبت نوبت جدید
  const handleBooking = async (e) => {

    // جلوگیری از رفرش شدن صفحه
    e.preventDefault();

    // ساخت آبجکت اطلاعات فرم
    const formData = {
      name: e.target.customerName.value,
      car: e.target.carModel.value,
      service: e.target.service.value,
      hour: e.target.hour.value
    };

    try {

      // ارسال اطلاعات به بک‌اند
      const response = await fetch(
        "http://localhost:5000/api/book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      // در صورت ثبت موفق
      if (response.ok) {

        // افزودن ساعت به لیست رزروها
        setReservedHours([
          ...reservedHours,
          formData.hour
        ]);

        // نمایش پیام موفقیت
        setBooked(true);
      }

    } catch {

      alert("خطا در ارتباط با سرور");

    }
  };

  return (
    <div className="agdam-app">

      {/* هدر سایت */}
      <header className="agdam-hero">
        <p className="hero-badge">Professional Auto Service</p>
        <h1 className="hero-title">اقدام مکانیک</h1>
        <p className="hero-desc">
          ارائه خدمات تخصصی برای تمامی خودروهای داخلی و وارداتی
        </p>
      </header>

      {/* نمایش خدمات تعمیرگاه */}
      <div className="services-container">

        {services.map(service => (

          <div
            key={service._id}
            className="service-card"
          >

            <h3>{service.name}</h3>

            <p className="service-price">
              {service.price} تومان
            </p>

            <span className="service-tag">
              قطعات تایید شده
            </span>

          </div>

        ))}

      </div>

      {/* بخش رزرو آنلاین */}
      <div className="booking-section">

        <h2 className="section-title">
          رزرو آنلاین نوبت تعمیرگاه
        </h2>

        {!booked ? (

          <form
            onSubmit={handleBooking}
            className="booking-form"
          >

            {/* نام مشتری */}
            <div className="field-group">
              <label>نام و نام خانوادگی</label>
              <input
                name="customerName"
                placeholder="مثال: علی احمدی"
                required
              />
            </div>

            {/* انتخاب خودرو */}
            <div className="field-group">
              <label>نوع خودرو</label>

              <select
                name="carModel"
                required
              >

                <option value="">
                  انتخاب خودرو
                </option>

                {cars.map(car => (
                  <option
                    key={car}
                    value={car}
                  >
                    {car}
                  </option>
                ))}

              </select>
            </div>

            {/* انتخاب سرویس */}
            <div className="field-group">
              <label>سرویس مورد نظر</label>

              <select
                name="service"
                required
              >

                <option value="">
                  انتخاب کنید
                </option>

                {services.map(service => (
                  <option
                    key={service._id}
                    value={service.name}
                  >
                    {service.name}
                  </option>
                ))}

              </select>
            </div>

            {/* انتخاب ساعت مراجعه */}
            <div className="field-group">
              <label>زمان پیشنهادی حضور</label>

              <select
                name="hour"
                required
              >

                <option value="">
                  انتخاب ساعت
                </option>

                {workingHours.map(hour => (

                  <option
                    key={hour}
                    value={hour}
                    disabled={
                      hour === "13:00-15:00" ||
                      reservedHours.includes(hour)
                    }
                  >

                    {
                      hour === "13:00-15:00"
                        ? "13:00 تا 15:00 (وقت استراحت)"
                        : `ساعت ${hour} ${
                            reservedHours.includes(hour)
                              ? "(تکمیل ظرفیت)"
                              : ""
                          }`
                    }

                  </option>

                ))}

              </select>
            </div>

            {/* دکمه ثبت */}
            <button
              type="submit"
              className="btn-main"
            >
              تایید و ثبت نوبت نهایی
            </button>

          </form>

        ) : (

          <div className="booking-success">

            <h3>
              نوبت شما با موفقیت رزرو شد
            </h3>

            <button
              onClick={() => setBooked(false)}
              className="btn-main"
            >
              ثبت نوبت جدید
            </button>

          </div>

        )}

      </div>

      {/* فوتر سایت */}
      <footer className="footer-area">
        <p className="footer-text-bold">
          مرکز خدمات فنی خودرویی اقدام مکانیک
        </p>

        <p className="footer-text-light">
          ارائه دهنده راهکارهای نوین نگهداری خودرو
        </p>
      </footer>

    </div>
  );
}

