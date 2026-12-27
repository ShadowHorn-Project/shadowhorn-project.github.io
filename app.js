(function () {
  "use strict";

  // 1. Live GitHub star count (graceful fallback if rate-limited)
  fetch("https://api.github.com/repos/shadowhorn-project/ShadowHorn")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || typeof data.stargazers_count !== "number") return;
      document.querySelectorAll("[data-gh-stars]").forEach(function (el) {
        el.textContent = String(data.stargazers_count);
      });
    })
    .catch(function () {});

  // 2. Mobile menu toggle
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Install tab switcher
  document.querySelectorAll(".install-tab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-install");
      document.querySelectorAll(".install-tab").forEach(function (t) { t.classList.remove("active"); });
      document.querySelectorAll(".install-pane").forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      var pane = document.getElementById("install-" + key);
      if (pane) pane.classList.add("active");
    });
  });

  // 4. Copy buttons
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-copy"));
      if (!target) return;
      var text = target.textContent.replace(/^#.*$/gm, "").trim();
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        var old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  });

  // 5. Filterable sources grid
  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      document.querySelectorAll(".source-card").forEach(function (card) {
        var cat = card.getAttribute("data-cat");
        var nokey = card.getAttribute("data-nokey") === "true";
        var show =
          filter === "all" ||
          filter === cat ||
          (filter === "nokey" && nokey);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 6. Interactive CLI sample outputs
  var samples = {
    username:
      "$ shadowhorn scan torvalds --open\n" +
      "Target : torvalds (username)\n" +
      "Engine : 454 sites (94 JSON API-backed) | 9.6s | 0 API keys\n\n" +
      "[+] 48 verified accounts discovered\n" +
      "    - GitHub       https://github.com/torvalds   (API verified, 11 repos)\n" +
      "    - Keybase      https://keybase.io/torvalds   (API verified)\n" +
      "    - Reddit       https://reddit.com/u/torvalds\n" +
      "    - HackerNews   https://news.ycombinator.com/user?id=torvalds\n" +
      "[*] Mined pivots : 2 commit emails, 1 personal domain, 4 cross-links\n" +
      "[*] Opening Tree Graph -> http://127.0.0.1:8080/node-visualization?seed=torvalds",
    domain:
      "$ shadowhorn scan scanme.nmap.org --open\n" +
      "Target : scanme.nmap.org (domain)\n" +
      "Engine : DoH DNS + Subdomains + HTTP Probe + InternetDB | 5.8s\n\n" +
      "[+] Resolved IPs : 45.33.32.156, 2600:3c01::f03c:91ff:fe18:bb2f\n" +
      "[+] Open Ports   : 22 (SSH), 80 (HTTP), 9929 (nping), 31337\n" +
      "[+] HTTP Stack   : Apache/2.4.7 (Ubuntu) | Security Grade: D\n" +
      "[+] RDAP / ASN   : AS63949 Akamai Connected Cloud (Linode)\n" +
      "[*] Opening Tree Graph -> http://127.0.0.1:8080/node-visualization?seed=scanme.nmap.org",
    cti:
      "$ POST /api/threat-intel/lookup  {\"ioc\": \"CVE-2024-3094\"}\n" +
      "Sources : NVD + CISA KEV + FIRST EPSS + OTX + abuse.ch\n\n" +
      "[!] CVSS v3.1  : 10.0 CRITICAL\n" +
      "[!] EPSS Score : 0.942 (99.9th percentile)\n" +
      "[+] Feeds      : 14 OTX threat pulses, 3 related indicators linked\n" +
      "[*] Risk Score : 95 / 100 (CRITICAL)\n" +
      "[*] Exports    : STIX 2.1 bundle | CSV | Executive PDF ready"
  };

  var simOut = document.getElementById("simOut");
  function renderSim(key) {
    if (simOut && samples[key]) {
      simOut.textContent = samples[key];
    }
  }
  renderSim("username");

  document.querySelectorAll(".sim-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".sim-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderSim(btn.getAttribute("data-sim"));
    });
  });
})();
