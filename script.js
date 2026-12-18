
// =====================================
// GAMA DECORATION
// Website Navigation, Interaction & Supabase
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

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  navigation.classList.remove("open");
  menuToggle.textContent = "☰";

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

    document.getElementById("detailTitle").textContent =
      theme.title;

    document.getElementById("detailDescription").textContent =
      theme.description;

    document.getElementById("detailImage").src =
      theme.image;

    showPage("detail");
  });
});

// =====================================
// MEMUAT PROFIL DARI SUPABASE
// =====================================

async function loadBusinessProfile() {
  try {
    const { data, error } = await supabaseClient
      .from("site_content")
      .select("content_value")
      .eq("content_key", "business_profile")
      .maybeSingle();

    if (error) {
      throw error;
    }

    // Jika belum ada data, gunakan tampilan HTML awal
    if (!data || !data.content_value) {
      return;
    }

    const profile = data.content_value;

    // PERBARUI JUDUL WEBSITE
    if (profile.name) {
      document.title = profile.name + " | Wedding Decoration";
    }

    // PERBARUI SELURUH ISI DESKRIPSI PROFIL
    const profileText = document.querySelector(".profile-text");

    if (profileText && profile.description) {

      // Hapus semua paragraf lama
      const oldParagraphs = profileText.querySelectorAll("p");

      oldParagraphs.forEach(paragraph => {
        paragraph.remove();
      });

      // Pisahkan teks berdasarkan baris kosong
      const paragraphs = profile.description
        .split(/\n\s*\n/)
        .map(text => text.trim())
        .filter(text => text.length > 0);

      // Tampilkan setiap bagian sebagai paragraf
      paragraphs.forEach(text => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        profileText.appendChild(paragraph);
      });
    }

    // TAMPILKAN TAHUN BERDIRI DAN ALAMAT
    if (profileText && (profile.year || profile.address)) {
      const businessInfo = [];

      if (profile.year) {
        businessInfo.push("Berdiri sejak tahun " + profile.year);
      }

      if (profile.address) {
        businessInfo.push("Berlokasi di " + profile.address);
      }

      const infoParagraph = document.createElement("p");
      infoParagraph.textContent = businessInfo.join(". ") + ".";

      profileText.appendChild(infoParagraph);
    }

    // PERBARUI ALAMAT DI FOOTER
    const footerAddress =
      document.querySelector(".footer-contact p:first-of-type");

    if (footerAddress && profile.address) {
      footerAddress.textContent = profile.address;
    }

    // PERBARUI NOMOR WHATSAPP
    if (profile.whatsapp) {
      let phoneNumber = profile.whatsapp.replace(/\D/g, "");

      // Ubah awalan 0 menjadi kode negara Indonesia
      if (phoneNumber.startsWith("0")) {
        phoneNumber = "62" + phoneNumber.substring(1);
      }

      const whatsappLinks =
        document.querySelectorAll('a[href*="wa.me/"]');

      whatsappLinks.forEach(link => {
        link.href = "https://wa.me/" + phoneNumber;
      });

      const footerWhatsapp =
        document.querySelector(".footer-contact p:nth-of-type(2)");

      if (footerWhatsapp) {
        footerWhatsapp.textContent =
          "WhatsApp: " + profile.whatsapp;
      }
    }

    console.log("Profil Gama Decoration berhasil dimuat.");

  } catch (error) {
    console.error(
      "Gagal memuat profil dari Supabase:",
      error.message
    );
  }
}

// JALANKAN PEMUATAN PROFIL
loadBusinessProfile();

// =====================================
// TAHUN FOOTER OTOMATIS
// =====================================

const footerYear = document.querySelector(".footer-bottom");

if (footerYear) {
  footerYear.textContent =
    `© ${new Date().getFullYear()} Gama Decoration. All Rights Reserved.`;
}

// SELESAI
console.log("Gama Decoration Website berhasil dijalankan!");
