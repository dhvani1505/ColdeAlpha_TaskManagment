document.getElementById("loginForm")!
    .addEventListener("submit", async function (e: Event) {

        e.preventDefault();

        const email =
            (document.getElementById("email") as HTMLInputElement).value;

        const password =
            (document.getElementById("password") as HTMLInputElement).value;

        try {

            const response: Response = await fetch(
                "https://intern-crud-task-api.onrender.com/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            interface LoginResponse {
                accessToken?: string;
                message?: string;
            }
            const data: LoginResponse = await response.json();
            if (response.ok && data.accessToken) {

                const token: string = data.accessToken!;


                console.log("Token:", token);

                localStorage.setItem(
                    "token",
                    token
                );

                alert("Login Successful");

                window.location.href =
                    "tasks.html";

            } else {
                document.getElementById("msg")!.innerHTML = data.message || "Login Failed";
            }

        } catch (error) {

            console.log(error);
            if (error instanceof Error) {
                document.getElementById("msg")!
                    .innerHTML =
                    error.message;
            }
        }

    });


