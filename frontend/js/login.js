const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const loginData = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            }
        );

        const data = await response.json();

        console.log("LOGIN RESPONSE:", data); // 🔥 DEBUG

        if (response.ok && data.token) {

            // Save token properly
            localStorage.setItem("token", data.token);

            document.getElementById("message").innerText =
                "Login Successful";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } else {
            document.getElementById("message").innerText =
                data.message || "Login failed";
        }

    } catch (error) {
        console.log(error);
        document.getElementById("message").innerText =
            "Login Failed";
    }
});