
document.addEventListener("DOMContentLoaded", async function () {
  const userName = document.getElementById("user-name");
  const userRole = document.getElementById("user-role");
  const logoutButton = document.getElementById("logout-button");
  const accountMenu = document.getElementById("account-menu");

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page-section");

  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");

  // FORM PROFIL WEBSITE
  const profileForm = document.getElementById("profile-form");
  const saveProfileButton = document.getElementById("save-profile-button");
  const profileMessage = document.getElementById("profile-message");

  const pageInformation = {
    dashboard: {
      title: "Dashboard",
      subtitle: "Pengelolaan Website Gama Decoration"
    },
    profil: {
      title: "Profil Website",
      subtitle: "Kelola informasi dan identitas usaha"
    },
    kategori: {
      title: "Kategori Dekorasi",
      subtitle: "Kelola kategori dekorasi Gama Decoration"
    },
    galeri: {
      title: "Galeri Foto",
      subtitle: "Kelola dokumentasi hasil dekorasi"
    },
    akun: {
      title: "Kelola Akun",
      subtitle: "Pengaturan akun administrator"
    }
  };

  // PERIKSA SESI LOGIN
  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError || !sessionData.session) {
    window.location.href = "admin.html";
    return;
  }

  const user = sessionData.session.user;

  // AMBIL PROFIL PENGGUNA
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

  // PERIKSA HAK AKSES
  if (!["owner", "admin"].includes(profile.role)) {
    await supabaseClient.auth.signOut();
    window.location.href = "admin.html";
    return;
  }

  // TAMPILKAN IDENTITAS
  userName.textContent = profile.full_name || user.email;
  userRole.textContent = profile.role;

  // MENU KELOLA AKUN HANYA UNTUK OWNER
  if (profile.role !== "owner") {
    accountMenu.style.display = "none";
  }

  // FUNGSI BERGANTI HALAMAN
  function showPage(pageName) {
    if (!pageInformation[pageName]) {
      pageName = "dashboard";
    }

    // Admin tidak boleh membuka halaman akun
    if (pageName === "akun" && profile.role !== "owner") {
      pageName = "dashboard";
    }

    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
    });

    const selectedPage =
      document.getElementById("page-" + pageName);

    const selectedLink =
      document.querySelector(
        '.nav-link[data-page="' + pageName + '"]'
      );

    if (selectedPage) {
      selectedPage.classList.add("active");
    }

    if (selectedLink) {
      selectedLink.classList.add("active");
    }

    pageTitle.textContent = pageInformation[pageName].title;
    pageSubtitle.textContent =
      pageInformation[pageName].subtitle;

    if (window.location.hash !== "#" + pageName) {
      history.replaceState(null, "", "#" + pageName);
    }

    window.scrollTo(0, 0);
  }

  // KLIK MENU SIDEBAR
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      const pageName = link.dataset.page;
      showPage(pageName);
    });
  });

  // KLIK KARTU DASHBOARD
  document.querySelectorAll("[data-go]").forEach(function (card) {
    card.addEventListener("click", function () {
      showPage(card.dataset.go);
    });
  });

  // DUKUNGAN TOMBOL BACK BROWSER
  window.addEventListener("hashchange", function () {
    const pageName = window.location.hash.replace("#", "");
    showPage(pageName || "dashboard");
  });

  // TAMPILKAN HALAMAN SESUAI URL
  const initialPage =
    window.location.hash.replace("#", "") || "dashboard";

  showPage(initialPage);

  // ==================================
  // FITUR PROFIL WEBSITE
  // ==================================

  const profileFields = {
    name: document.getElementById("business-name"),
    year: document.getElementById("founded-year"),
    address: document.getElementById("business-address"),
    description: document.getElementById("business-description"),
    whatsapp: document.getElementById("business-whatsapp"),
    instagram: document.getElementById("business-instagram")
  };

  const profileKey = "business_profile";

  // NILAI AWAL PROFIL
  function fillDefaultProfile() {
    profileFields.name.value = "Gama Decoration";
    profileFields.year.value = "2022";
    profileFields.address.value = "Kelet, Keling, Jepara";
    profileFields.description.value = "";
    profileFields.whatsapp.value = "6282229041172";
    profileFields.instagram.value = "@gama_decoration";
  }

  // AMBIL DATA PROFIL DARI SUPABASE
  async function loadBusinessProfile() {
    const { data, error } = await supabaseClient
      .from("site_content")
      .select("content_value")
      .eq("content_key", profileKey)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      fillDefaultProfile();
      return;
    }

    const savedProfile = data.content_value || {};

    profileFields.name.value = savedProfile.name || "";
    profileFields.year.value = savedProfile.year || "";
    profileFields.address.value = savedProfile.address || "";
    profileFields.description.value = savedProfile.description || "";
    profileFields.whatsapp.value = savedProfile.whatsapp || "";
    profileFields.instagram.value = savedProfile.instagram || "";
  }

  // TAMPILKAN DATA PROFIL
  try {
    await loadBusinessProfile();
  } catch (error) {
    profileMessage.style.color = "#b44343";
    profileMessage.textContent =
      "Gagal memuat profil: " + error.message;
  }

  // SIMPAN PERUBAHAN PROFIL
  profileForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    saveProfileButton.disabled = true;
    saveProfileButton.textContent = "Menyimpan...";
    profileMessage.textContent = "";

    const businessProfile = {
      name: profileFields.name.value.trim(),
      year: profileFields.year.value.trim(),
      address: profileFields.address.value.trim(),
      description: profileFields.description.value.trim(),
      whatsapp: profileFields.whatsapp.value.trim(),
      instagram: profileFields.instagram.value.trim()
    };

    try {
      // COBA MEMPERBARUI DATA YANG SUDAH ADA
      const { data, error } = await supabaseClient
        .from("site_content")
        .update({
          content_value: businessProfile,
          updated_at: new Date().toISOString()
        })
        .eq("content_key", profileKey)
        .select("content_key")
        .maybeSingle();

      if (error) {
        throw error;
      }

      // JIKA BELUM ADA, BUAT DATA BARU
      if (!data) {
        const { error: insertError } = await supabaseClient
          .from("site_content")
          .insert({
            content_key: profileKey,
            content_value: businessProfile
          });

        if (insertError) {
          throw insertError;
        }
      }

      profileMessage.style.color = "#39734a";
      profileMessage.textContent =
        "Profil website berhasil disimpan.";

    } catch (error) {
      profileMessage.style.color = "#b44343";
      profileMessage.textContent =
        "Gagal menyimpan: " + error.message;

    } finally {
      saveProfileButton.disabled = false;
      saveProfileButton.textContent = "Simpan Perubahan";
    }
  });

  // TOMBOL LOGOUT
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
