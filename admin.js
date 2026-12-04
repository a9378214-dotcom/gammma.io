
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const loginButton = document.getElementById("login-button");

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  loginButton.disabled = true;
  loginButton.textContent = "Memeriksa...";
  loginMessage.textContent = "";

  try {
    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

    if (error) throw error;

    const { data: profile, error: profileError } =
      await supabaseClient
        .from("profiles")
        .select("role, full_name")
        .eq("id", data.user.id)
        .single();

    if (profileError || !profile) {
      await supabaseClient.auth.signOut();
      throw new Error("Profil pengguna tidak ditemukan.");
    }

    if (!["owner", "admin"].includes(profile.role)) {
      await supabaseClient.auth.signOut();
      throw new Error("Akun ini tidak memiliki akses dashboard.");
    }

    loginMessage.style.color = "#39734a";
    loginMessage.textContent = "Login berhasil. Mengalihkan...";

    window.location.href = "dashboard.html";

  } catch (error) {
    loginMessage.style.color = "#b44343";
    loginMessage.textContent =
      error.message || "Terjadi kesalahan saat login.";

    loginButton.disabled = false;
    loginButton.textContent = "Masuk Dashboard";
  }
});
