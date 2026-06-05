// ==========================================
// 1. نظام التنقل بين الواجهات (Navigation)
// ==========================================

function goToDoctorLogin() {
    window.location.href = "login.html";
}

function goToPatientForm() {
    window.location.href = "patient_form.html";
}

function loginToDashboard() {
    // هنا يمكن إضافة فحص لكلمة المرور مستقبلاً
    window.location.href = "doctor_dashboard.html";
}

// ==========================================
// 2. نظام النصائح العشوائية (في واجهة المريض)
// ==========================================

const diabetesTips = [
    "قد يكون من المفيد تناول اللحم مرة أسبوعياً بشرط أن يكون قليل الدهون.",
    "شرب الماء بكميات كافية يساعد في تحسين مستويات السكر في الدم.",
    "المشي لمدة 30 دقيقة يومياً يقلل من مقاومة الأنسولين.",
    "تناول الخضروات الورقية يساعد في تنظيم امتصاص السكر.",
    "تجنب السكريات المضافة في المشروبات الساخنة.",
    "النوم الكافي ليلاً يساعد الجسم على تنظيم الهرمونات بشكل أفضل."
];

function displayRandomTip() {
    const tipElement = document.getElementById('tipText');
    if (tipElement) {
        const randomIndex = Math.floor(Math.random() * diabetesTips.length);
        tipElement.innerText = diabetesTips[randomIndex];
    }
}

// ==========================================
// 3. معالجة البيانات (إرسال النموذج)
// ==========================================

function sendData() {
    // محاكاة لعملية جمع البيانات وإرسالها
    alert("تم إرسال بيانات المريض بنجاح إلى قاعدة بيانات الطبيب.");
    
    // يمكن إعادة توجيه المستخدم للصفحة الرئيسية بعد الإرسال
    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);
}

// ==========================================
// 4. تشغيل الوظائف عند تحميل الصفحة
// ==========================================

window.onload = function() {
    // إذا كانت هذه واجهة المريض، اعرض نصيحة
    displayRandomTip();
};
// ==========
// تسجيل الدخول
// ===========
// بيانات الدخول الافتراضية (كمثال بسيط)
const usersList = [
    { user: "tamara", pass: "t123456", name: "تمارا مقاط" },
    { user: "anas", pass: "123456", name: "انس الجزار" },
    { user: "admin", pass: "1234", name: "احمد الصليبي" }
];

function checkLogin() {
    // جلب القيم من الحقول
    const userField = document.getElementById('username').value;
    const passField = document.getElementById('password').value;

    // التحقق من صحة البيانات
    const foundUser = usersList.find(u => u.user === userField && u.pass === passField);

   if (foundUser) {
        // تخزين اسم الطبيب لعرضه في لوحة التحكم لاحقاً
        sessionStorage.setItem("doctorName", foundUser.name);
        sessionStorage.setItem("isLoggedIn", "true");

        alert("أهلاً بك " + foundUser.name);
        window.location.href = "doctor.html";
    } else {
        alert("اسم المستخدم أو كلمة المرور غير صحيحة!");
        document.getElementById('password').value = "";
    }
}