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

            // Login user
            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email: email,
                    password: password
                });

            if (error) throw error;

            const user = data.user;

            // Get user role from Supabase
            const { data: profile, error: profileError } =
                await supabaseClient
                    .from("profiles")
                    .select("role")
                    .eq("id", user.id)
                    .maybeSingle();

            if (profileError) throw profileError;

            if (!profile) {
                throw new Error("User profile not found.");
            }

            message.style.color = "green";
            message.textContent = "Login successful!";

            // Redirect according to role
            if (profile.role === "admin") {

                window.location.href = "admin-dashboard.html";

            } else {

                window.location.href = "farmer-dashboard.html";

            }

        } catch (error) {

            message.style.color = "red";
            message.textContent = error.message;

        } finally {

            button.disabled = false;

        }

    });

}
