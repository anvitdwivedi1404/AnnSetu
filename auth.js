const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");
        const button = document.getElementById("loginButton");

        button.disabled = true;
        message.textContent = "Logging in...";

        try {

            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email: email,
                    password: password
                });

            if (error) throw error;

            message.style.color = "green";
            message.textContent = "Login successful!";

            window.location.href = "farmer-dashboard.html";

        } catch (error) {

            message.style.color = "red";
            message.textContent = error.message;

        } finally {

            button.disabled = false;

        }

    });

}