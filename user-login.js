// ======================================
// USER LOGIN
// ======================================

// Check Login
checkLogin();

// ======================================
// ELEMENTS
// ======================================

const mobileSection = document.getElementById("mobileSection");
const otpSection = document.getElementById("otpSection");

const mobileInput = document.getElementById("mobile");
const otpInput = document.getElementById("otp");

const sendOtpBtn = document.getElementById("sendOtpBtn");
const verifyOtpBtn = document.getElementById("verifyOtpBtn");
const resendOtpBtn = document.getElementById("resendOtpBtn");

const generatedOtp = document.getElementById("generatedOtp");

// ======================================
// SEND OTP
// ======================================

sendOtpBtn.addEventListener("click", function () {

    const mobile = mobileInput.value.trim();

    if (!/^[6-9]\d{9}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;

    }

    generateOTP();

    localStorage.setItem("userMobile", mobile);

    mobileSection.style.display = "none";
    otpSection.style.display = "block";

});

// ======================================
// RESEND OTP
// ======================================

resendOtpBtn.addEventListener("click", function () {

    generateOTP();

});

// ======================================
// GENERATE OTP
// ======================================

function generateOTP() {

    const otp = Math.floor(10000 + Math.random() * 90000).toString();

    localStorage.setItem("demoOTP", otp);

    generatedOtp.textContent = otp;

}

// ======================================
// VERIFY OTP
// ======================================

verifyOtpBtn.addEventListener("click", function () {

    const enteredOTP = otpInput.value.trim();

    const savedOTP = localStorage.getItem("demoOTP");

    if (enteredOTP === "") {

        alert("Please enter Captcha.");

        return;

    }

    if (enteredOTP !== savedOTP) {

        alert("Invalid Captcha!");

        return;

    }

    localStorage.setItem("userLoggedIn", "true");

    localStorage.removeItem("demoOTP");

    alert("Login Successful!");

    window.location.href = "user-dashboard.html";

});

// ======================================
// CHECK LOGIN
// ======================================

function checkLogin() {

    if (localStorage.getItem("userLoggedIn") === "true") {

        window.location.href = "user-dashboard.html";

    }

}

// ======================================
// LOGOUT
// ======================================

function logoutUser() {

    localStorage.removeItem("userLoggedIn");
    localStorage.removeItem("userMobile");
    localStorage.removeItem("demoOTP");

    window.location.href = "user-login.html";

}