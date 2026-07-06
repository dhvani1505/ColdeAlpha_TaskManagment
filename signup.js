"use strict";
document.getElementById("signupForm")
    .addEventListener("submit", async function (e) {
    e.preventDefault();
    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    try {
        const response = await fetch("https://intern-crud-task-api.onrender.com/api/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName,
                email,
                password,
                gender
            })
        });
        const data = await response.json();
        if (response.ok) {
            document.getElementById("msg")
                .innerHTML = "Signup Successful";
            alert("Signup Successful");
        }
        else {
            document.getElementById("msg")
                .innerHTML =
                data.message ||
                    JSON.stringify(data);
            alert(data.message ||
                JSON.stringify(data));
        }
    }
    catch (error) {
        console.error(error);
        if (error instanceof Error) {
            document.getElementById("msg")
                .innerHTML = error.message;
        }
    }
});
