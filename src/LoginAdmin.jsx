// هوک useState برای مدیریت مقدار ورودی‌ها
import { useState } from "react";

export default function LoginAdmin(){

  // ذخیره نام کاربری
  const [username,setUsername]=useState("");

  // ذخیره رمز عبور
  const [password,setPassword]=useState("");

  // تابع ورود مدیر
  const login=async()=>{

    // ارسال اطلاعات به سرور
    const res=await fetch(
      "http://localhost:5000/api/admin/login",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          username,
          password
        })
      }
    );

    // تبدیل پاسخ سرور به json
    const data=await res.json();

    // اگر ورود موفق بود
    if(data.success){

      // ذخیره وضعیت لاگین در مرورگر
      localStorage.setItem(
        "adminLogged",
        "true"
      );

      // انتقال به پنل مدیریت
      window.location.href=
        "/admin";

    }else{

      // نمایش خطا
      alert(
        "نام کاربری یا رمز عبور اشتباه است"
      );

    }

  };

  return(

    <div className="login-page">

      {/* باکس ورود */}
      <div className="login-box">

        <h1>
          ورود مدیریت
        </h1>

        {/* ورودی نام کاربری */}
        <input
          type="text"
          placeholder="نام کاربری"
          value={username}
          onChange={(e)=>
            setUsername(
              e.target.value
            )
          }
        />

        {/* ورودی رمز عبور */}
        <input
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e)=>
            setPassword(
              e.target.value
            )
          }
        />

        {/* دکمه ورود */}
        <button
          className="login-btn"
          onClick={login}
        >
          ورود
        </button>

      </div>

    </div>

  );

}