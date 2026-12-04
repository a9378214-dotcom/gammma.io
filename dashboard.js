
document.addEventListener("DOMContentLoaded", async function () {
  const userName = document.getElementById("user-name");
  const userRole = document.getElementById("user-role");
  const logoutButton = document.getElementById("logout-button");
  const accountMenu = document.getElementById("account-menu");
  const accountSection = document.getElementById("akun");

  // Periksa sesi login
  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError || !sessionData.session) {
    window.location.href = "admin.html";
    return;
  }

  const user = sessionData.session.user;

  // Ambil profil pengguna
  const { data: profile, error: profileError } =
    await supabaseClient
      .from("profiles")
      .select("role, full_name")
      .eq("id", user.id)
      .single();

  if (profileError || !profile) {
    await supabaseClient.auth.signOut();
    window.location.href = "admin.html";
    return;
  }

  // Periksa hak akses
  if (!["owner", "admin"].includes(profile.role)) {
    await supabaseClient.auth.signOut();
    window.location.href = "admin.html";
    return;
  }

  // Tampilkan identitas pengguna
  userName.textContent = profile.full_name || user.email;
  userRole.textContent = profile.role;

  // Menu pengelolaan akun hanya untuk owner
  if (profile.role !== "owner") {
    accountMenu.style.display = "none";
    accountSection.style.display = "none";
  }

  // Tombol logout
  logoutButton.addEventListener("click", async function () {
    logoutButton.disabled = true;
    logoutButton.textContent = "Keluar...";

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert("Gagal keluar: " + error.message);
      logoutButton.disabled = false;
      logoutButton.textContent = "Keluar";
      return;
    }

    window.location.href = "admin.html";
  });
});
