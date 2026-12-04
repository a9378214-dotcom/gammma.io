
  // =====================================
  // GAMA DECORATION
  // Website Navigation & Interaction
  // =====================================

  // DATA TEMA DEKORASI
  const themeData = {
    akad: {
      title: "Akad Wedding",
      description: "Inspirasi dekorasi untuk prosesi akad pernikahan yang indah dan berkesan.",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200"
    },

    resepsi: {
      title: "Wedding Reception",
      description: "Inspirasi dekorasi resepsi untuk menciptakan suasana pernikahan yang istimewa.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200"
    },

    wedding: {
      title: "Wedding Decoration",
      description: "Berbagai inspirasi penataan dekorasi yang elegan untuk hari istimewa Anda.",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200"
    },

    moments: {
      title: "Wedding Moments",
      description: "Inspirasi suasana dan dekorasi untuk mengabadikan momen pernikahan.",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200"
    }
  };

  // ELEMEN WEBSITE
  const pages = document.querySelectorAll(".page");
  const navLinks = document.querySelectorAll(".nav-link");
  const navigation = document.getElementById("navigation");
  const menuToggle = document.getElementById("menuToggle");

  // FUNGSI PINDAH HALAMAN
  function showPage(pageName) {

    pages.forEach(page => {
      page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageName);

    if (targetPage) {
      targetPage.classList.add("active");
    }

    // Mengatur navigasi aktif
    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === pageName
      );
    });

    // Menutup menu pada tampilan HP
    navigation.classList.remove("open");
    menuToggle.textContent = "☰";

    // Kembali ke bagian atas halaman
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // TOMBOL NAVIGASI
  document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", function() {

      const pageName = this.dataset.page;

      showPage(pageName);

    });

  });

  // MENU MOBILE
  menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
      menuToggle.textContent = "✕";
    } else {
      menuToggle.textContent = "☰";
    }

  });

  // FUNGSI DETAIL TEMA
  document.querySelectorAll("[data-detail]").forEach(button => {

    button.addEventListener("click", function() {

      const selectedTheme = this.dataset.detail;
      const theme = themeData[selectedTheme];

      if (!theme) return;

      // Mengubah judul detail
      document.getElementById("detailTitle").textContent =
        theme.title;

      // Mengubah deskripsi detail
      document.getElementById("detailDescription").textContent =
        theme.description;

      // Mengubah foto utama
      document.getElementById("detailImage").src =
        theme.image;

      // Membuka halaman detail
      showPage("detail");

    });

  });

  // TAHUN FOOTER OTOMATIS
  const footerYear = document.querySelector(".footer-bottom");

  if (footerYear) {
    footerYear.textContent =
      `© ${new Date().getFullYear()} Gama Decoration. All Rights Reserved.`;
  }

  // SELESAI
  console.log("Gama Decoration Website berhasil dijalankan!");
