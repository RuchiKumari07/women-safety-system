const token = localStorage.getItem("token");

if (!token) {


window.location.href = "login.html";


}

// ================= LOAD DASHBOARD =================
async function loadDashboard() {


try {

    const response = await fetch(
        "http://localhost:5000/api/admin/dashboard",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    // TOTALS
    document.getElementById("totalUsers").innerText =
        data.totalUsers;

    document.getElementById("totalSOS").innerText =
        data.totalSOS;

    // USERS TABLE
    const usersTable =
        document.getElementById("usersTable");

    usersTable.innerHTML = "";

    data.users.forEach(user => {

        usersTable.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
            </tr>
        `;

    });

    // SOS TABLE
    const sosTable =
        document.getElementById("sosTable");

    sosTable.innerHTML = "";

    data.sosAlerts.forEach(alert => {

        sosTable.innerHTML += `
            <tr>
                <td>${alert.id}</td>
                <td>${alert.userId}</td>
                <td>${alert.latitude}</td>
                <td>${alert.longitude}</td>
                <td>${alert.status}</td>
            </tr>
        `;

    });

} catch (error) {

    console.log(error);

    alert("Failed to load dashboard");

}


}

// ================= LOGOUT =================
function logout() {


localStorage.removeItem("token");

window.location.href = "login.html";


}

loadDashboard();
