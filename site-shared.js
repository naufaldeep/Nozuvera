window.NOZ_SITE = {
  brand: {
    name: "Nozuvera",
    logoPath: "./nozuvera-logo-3s-square.png",
    logoSlotLabel: "Company Logo — nozuvera-logo.png"
  },
  company: {
    legalName: "PT Nozuvera Alloy Nusantara",
    address: "Kawasan Industri KIIC, Margakaya, Telukjambe Barat, Karawang, West Java, Indonesia",
    addressId: "Kawasan Industri KIIC, Margakaya, Telukjambe Barat, Karawang, Jawa Barat, Indonesia",
    lat: -6.373973,
    lng: 107.270837,
    dms: "6°22'26.3\"S 107°16'15.0\"E",
    googleMapsUrl: "https://www.google.com/maps?q=-6.373973,107.270837"
  },
  mbEbSheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR-XkC10H-TBPgqKIfot51IRxha2m6kpMuInptU12G3_sq5sWAP5A-EMVkxcnWsj9J5FBbAFh2R73dP/pub?gid=20261215&single=true&output=csv",
  assets: {
    ingotRenderPath: "./ingot_pallet-render_4by3.png",
    tdsPdfPath: "",
    tdsPdfLabel: "File Slot: A380 Technical Data Sheet (PDF)",
    pfdDiagramPath: "./pfd_novezura.png",
    qcIncomingPath: "./qc-incoming-scrap.jpg",
    qcMeltPath: "./qc-molten-sampling.jpg",
    qcFinalPath: "./qc-final-xrf-dimensional.jpg"
  },
  contact: {
    locationAddress: "PT Nozuvera Alloy Nusantara · Kawasan Industri KIIC, Margakaya, Telukjambe Barat, Karawang, West Java, Indonesia (-6.373973, 107.270837)",
    inquiriesEmail: "support@nozuvera.com",
    phone: "+62 267 5550 1234",
    operatingHours: "24/7 Continuous Smelting Operations (Admin: Mon–Fri 08:00–17:00 WIB)"
  },
  navLinks: [
    { href: "./index.html", key: "overview" },
    { href: "./process.html", key: "twin" },
    { href: "./pfd.html", key: "pfd" },
    { href: "./quality-esg.html", key: "qcEsg" },
    { href: "./careers.html", key: "careers" },
    { href: "./contact.html", key: "contact" }
  ],
  copy: {
    en: {
      nav: {
        overview: "Overview & Products",
        twin: "3D Operations",
        pfd: "PFD Blueprint",
        qcEsg: "QC & ESG",
        careers: "Careers",
        contact: "Contact / RFQ"
      },
      tagline: "Circular process for precision casting industry.",
      footerNote: "ASTM B179 Aligned Specification · KIIC Karawang"
    },
    id: {
      nav: {
        overview: "Ringkasan & Produk",
        twin: "Operasi 3D",
        pfd: "Cetak Biru PFD",
        qcEsg: "QC & ESG",
        careers: "Karir",
        contact: "Kontak / RFQ"
      },
      tagline: "Circular process for precision casting industry.",
      footerNote: "Spesifikasi Selaras ASTM B179 · KIIC Karawang"
    }
  }
};

window.currentLang = localStorage.getItem('noz_lang') || 'en';

window.initNozuLayout = function(activePage) {
  const lang = window.currentLang;
  const navT = window.NOZ_SITE.copy[lang].nav;
  const links = window.NOZ_SITE.navLinks;

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a href="./index.html" class="flex items-center gap-3 group">
          <div style="margin-left:8px;">
            <img src="${window.NOZ_SITE.brand.logoPath}" alt="Nozuvera Logo" style="height:44px;width:auto;" />
          </div>
          <div class="hidden sm:block border-l border-[#C8C8C8] pl-3">
            <span class="block text-lg font-bold tracking-tight text-[#073467]">Nozuvera</span>
            <span class="block text-[11px] uppercase tracking-wider text-[#144F8B]">Secondary Aluminum</span>
          </div>
        </a>
        <nav class="hidden lg:flex items-center gap-5 text-sm font-medium text-[#073467]">
          ${links.filter(l => l.key !== 'contact').map(l => `
            <a href="${l.href}" class="transition-colors py-1 ${activePage === l.key ? 'text-[#FD8A0C] font-bold border-b-2 border-[#FD8A0C]' : 'hover:text-[#144F8B]'}">${navT[l.key]}</a>
          `).join('')}
        </nav>
        <div class="flex items-center gap-3">
          <div class="inline-flex rounded border border-[#C8C8C8] bg-white p-0.5 text-xs font-semibold" role="group" aria-label="Language toggle">
            <button type="button" onclick="setSiteLanguage('en')" class="px-2.5 py-1 rounded transition-colors ${lang === 'en' ? 'bg-[#073467] text-white' : 'text-[#073467] hover:bg-slate-100'}">EN</button>
            <button type="button" onclick="setSiteLanguage('id')" class="px-2.5 py-1 rounded transition-colors ${lang === 'id' ? 'bg-[#073467] text-white' : 'text-[#073467] hover:bg-slate-100'}">ID</button>
          </div>
          <a href="./contact.html" class="inline-flex items-center px-4 py-2.5 rounded text-sm font-semibold ${activePage === 'contact' ? 'bg-[#FD8A0C] text-white' : 'bg-[#073467] text-white hover:bg-[#144F8B]'} transition-colors">
            ${navT.contact}
          </a>
        </div>
      </div>
      <div class="lg:hidden flex overflow-x-auto gap-4 px-4 py-2 border-t border-[#C8C8C8]/50 bg-white text-xs font-semibold text-[#073467]">
        ${links.map(l => `<a href="${l.href}" class="whitespace-nowrap ${activePage === l.key ? 'text-[#FD8A0C]' : ''}">${navT[l.key]}</a>`).join('')}
      </div>
    `;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div class="flex items-center gap-4">
            <img src="${window.NOZ_SITE.brand.logoPath}" alt="Nozuvera Logo" class="h-11 w-auto object-contain" />
            <div>
              <p class="font-bold text-lg tracking-tight">Nozuvera</p>
              <p class="text-xs text-white/80">${window.NOZ_SITE.copy[lang].tagline}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-5 text-xs text-white/80">
            ${links.map(l => `<a href="${l.href}" class="hover:text-white">${navT[l.key]}</a>`).join('')}
          </div>
        </div>
        <div class="pt-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/60">
          <span>© ${new Date().getFullYear()} PT Nozuvera Alloy Nusantara · KIIC Karawang. Secondary A380 Aluminum Ingot Plant (45,000 MT/Yr).</span>
          <span>${window.NOZ_SITE.copy[lang].footerNote}</span>
        </div>
      </div>
    `;
  }
};

window.setSiteLanguage = function(lang) {
  window.currentLang = lang;
  localStorage.setItem('noz_lang', lang);
  document.documentElement.lang = lang;
  if (typeof window.onNozuLanguageChange === 'function') window.onNozuLanguageChange(lang);
};
