/// ===============================
/// AUTH CHECK
/// ===============================
const token = localStorage.getItem("token");

if (!token || token === "undefined") {

    window.location.href = "login.html";

}

/// ===============================
/// LOGOUT
/// ===============================
function logout() {

    localStorage.removeItem("token");

    window.location.href = "login.html";

}

/// ===============================
/// WELCOME MESSAGE
/// ===============================
window.addEventListener("load", () => {

    setTimeout(() => {

        alert("🛡 Welcome to Women Safety System");

    }, 1000);

});

/// ===============================
/// GET LOCATION
/// ===============================
function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition((position) => {

            document.getElementById("location").innerText =
                `Latitude: ${position.coords.latitude},
                 Longitude: ${position.coords.longitude}`;

        });

    } else {

        alert("Geolocation not supported");

    }

}

/// ===============================
/// SOS BUTTON
/// ===============================
const sosBtn =
    document.getElementById("sosBtn");

if (sosBtn) {

    sosBtn.addEventListener("click", () => {

        if (!navigator.geolocation) {

            alert("Geolocation not supported");

            return;

        }

        navigator.geolocation.getCurrentPosition(async (position) => {

            try {

                const response = await fetch(
                    "http://localhost:5000/api/sos/send",
                    {
                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json",

                            "Authorization":
                                `Bearer ${localStorage.getItem("token")}`

                        },

                        body: JSON.stringify({

                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude

                        })

                    }
                );

                const data =
                    await response.json();

                // SIREN
                const siren =
                    document.getElementById("sirenSound");

                if (siren) {

                    siren.play();

                }

                alert(
                    data.message ||
                    "SOS Triggered Successfully"
                );

            } catch (error) {

                console.log(error);

                alert("SOS Failed");

            }

        }, (error) => {

            console.log(error);

            alert("Location permission denied");

        });

    });

}

/// ===============================
/// ADD CONTACT
/// ===============================
const addContactBtn =
    document.getElementById("addContactBtn");

if (addContactBtn) {

    addContactBtn.addEventListener("click", async () => {

        const name =
            document.getElementById("contactName").value;

        const phone =
            document.getElementById("contactPhone").value;

        const email =
            document.getElementById("contactEmail").value;

        if (!name || !phone || !email) {

           alert("Please enter name, phone and email");
           return;
        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/contact/add",
                {
                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${localStorage.getItem("token")}`

                    },

                    body: JSON.stringify({
                        name,
                        phone,
                        email
                    })

                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert("Contact Added");

                document.getElementById("contactName").value = "";

                document.getElementById("contactPhone").value = "";
                document.getElementById("contactEmail").value = "";
                loadContacts();

            } else {

                alert(
                    data.message ||
                    "Failed to add contact"
                );

            }

        } catch (error) {

            console.log(error);

            alert("Failed");

        }

    });

}

/// ===============================
/// LOAD CONTACTS
/// ===============================
async function loadContacts() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/contact/all",
            {
                headers: {

                    "Authorization":
                        `Bearer ${localStorage.getItem("token")}`

                }
            }
        );

        const contacts =
            await response.json();

        const list =
            document.getElementById("contactList");

        list.innerHTML = "";

        contacts.forEach(contact => {

            const li =
                document.createElement("li");

            li.innerHTML = `

               ${contact.name}
               <br>
            📞 ${contact.phone}
               <br>
            📧 ${contact.email} 

                <button
                    onclick="deleteContact('${contact.id || contact._id}')">
                    Delete
                </button>

            `;

            list.appendChild(li);

        });

    } catch (error) {

        console.log(
            "Load contacts error:",
            error
        );

    }

}

loadContacts();

/// ===============================
/// DELETE CONTACT
/// ===============================
async function deleteContact(id) {

    const ok = confirm(
        "Are you sure you want to delete this contact?"
    );

    if (!ok) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/contact/delete/${id}`,
            {
                method: "DELETE",

                headers: {

                    "Authorization":
                        `Bearer ${localStorage.getItem("token")}`

                }

            }
        );

        const data =
            await response.json();

        alert(
            data.message ||
            "Deleted"
        );

        loadContacts();

    } catch (error) {

        console.log(error);

        alert("Delete failed");

    }

}

/// ===============================
/// LIVE MAP TRACKING
/// ===============================
let map;
let marker;

function initMap() {

    if (navigator.geolocation) {

        navigator.geolocation.watchPosition((position) => {

            const lat =
                position.coords.latitude;

            const lng =
                position.coords.longitude;

            // FIRST TIME
            if (!map) {

                map = L.map("map")
                    .setView([lat, lng], 15);

                L.tileLayer(
                    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
                    {
                        attribution:
                            "© OpenStreetMap contributors"
                    }
                ).addTo(map);

                marker = L.marker([lat, lng])
                    .addTo(map)
                    .bindPopup("You are here")
                    .openPopup();

            } else {

                // UPDATE LOCATION
                marker.setLatLng([lat, lng]);

                map.setView([lat, lng]);

            }

        });

    } else {

        alert("Geolocation not supported");

    }

}

initMap();

/// ===============================
/// VOICE ACTIVATED SOS
/// ===============================
const voiceBtn =
    document.getElementById("voiceSOSBtn");

if (voiceBtn) {

    voiceBtn.addEventListener("click", () => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            alert(
                "Voice recognition not supported"
            );

            return;

        }

        const recognition =
            new SpeechRecognition();

        recognition.lang = "en-US";

        recognition.start();

        alert(
            "🎤 Voice recognition started..."
        );

        recognition.onresult =
            async (event) => {

                const transcript =
                    event.results[0][0]
                        .transcript
                        .toLowerCase();

                console.log(
                    "VOICE:",
                    transcript
                );

                if (

                    transcript.includes("help") ||

                    transcript.includes("save me") ||

                    transcript.includes("emergency")

                ) {

                    alert(
                        "🚨 Emergency Voice Detected!"
                    );

                    navigator.geolocation.getCurrentPosition(async (position) => {

                        try {

                            const response =
                                await fetch(
                                    "http://localhost:5000/api/sos/send",
                                    {
                                        method: "POST",

                                        headers: {

                                            "Content-Type":
                                                "application/json",

                                            "Authorization":
                                                `Bearer ${localStorage.getItem("token")}`

                                        },

                                        body: JSON.stringify({

                                            latitude: position.coords.latitude,
                                            longitude: position.coords.longitude

                                        })

                                    }
                                );

                            const data =
                                await response.json();

                            alert(data.message);

                            // SIREN
                            const siren =
                                document.getElementById("sirenSound");

                            if (siren) {

                                siren.play();

                            }

                        } catch (error) {

                            console.log(error);

                            alert(
                                "Voice SOS Failed"
                            );

                        }

                    });

                } else {

                    alert(
                        "No emergency keyword detected"
                    );

                }

            };

    });

}

/// ===============================
/// SHAKE SOS
/// ===============================
let lastTriggerTime = 0;

window.addEventListener(
    "devicemotion",

    async (event) => {

        const acceleration =
            event.accelerationIncludingGravity;

        const x = acceleration.x;

        const y = acceleration.y;

        const z = acceleration.z;

        const totalForce =

            Math.abs(x) +

            Math.abs(y) +

            Math.abs(z);

        // SHAKE DETECT
        if (totalForce > 45) {

            const currentTime =
                new Date().getTime();

            // 10 sec cooldown
            if (
                currentTime -
                lastTriggerTime < 10000
            ) {
                return;
            }

            lastTriggerTime =
                currentTime;

            alert(
                "🚨 Shake Detected! SOS Triggered"
            );

            navigator.geolocation.getCurrentPosition(async (position) => {

                try {

                    const response =
                        await fetch(
                            "http://localhost:5000/api/sos/send",
                            {
                                method: "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json",

                                    "Authorization":
                                        `Bearer ${localStorage.getItem("token")}`

                                },

                                body: JSON.stringify({

                                    latitude: position.coords.latitude,
                                    longitude: position.coords.longitude

                                })

                            }
                        );

                    const data =
                        await response.json();

                    alert(data.message);

                    // SIREN
                    const siren =
                        document.getElementById("sirenSound");

                    if (siren) {

                        siren.play();

                    }

                } catch (error) {

                    console.log(error);

                    alert("Shake SOS Failed");

                }

            });

        }

    }

);

/// ===============================
/// USER PROFILE
/// ===============================
async function loadProfile() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/profile",
            {
                headers: {

                    "Authorization":
                        `Bearer ${localStorage.getItem("token")}`

                }
            }
        );

        const data =
            await response.json();

        // PROFILE
        document.getElementById("profileName")
            .innerText =
            data.name || "User";

        document.getElementById("profileEmail")
            .innerText =
            data.email || "No Email";

        // WELCOME USER
        const welcomeUser =
            document.getElementById("welcomeUser");

        if (welcomeUser) {

            welcomeUser.innerText =
                `👋 Welcome ${data.name}`;

        }

        const phoneElement =
            document.getElementById("profilePhone");

        if (phoneElement) {

            phoneElement.innerText =
                data.phone || "Not Added";

        }

        const roleElement =
            document.getElementById("profileRole");

        if (roleElement) {

            roleElement.innerText =
                data.role || "user";

        }

    } catch (error) {

        console.log(
            "Profile Error:",
            error
        );

    }

}

loadProfile();

/// ===============================
/// BUTTON CLICK EFFECT
/// ===============================
const allButtons =
    document.querySelectorAll("button");

allButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.style.transform =
            "scale(0.95)";

        setTimeout(() => {

            button.style.transform =
                "scale(1)";

        }, 150);

    });

});