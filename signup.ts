
document.getElementById("signupForm")!
    .addEventListener("submit", async function (e: Event) {

        e.preventDefault();

        const fullName =
            (document.getElementById("fullName") as HTMLInputElement).value;

        const email =
            (document.getElementById("email") as HTMLInputElement).value;

        const password =
            (document.getElementById("password") as HTMLInputElement).value;

        const gender =
            (document.querySelector(
                'input[name="gender"]:checked'
            ) as HTMLInputElement).value;

        try {
            const response: Response = await fetch(
                "https://intern-crud-task-api.onrender.com/api/auth/signup",
                {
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
                }
            );
            interface signupresponse {

                message: string,
                auth?: {
                    id: string,
                    email: string
                },
                profile?: {
                    fullName: string,
                    gender: string,
                    universityName: string
                };
            }


            const data: signupresponse = await response.json();


            if (response.ok) {

                document.getElementById("msg")!
                    .innerHTML = "Signup Successful";

                alert("Signup Successful");

            } else {

                document.getElementById("msg")!
                    .innerHTML =
                    data.message ||
                    JSON.stringify(data);

                alert(
                    data.message ||
                    JSON.stringify(data)
                );
            }

        }
        catch (error) {

            console.error(error);
            if (error instanceof Error) {
                document.getElementById("msg")!
                    .innerHTML = error.message;
            }
        }
    });
