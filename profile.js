"use strict";
const token = localStorage.getItem("token");
if (token === null) {
    alert("Please Login First");
    window.location.href = "login.html";
}
async function loadprofile() {
    const response = await fetch("https://intern-crud-task-api.onrender.com/api/profile", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const profile = await response.json();
    console.log(profile);
    document.getElementById("fullName").value = profile.fullName || "";
    document.getElementById("gender").value = profile.gender || "";
    document.getElementById("address").value = profile.address || "";
    document.getElementById("universityName").value = profile.universityName || "";
    document.getElementById("city").value = profile.city || "";
    document.getElementById("guardianName").value = profile.guardianName || "";
    document.getElementById("guardianPhoneNumber").value = profile.guardianPhoneNumber || "";
    document.getElementById("personalMobileNumber").value = profile.personalMobileNumber || "";
    if (profile.profileUrl) {
        document.getElementById("profileImage").src = profile.profileUrl;
    }
}
async function updateProfile() {
    const address = document.getElementById("address").value;
    const universityName = document.getElementById("universityName").value;
    const city = document.getElementById("city").value;
    const guardianName = document.getElementById("guardianName").value;
    const guardianPhoneNumber = document.getElementById("guardianPhoneNumber").value;
    const personalMobileNumber = document.getElementById("personalMobileNumber").value;
    const response = await fetch("https://intern-crud-task-api.onrender.com/api/profile", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            address, universityName, city, guardianName, guardianPhoneNumber, personalMobileNumber
        })
    });
    const data = await response.json();
    console.log(data);
    alert("Profile is Updated");
    loadprofile();
}
loadprofile();
