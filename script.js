
// =====================================
// GAMA DECORATION
// Website Navigation, Interaction & Supabase
// =====================================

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

// =====================================
// ELEMEN WEBSITE
// =====================================

const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const navigation = document.getElementById("navigation");
const menuToggle = document.getElementById("menuToggle");

// =====================================
// NAVIGASI
// =====================================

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

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", function() {
    showPage(this.dataset.page);
  });
});

// MENU MOBILE
menuToggle.addEventListener("click", function() {
  navigation.classList.toggle("open");

  menuToggle.textContent =
    navigation.classList.contains("open") ? "✕" : "☰";
});

// =====================================
// PILIHAN FOTO DAN WHATSAPP
// =====================================

let selectedDecorationImage = null;
let whatsappNumber = "6282229041172";

function selectDecorationImage(image) {
  if (!image || !image.src) return;

  selectedDecorationImage = {
    url: image.src,
    alt: image.alt || "Foto dekorasi Gama Decoration"
  };

  document.querySelectorAll(
    ".detail-container img, .theme-card > img"
  ).forEach(item => {
    item.style.outline = "none";
    item.style.outlineOffset = "3px";
  });

  image.style.outline = "3px solid #b89b62";
  image.style.outlineOffset = "3px";

  updateWhatsAppInquiryLink();
}

// =====================================
// FOTO MENU TEMA DEKORASI BISA DIKLIK
// =====================================

document.querySelectorAll(".theme-card > img").forEach(image => {
  image.style.cursor = "pointer";

  image.addEventListener("click", function() {
    const card = this.closest(".theme-card");
    const detailButton = card.querySelector("[data-detail]");

    if (detailButton) {
      detailButton.click();
    }
  });
});

// =====================================
// DETAIL TEMA DEKORASI
// =====================================

document.querySelectorAll("[data-detail]").forEach(button => {
  button.addEventListener("click", function() {
    const selectedTheme = this.dataset.detail;
    const theme = themeData[selectedTheme];

    if (!theme) return;

    document.getElementById("detailTitle").textContent =
      theme.title;

    document.getElementById("detailDescription").textContent =
      theme.description;

    const mainImage = document.getElementById("detailImage");

    mainImage.src = theme.image;
    mainImage.alt = theme.title;

    // Foto utama otomatis terpilih
    selectDecorationImage(mainImage);

    showPage("detail");
  });
});

// =====================================
// FOTO DI HALAMAN DETAIL BISA DIKLIK
// =====================================

const detailImages = document.querySelectorAll(
  ".detail-container img"
);

detailImages.forEach(image => {
  image.style.cursor = "pointer";

  image.addEventListener("click", function() {
    selectDecorationImage(this);
  });
});

// =====================================
// TANYA VIA WHATSAPP SESUAI FOTO
// =====================================

function updateWhatsAppInquiryLink() {
  const whatsappButton = document.querySelector(
    ".detail-description a.primary-btn"
  );

  if (!whatsappButton || !selectedDecorationImage) {
    return;
  }

  const message =
    "Halo Gama Decoration, saya tertarik dengan dekorasi ini.\n\n" +
    "Foto yang saya pilih: " +
    selectedDecorationImage.alt + "\n\n" +
    "Tautan foto: " +
    selectedDecorationImage.url + "\n\n" +
    "Boleh saya mendapatkan informasi mengenai harga dan detail dekorasinya? Terima kasih.";

  whatsappButton.href =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(message);

  whatsappButton.target = "_blank";
  whatsappButton.rel = "noopener";
  whatsappButton.textContent =
    "Tanya Dekorasi Ini via WhatsApp →";
}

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

    if (error) throw error;

    if (!data || !data.content_value) return;

    const profile = data.content_value;

    if (profile.name) {
      document.title = profile.name + " | Wedding Decoration";
    }

    // Deskripsi profil
    const profileText = document.querySelector(".profile-text");

    if (profileText && profile.description) {
      profileText.querySelectorAll("p").forEach(paragraph => {
        paragraph.remove();
      });

      const paragraphs = profile.description
        .split(/\n\s*\n/)
        .map(text => text.trim())
        .filter(text => text.length > 0);

      paragraphs.forEach(text => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        profileText.appendChild(paragraph);
      });
    }

    // Tahun berdiri dan alamat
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

    // Alamat footer
    const footerAddress = document.querySelector(
      ".footer-contact p:first-of-type"
    );

    if (footerAddress && profile.address) {
      footerAddress.textContent = profile.address;
    }

    // Nomor WhatsApp
    if (profile.whatsapp) {
      whatsappNumber = profile.whatsapp.replace(/\D/g, "");

      if (whatsappNumber.startsWith("0")) {
        whatsappNumber = "62" + whatsappNumber.substring(1);
      }

      document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
        if (!link.classList.contains("inquiry-whatsapp")) {
          link.href = "https://wa.me/" + whatsappNumber;
        }
      });

      const footerWhatsapp = document.querySelector(
        ".footer-contact p:nth-of-type(2)"
      );

      if (footerWhatsapp) {
        footerWhatsapp.textContent =
          "WhatsApp: " + profile.whatsapp;
      }

      updateWhatsAppInquiryLink();
    }

    console.log("Profil Gama Decoration berhasil dimuat.");

  } catch (error) {
    console.error(
      "Gagal memuat profil dari Supabase:",
      error.message
    );
  }
}

loadBusinessProfile();

// =====================================
// TAHUN FOOTER OTOMATIS
// =====================================

const footerYear = document.querySelector(".footer-bottom");

if (footerYear) {
  footerYear.textContent =
    `© ${new Date().getFullYear()} Gama Decoration. All Rights Reserved.`;
}

console.log("Gama Decoration Website berhasil dijalankan!");
