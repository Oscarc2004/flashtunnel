// Configuración centralizada de enlaces de descarga de FlashTunnel VPN
const FLASHTUNNEL_CONFIG = {
  version: "1.0.11",
  apkArm64Url: "https://github.com/Oscarc2004/flashtunnel/releases/latest/download/FlashTunnel-v1.0.11-arm64.apk",
  apkUniversalUrl: "https://github.com/Oscarc2004/flashtunnel/releases/latest/download/FlashTunnel-v1.0.11-Universal.apk",
  // Si deseas enlazar tu ficha de Amazon Appstore, pega la URL aquí:
  amazonAppstoreUrl: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const arm64Btn = document.getElementById("btn-download-arm64");
  const universalBtn = document.getElementById("btn-download-universal");
  const amazonBtn = document.getElementById("btn-amazon-store");

  if (arm64Btn && FLASHTUNNEL_CONFIG.apkArm64Url) {
    arm64Btn.href = FLASHTUNNEL_CONFIG.apkArm64Url;
  }
  if (universalBtn && FLASHTUNNEL_CONFIG.apkUniversalUrl) {
    universalBtn.href = FLASHTUNNEL_CONFIG.apkUniversalUrl;
  }
  if (amazonBtn && FLASHTUNNEL_CONFIG.amazonAppstoreUrl) {
    amazonBtn.href = FLASHTUNNEL_CONFIG.amazonAppstoreUrl;
    amazonBtn.textContent = "Disponible en Amazon Appstore ↗";
    amazonBtn.target = "_blank";
    amazonBtn.rel = "noopener noreferrer";
  }
});
