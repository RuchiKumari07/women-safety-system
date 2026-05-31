const token = localStorage.getItem("token");

if (!token) {


window.location.href = "login.html";


}

// ================= LOAD PROFILE =================
async function loadProfile() {


try {

    const response = await fetch(
        "http://localhost:5000/api/user/profile",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const user = await response.json();

    document.getElementById("name").value = user.name || "";

    document.getElementById("phone").value = user.phone || "";

    document.getElementById("email").innerText =
        "Email: " + user.email;

    document.getElementById("role").innerText =
        "Role: " + user.role;

} catch (error) {

    console.log(error);

}


}

// ================= UPDATE PROFILE =================
async function updateProfile() {


try {

    const response = await fetch(
        "http://localhost:5000/api/user/update",
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                name: document.getElementById("name").value,
                phone: document.getElementById("phone").value
            })
        }
    );

    const data = await response.json();

    alert(data.message);

} catch (error) {

    console.log(error);

}


}

// ================= LOGOUT =================
function logout() {


localStorage.removeItem("token");

window.location.href = "login.html";

}

loadProfile();
