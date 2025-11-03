// Default configuration
const defaultConfig = {
  main_title: "Empowering Artisans, Creating Hope",
  hero_subtitle:
    "Discover unique handmade treasures crafted by talented artisans with disabilities. Every purchase supports meaningful work and celebrates authentic craftsmanship.",
  cta_button_text: "Shop Handmade Products",
  about_title: "About Hands and Hope",
  about_description:
    "We believe that everyone deserves the opportunity to showcase their talents and earn a living through their handmade creations. Our platform specifically supports artisans with intellectual and visual impairments, providing them with the tools and marketplace they need to sell their beautiful, one-of-a-kind products to customers worldwide.",
  features_title: "Platform Features",
  contact_title: "Get In Touch",
  footer_text:
    "© 2024 Hands and Hope. All rights reserved. Built with ❤️ for inclusive commerce.",
  background_color: "#f8fafc",
  primary_color: "#667eea",
  text_color: "#1f2937",
  surface_color: "#ffffff",
  accent_color: "#10b981",
  font_family: "Inter",
  font_size: 16,
};

// Accessibility controls
const accessibilityToggle = document.getElementById("accessibility-toggle");
const accessibilityPanel = document.getElementById("accessibility-panel");
const closeAccessibility = document.getElementById("close-accessibility");
const fontSizeSelect = document.getElementById("font-size");
const contrastSelect = document.getElementById("contrast");
const resetButton = document.getElementById("reset-accessibility");

// Toggle accessibility panel
accessibilityToggle.addEventListener("click", function () {
  accessibilityPanel.style.display =
    accessibilityPanel.style.display === "none" ? "block" : "none";
});

closeAccessibility.addEventListener("click", function () {
  accessibilityPanel.style.display = "none";
});

// Close panel when clicking outside
document.addEventListener("click", function (e) {
  if (
    !accessibilityPanel.contains(e.target) &&
    !accessibilityToggle.contains(e.target)
  ) {
    accessibilityPanel.style.display = "none";
  }
});

fontSizeSelect.addEventListener("change", function () {
  document.body.className = document.body.className.replace(
    /font-size-\w+/g,
    ""
  );
  document.body.classList.add(`font-size-${this.value}`);
});

contrastSelect.addEventListener("change", function () {
  document.body.className = document.body.className.replace(
    /contrast-\w+/g,
    ""
  );
  document.body.classList.add(`contrast-${this.value}`);
});

resetButton.addEventListener("click", function () {
  fontSizeSelect.value = "medium";
  contrastSelect.value = "normal";
  document.body.className = document.body.className.replace(
    /font-size-\w+|contrast-\w+/g,
    ""
  );
  document.body.classList.add("font-size-medium", "contrast-normal");
});

// Contact form handling
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Show success message
  const button = this.querySelector('button[type="submit"]');
  const originalText = button.textContent;
  button.textContent = "Message Sent!";
  button.style.backgroundColor = "#10b981";

  setTimeout(() => {
    button.textContent = originalText;
    button.style.backgroundColor = "";
    this.reset();
  }, 3000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Element SDK implementation
async function onConfigChange(config) {
  const mainTitle = document.getElementById("main-title");
  const heroSubtitle = document.getElementById("hero-subtitle");
  const ctaButton = document.getElementById("cta-button");
  const aboutTitle = document.getElementById("about-title");
  const aboutDescription = document.getElementById("about-description");
  const featuresTitle = document.getElementById("features-title");
  const contactTitle = document.getElementById("contact-title");
  const footerText = document.getElementById("footer-text");

  // Update text content
  if (mainTitle) mainTitle.textContent = config.main_title || defaultConfig.main_title;
  if (heroSubtitle)
    heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
  if (ctaButton) ctaButton.textContent = config.cta_button_text || defaultConfig.cta_button_text;
  if (aboutTitle) aboutTitle.textContent = config.about_title || defaultConfig.about_title;
  if (aboutDescription)
    aboutDescription.textContent = config.about_description || defaultConfig.about_description;
  if (featuresTitle)
    featuresTitle.textContent = config.features_title || defaultConfig.features_title;
  if (contactTitle)
    contactTitle.textContent = config.contact_title || defaultConfig.contact_title;
  if (footerText) footerText.textContent = config.footer_text || defaultConfig.footer_text;

  // Apply colors
  const backgroundColor = config.background_color || defaultConfig.background_color;
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const textColor = config.text_color || defaultConfig.text_color;
  const surfaceColor = config.surface_color || defaultConfig.surface_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  document.body.style.backgroundColor = backgroundColor;
  document.body.style.color = textColor;

  // Apply primary color to buttons and accents
  const primaryButtons = document.querySelectorAll(".btn-primary, .bg-blue-600");
  primaryButtons.forEach((btn) => {
    btn.style.backgroundColor = primaryColor;
  });

  // Apply surface color to cards and panels
  const surfaces = document.querySelectorAll(".bg-white, .feature-card");
  surfaces.forEach((surface) => {
    surface.style.backgroundColor = surfaceColor;
  });

  // Apply accent color to success states
  const accents = document.querySelectorAll(".bg-green-500, .text-green-600");
  accents.forEach((accent) => {
    accent.style.color = accentColor;
  });

  // Apply font settings
  const customFont = config.font_family || defaultConfig.font_family;
  const baseSize = config.font_size || defaultConfig.font_size;
  const baseFontStack = "system-ui, -apple-system, sans-serif";

  document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;
  document.body.style.fontSize = `${baseSize}px`;

  // Scale headings proportionally
  const h1Elements = document.querySelectorAll("h1");
  const h2Elements = document.querySelectorAll("h2");
  const h3Elements = document.querySelectorAll("h3");

  h1Elements.forEach((h1) => {
    h1.style.fontSize = `${baseSize * 2.5}px`;
    h1.style.fontFamily = `${customFont}, ${baseFontStack}`;
  });

  h2Elements.forEach((h2) => {
    h2.style.fontSize = `${baseSize * 2}px`;
    h2.style.fontFamily = `${customFont}, ${baseFontStack}`;
  });

  h3Elements.forEach((h3) => {
    h3.style.fontSize = `${baseSize * 1.25}px`;
    h3.style.fontFamily = `${customFont}, ${baseFontStack}`;
  });
}

function mapToCapabilities(config) {
  return {
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) => {
          config.background_color = value;
          window.elementSdk.setConfig({ background_color: value });
        },
      },
      {
        get: () => config.primary_color || defaultConfig.primary_color,
        set: (value) => {
          config.primary_color = value;
          window.elementSdk.setConfig({ primary_color: value });
        },
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          config.text_color = value;
          window.elementSdk.setConfig({ text_color: value });
        },
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (value) => {
          config.surface_color = value;
          window.elementSdk.setConfig({ surface_color: value });
        },
      },
      {
        get: () => config.accent_color || defaultConfig.accent_color,
        set: (value) => {
          config.accent_color = value;
          window.elementSdk.setConfig({ accent_color: value });
        },
      },
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || defaultConfig.font_family,
      set: (value) => {
        config.font_family = value;
        window.elementSdk.setConfig({ font_family: value });
      },
    },
    fontSizeable: {
      get: () => config.font_size || defaultConfig.font_size,
      set: (value) => {
        config.font_size = value;
        window.elementSdk.setConfig({ font_size: value });
      },
    },
  };
}

function mapToEditPanelValues(config) {
  return new Map([
    ["main_title", config.main_title || defaultConfig.main_title],
    ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
    ["cta_button_text", config.cta_button_text || defaultConfig.cta_button_text],
    ["about_title", config.about_title || defaultConfig.about_title],
    ["about_description", config.about_description || defaultConfig.about_description],
    ["features_title", config.features_title || defaultConfig.features_title],
    ["contact_title", config.contact_title || defaultConfig.contact_title],
    ["footer_text", config.footer_text || defaultConfig.footer_text],
  ]);
}

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities,
    mapToEditPanelValues,
  });
}

// Initialize accessibility controls
document.body.classList.add("font-size-medium", "contrast-normal");