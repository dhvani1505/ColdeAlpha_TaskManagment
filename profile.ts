
const profileToken: string | null = localStorage.getItem("profileToken");

if (profileToken === null) {
    alert("Please Login First");
    window.location.href = "login.html";
}
async function loadprofile() {
    const response: Response = await fetch("https://intern-crud-task-api.onrender.com/api/profile", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${profileToken}`

        }

    });
    const profile: any = await response.json();
    console.log(profile);
    (document.getElementById("fullName") as HTMLInputElement).value = profile.fullName || "";
    (document.getElementById("gender") as HTMLInputElement).value = profile.gender || "";
    (document.getElementById("address") as HTMLInputElement).value = profile.address || "";
    (document.getElementById("universityName") as HTMLInputElement).value = profile.universityName || "";
    (document.getElementById("city") as HTMLInputElement).value = profile.city || "";
    (document.getElementById("guardianName") as HTMLInputElement).value = profile.guardianName || "";
    (document.getElementById("guardianPhoneNumber") as HTMLInputElement).value = profile.guardianPhoneNumber || "";
    (document.getElementById("personalMobileNumber") as HTMLInputElement).value = profile.personalMobileNumber || "";
    if (profile.profileUrl) {
        (document.getElementById("profileImage") as HTMLImageElement).src = profile.profileUrl;
    }
}

async function updateProfile() {
    const address: string = (document.getElementById("address") as HTMLInputElement).value;
    const universityName: string = (document.getElementById("universityName") as HTMLInputElement).value;
    const city: string = (document.getElementById("city") as HTMLInputElement).value;
    const guardianName: string = (document.getElementById("guardianName") as HTMLInputElement).value;
    const guardianPhoneNumber: string = (document.getElementById("guardianPhoneNumber") as HTMLInputElement).value;
    const personalMobileNumber: string = (document.getElementById("personalMobileNumber") as HTMLInputElement).value;
    const response: Response = await fetch(
        "https://intern-crud-task-api.onrender.com/api/profile", {
        method: "PATCH",
        headers: {

            "Content-Type": "application/json",
            Authorization: `Bearer ${profileToken}`
        },
        body: JSON.stringify({
            address, universityName, city, guardianName, guardianPhoneNumber, personalMobileNumber
        })
    }
    );
    interface res {


        id: string;
        authId: string;
        fullName: string;
        gender: string;
        profileUrl: string,
        address: string,
        universityName: string,
        city: string,
        guardianName: string,
        guardianPhoneNumber: string,
        personalMobileNumber: string
    }
    const data: res = await response.json();
    console.log(data);
    alert("Profile is Updated");
    loadprofile();
}
loadprofile();