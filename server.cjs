// کتابخانه ساخت وب سرور
const express = require("express");

// اجازه ارتباط React با سرور
const cors = require("cors");

// دیتابیس سبک فایل محور
const Datastore = require("nedb-promises");

// مدیریت مسیر فایل‌ها
const path = require("path");

// ساخت برنامه Express
const app = express();

// فعال سازی json
app.use(express.json());

// فعال سازی cors
app.use(cors());

// دیتابیس رزروها
const reservationsDb = Datastore.create({
  filename: path.join(
    __dirname,
    "reservations.db"
  ),
  autoload: true
});

// دیتابیس خدمات
const servicesDb = Datastore.create({
  filename: path.join(
    __dirname,
    "services.db"
  ),
  autoload: true
});

// ایجاد سرویس‌های اولیه
const seedServices = async () => {

  const count =
    await servicesDb.count({});

  if(count > 0) return;

  await servicesDb.insert([
    {
      name:"تعویض روغن تخصصی",
      price:"۱,۲۰۰,۰۰۰"
    },
    {
      name:"دیاگ و عیب‌یابی",
      price:"۸۰۰,۰۰۰"
    },
    {
      name:"سرویس سیستم ترمز",
      price:"۱,۹۰۰,۰۰۰"
    },
    {
      name:"بررسی گیربکس",
      price:"۲,۸۰۰,۰۰۰"
    },
    {
      name:"شارژ گاز کولر",
      price:"۱,۵۰۰,۰۰۰"
    },
    {
      name:"تنظیم فرمان و جلوبندی",
      price:"۹۵۰,۰۰۰"
    },
    {
      name:"تست و تعویض باتری",
      price:"۴۰۰,۰۰۰"
    },
    {
      name:"پولیش و سرامیک",
      price:"۵,۵۰۰,۰۰۰"
    },
    {
      name:"نصب تجهیزات جانبی",
      price:"توافقی"
    },
    {
      name:"اورهال کامل موتور",
      price:"۷,۹۰۰,۰۰۰"
    }
  ]);

};

// اجرای اولیه
seedServices();


// ========================
// رزرو مشتری
// ========================

// دریافت ساعت‌های رزرو شده
app.get(
  "/api/reservations",
  async(req,res)=>{

    try{

      const docs =
        await reservationsDb.find({});

      const hours =
        docs.map(item=>item.hour);

      res.json(hours);

    }catch(err){

      res.status(500).json(err);

    }

  }
);

// ثبت رزرو جدید
app.post(
  "/api/book",
  async(req,res)=>{

    try{

      const booking =
        await reservationsDb.insert(
          req.body
        );

      res.status(201).json(
        booking
      );

    }catch(err){

      res.status(500).json(err);

    }

  }
);


// ========================
// خدمات تعمیرگاه
// ========================

// دریافت خدمات
app.get(
  "/api/services",
  async(req,res)=>{

    try{

      const services =
        await servicesDb.find({});

      res.json(
        services
      );

    }catch(err){

      res.status(500).json(err);

    }

  }
);


// ========================
// ورود مدیر
// ========================

app.post(
  "/api/admin/login",
  (req,res)=>{

    const {
      username,
      password
    } = req.body;

    if(
      username==="admin" &&
      password==="123456"
    ){

      return res.json({
        success:true
      });

    }

    res.status(401).json({
      success:false
    });

  }
);


// ========================
// پنل مدیریت رزروها
// ========================

// دریافت همه رزروها
app.get(
  "/api/admin/reservations",
  async(req,res)=>{

    try{

      const docs =
        await reservationsDb.find({});

      res.json(
        docs
      );

    }catch(err){

      res.status(500).json(err);

    }

  }
);

// حذف رزرو
app.delete(
  "/api/admin/reservations/:id",
  async(req,res)=>{

    try{

      await reservationsDb.remove({
        _id:req.params.id
      });

      res.json({
        success:true
      });

    }catch(err){

      res.status(500).json(err);

    }

  }
);

// ویرایش رزرو
app.put(
  "/api/admin/reservations/:id",
  async(req,res)=>{

    try{

      await reservationsDb.update(
        {
          _id:req.params.id
        },
        {
          $set:req.body
        }
      );

      res.json({
        success:true
      });

    }catch(err){

      res.status(500).json(err);

    }

  }
);


// ========================
// مدیریت خدمات
// ========================

// تغییر قیمت سرویس
app.put(
  "/api/admin/services/:id",
  async(req,res)=>{

    try{

      await servicesDb.update(
        {
          _id:req.params.id
        },
        {
          $set:{
            price:req.body.price
          }
        }
      );

      res.json({
        success:true
      });

    }catch(err){

      res.status(500).json(err);

    }

  }
);


// ========================
// اجرای سرور
// ========================

const PORT = 5000;

app.listen(
  PORT,
  ()=>{

    console.log(
      `Server running on port ${PORT}`
    );

  }
);

// کتابخانه زمان‌بندی کارها
const cron = require("node-cron");

// ===============================
// آرشیو روزانه + ریست رزروها
// ===============================

cron.schedule("0 23 * * *", async () => {

  console.log("⏰ شروع عملیات پایان روز...");

  try {

    //  گرفتن همه رزروهای امروز
    const allBookings = await db.find({});

    // اگر چیزی نبود کاری نکن
    if (allBookings.length === 0) return;

    //  ساخت یک آرشیو ساده از روز
    const archive = {
      date: new Date().toISOString().split("T")[0],
      totalBookings: allBookings.length,
      data: allBookings
    };

    //  ذخیره آرشیو در یک فایل جدا داخل دیتابیس
    const archiveDb = require("nedb-promises").create({
      filename: __dirname + "/archive.db",
      autoload: true
    });

    await archiveDb.insert(archive);

    console.log("📦 آرشیو روزانه ذخیره شد");

    //  پاک کردن رزروهای امروز
    await db.remove({}, { multi: true });

    console.log("🧹 رزروهای روز پاک شد - شروع روز جدید");

  } catch (err) {

    console.log("❌ خطا در ریست روزانه:", err);

  }

});