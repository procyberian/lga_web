(() => {
  const pages = {
    "index.html": { tr: "index.html", en: "index.html" },
    "hakkimizda.html": { tr: "hakkimizda.html", en: "about.html" },
    "neler-yapiyoruz.html": { tr: "neler-yapiyoruz.html", en: "what-we-do.html" },
    "etkinlikler.html": { tr: "etkinlikler.html", en: "events.html" },
    "raporlar.html": { tr: "raporlar.html", en: "reports.html" },
    "topluluk.html": { tr: "topluluk.html", en: "community.html" },
    "katil.html": { tr: "katil.html", en: "join.html" },
    "about.html": { tr: "hakkimizda.html", en: "about.html" },
    "what-we-do.html": { tr: "neler-yapiyoruz.html", en: "what-we-do.html" },
    "events.html": { tr: "etkinlikler.html", en: "events.html" },
    "reports.html": { tr: "raporlar.html", en: "reports.html" },
    "community.html": { tr: "topluluk.html", en: "community.html" },
    "join.html": { tr: "katil.html", en: "join.html" }
  };

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const currentRoute = pages[currentPage];
  if (!currentRoute) return;

  const isEnglishPage = window.location.pathname.includes("/en/");
  const language = isEnglishPage ? "en" : "tr";
  const picker = document.createElement("div");
  picker.className = "language-picker";

  const select = document.createElement("select");
  select.setAttribute("aria-label", language === "en" ? "Language" : "Dil");

  [
    { value: "tr", label: "🇹🇷 Türkiye Türkçesi" },
    { value: "en", label: "🇺🇸 US English" }
  ].forEach(({ value, label }) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  });

  select.value = language;
  select.addEventListener("change", () => {
    const targetLanguage = select.value;
    const directory = targetLanguage === "en"
      ? (isEnglishPage ? "" : "en/")
      : (isEnglishPage ? "../" : "");
    window.location.href = `${directory}${currentRoute[targetLanguage]}`;
  });

  picker.append(select);
  document.body.append(picker);
})();
