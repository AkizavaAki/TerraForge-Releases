(function () {
  "use strict";

  const SEARCH_INDEX = [
    { page: "index.html", title: "Home", section: "Overview", keywords: "terraforge vs vintage story 1.22.7 public free moddb dev studio early access quick start gallery world editor before after seasons" },
    { page: "index.html#compare", title: "Render vs. In-Game Slider", section: "Overview", keywords: "before after comparison slider prospector ultra render vintage story 1.22.7 swamp hut gorge viaduct" },
    { page: "index.html#seasons", title: "4-Season Preview Switcher", section: "Overview", keywords: "spring summer autumn winter snow foliage crossfade season preview" },
    { page: "index.html#public-vs-dev", title: "Public Free vs Dev/Studio", section: "Overview", keywords: "free no license key moddb github supporter ko-fi patreon og founder" },
    { page: "index.html#quick-start", title: "60-Second Quick Start", section: "Overview", keywords: "install setup export tfg play vintage story" },
    { page: "getting-started.html", title: "Getting Started", section: "Overview", keywords: "unified setup installer windows 10 11 smartscreen terraforgeloader terraforgeheight modconfig tfworld" },
    { page: "getting-started.html#installer", title: "Unified Setup Installer", section: "Getting Started", keywords: "installer desktop editor mods appdata vintagestorydata" },
    { page: "getting-started.html#first-world", title: "Launch Your First .tfg World", section: "Getting Started", keywords: "project hub sculpt nodes schematics 75 export standard world tfg status bake cancel" },
    { page: "getting-started.html#servers", title: "Dedicated Server Setup", section: "Getting Started", keywords: "multiplayer server terraforgeloader client required modconfig" },
    { page: "world-height.html", title: "World Height (256-2048 Y)", section: "World Setup", keywords: "world height 256 320 384 512 640 768 1024 1280 1536 2048 experimental high ram 32gb mapsizey serverconfig" },
    { page: "world-height.html#copy-paste", title: "Create World Copy/Paste Steps", section: "World Setup", keywords: "customize ctrl+v clipboard json surviveandbuild worldheight 1024 2048" },
    { page: "world-height.html#serverconfig", title: "serverconfig.json MapSizeY", section: "World Setup", keywords: "dedicated server mapsizey 1024 2048 vertical chunks" },
    { page: "world-height.html#config", title: "terraforgeheight.json Config", section: "World Setup", keywords: "unlockworldheightslider slidermaxheight scalealtitudeclimate syncclimatesealevel tfh status 2048 32gb ram" },
    { page: "prospector.html", title: "Prospector GPU Path Tracer", section: "Official Addons", keywords: "prospector tfaddon signed sidecar_engine wgpu dx12 vulkan 1:1 path tracer isometric clouds fog hdri denoiser region render" },
    { page: "prospector.html#install", title: "Installing Prospector.tfaddon", section: "Official Addons", keywords: "install addon tfaddon separate download approved_addons" },
    { page: "prospector.html#lighting", title: "Clouds, Fog, HDRI & Seasons", section: "Official Addons", keywords: "hdr sky map sun extraction volumetric clouds weather seasons jan dec" },
    { page: "prospector.html#camera-materials", title: "Camera, /tp Sync & Materials", section: "Official Addons", keywords: "orthographic perspective isometric yaw pitch depth of field emission roughness vcdbs" },
    { page: "voxelbridge.html", title: "VoxelBridge 3D Studio", section: "Official Addons", keywords: "voxelbridge tfaddon signed ui_module 3d to vs converter obj fbx glb gltf stl ply schem litematic nbt vox chisel" },
    { page: "voxelbridge.html#install", title: "Installing VoxelBridge.tfaddon", section: "Official Addons", keywords: "install addon tfaddon separate download approved_addons auto chisel 2" },
    { page: "voxelbridge.html#slice-materials", title: "3D Slice, Materials & Estimator", section: "Official Addons", keywords: "x y z slice replace hide solo memory estimate ciede2000 model colour" },
    { page: "voxelbridge.html#trees", title: "Vanilla-Choppable Trees & Ground Wrap", section: "Official Addons", keywords: "living trees anti-collapse naturalize ground wrap soil blend scatter rules" },
    { page: "rivers-and-mods.html", title: "Rivers Sync & Companion Mods", section: "World Setup", keywords: "rivers mod tfgriverscompat flowvectors riverdistance channel 11 theorem reduced puddles nosurfaceponds" },
    { page: "rivers-and-mods.html#rivers", title: "Rivers Mod Synchronization", section: "World Setup", keywords: "currents gravel banks boulders newgenterra authored chunks" },
    { page: "rivers-and-mods.html#theorem", title: "Theorem v2.1.0 Companion Builder", section: "World Setup", keywords: "axiom worldedit carve into block overlay hologram 1/16 voxel nudge symmetry gizmos shared library" },
    { page: "rivers-and-mods.html#puddles", title: "No Surface Ponds (Reduced Puddles)", section: "World Setup", keywords: "nosurfaceponds genponds ponds command pondchancepercent server side" },
    { page: "addon-sdk.html", title: "Open .tfaddon Modder SDK", section: "Official Addons", keywords: "tfaddon sdk resource_pack ui_module sidecar_engine addon.json approved_addons signed ed25519 textures schematics strata_presets marker_icons" },
    { page: "addon-sdk.html#manifest", title: "addon.json Manifest Template", section: "Official Addons", keywords: "manifest template json id name version type author description min_app_version entry ui_entry style" },
    { page: "addon-sdk.html#folders", title: "Resource Pack Folder Structure", section: "Official Addons", keywords: "zip rename tfaddon textures schematics strata_presets marker_icons png jpg jpeg webp json json5 svg txt md" },
    { page: "dev-studio.html", title: "Dev / Studio Early Access", section: "Early Access", keywords: "starter full 5 15 ko-fi patreon og founder mcp ai bridge --enable-mcp planned web atlas batch render headless cli server balance auditor team co-op" },
    { page: "dev-studio.html#features", title: "Available Today vs Planned", section: "Early Access", keywords: "2-4 week early access mcp web atlas batch render server auditor co-op 1-on-1" },
    { page: "dev-studio.html#activation", title: "Offline Activation & MCP Security", section: "Early Access", keywords: "tf-req request code ed25519 offline 127.0.0.1 token --enable-mcp discord dev-access" },
    { page: "roadmap.html", title: "Roadmap", section: "Overview", keywords: "timeline beta 4 0.2.0-beta.4 multi-viewport split aaa ui spatial floating team co-op 2048" }
  ];

  // Mobile sidebar toggle
  const menuBtn = document.getElementById("mobile-nav-btn");
  const backdrop = document.getElementById("sidebar-backdrop");
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      document.body.classList.toggle("sidebar-open");
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", () => {
      document.body.classList.remove("sidebar-open");
    });
  }

  // Highlight active sidebar link
  const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (href === currentFile) {
      link.classList.add("active");
    }
  });

  // Auto-build right-hand "On This Page" TOC
  const tocList = document.getElementById("toc-list");
  const content = document.querySelector(".doc-content");
  if (tocList && content) {
    const headings = Array.from(content.querySelectorAll("h2, h3")).filter((h) => h.id);
    if (headings.length === 0) {
      const tocBox = document.querySelector(".doc-toc");
      if (tocBox) tocBox.style.display = "none";
    } else {
      headings.forEach((h) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        if (h.tagName === "H3") a.className = "toc-sub";
        li.appendChild(a);
        tocList.appendChild(li);
      });

      const links = Array.from(tocList.querySelectorAll("a"));
      const onScroll = () => {
        let activeId = headings[0].id;
        for (const h of headings) {
          if (h.getBoundingClientRect().top <= 120) {
            activeId = h.id;
          }
        }
        links.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + activeId);
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  // Copy buttons for code blocks
  document.querySelectorAll(".code-block").forEach((block) => {
    const btn = block.querySelector(".copy-btn");
    const pre = block.querySelector("pre");
    if (!btn || !pre) return;
    btn.addEventListener("click", async () => {
      const text = pre.innerText;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_err) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const prev = btn.textContent;
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("copied");
      }, 1500);
    });
  });

  // Client-side search
  const searchInput = document.getElementById("doc-search");
  const resultsBox = document.getElementById("search-results");
  let activeResult = -1;

  function renderResults(query) {
    if (!resultsBox) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      resultsBox.classList.remove("open");
      resultsBox.innerHTML = "";
      activeResult = -1;
      return;
    }
    const terms = q.split(/\s+/).filter(Boolean);
    const hits = SEARCH_INDEX.map((item) => {
      const hay = (item.title + " " + item.section + " " + item.keywords).toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (!hay.includes(t)) return null;
        if (item.title.toLowerCase().includes(t)) score += 5;
        if (item.section.toLowerCase().includes(t)) score += 2;
        score += 1;
      }
      return { item, score };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    if (hits.length === 0) {
      resultsBox.innerHTML = '<div class="search-empty">No matching docs pages found.</div>';
    } else {
      resultsBox.innerHTML = hits
        .map(({ item }, i) => {
          const snippet = item.keywords.split(" ").slice(0, 10).join(" ");
          return (
            '<a class="search-item' +
            (i === 0 ? " active" : "") +
            '" href="' +
            item.page +
            '">' +
            '<div class="search-item-top">' +
            '<span class="search-item-title">' +
            item.title +
            "</span>" +
            '<span class="search-item-section">' +
            item.section +
            "</span>" +
            "</div>" +
            '<div class="search-item-snippet">' +
            snippet +
            "</div></a>"
          );
        })
        .join("");
      activeResult = 0;
    }
    resultsBox.classList.add("open");
  }

  if (searchInput && resultsBox) {
    searchInput.addEventListener("input", (e) => renderResults(e.target.value));
    searchInput.addEventListener("focus", (e) => {
      if (e.target.value.trim()) renderResults(e.target.value);
    });
    searchInput.addEventListener("keydown", (e) => {
      const items = Array.from(resultsBox.querySelectorAll(".search-item"));
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        activeResult = (activeResult + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === activeResult));
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        activeResult = (activeResult - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === activeResult));
      } else if (e.key === "Enter" && items.length && activeResult >= 0) {
        e.preventDefault();
        location.href = items[activeResult].getAttribute("href");
      } else if (e.key === "Escape") {
        resultsBox.classList.remove("open");
        searchInput.blur();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) {
        resultsBox.classList.remove("open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (
        e.key === "/" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  // Lightbox for figures and gallery cards
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lb || !lbImg || !lbCap) return;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lbCap.textContent = alt || "";
    lb.classList.add("open");
  }

  function closeLightbox() {
    if (lb) lb.classList.remove("open");
  }

  document.querySelectorAll(".doc-figure img, .gallery-card img").forEach((img) => {
    img.addEventListener("click", () => {
      const fig = img.closest("figure");
      const cap = fig && fig.querySelector("figcaption") ? fig.querySelector("figcaption").textContent : img.alt;
      openLightbox(img.currentSrc || img.src, cap);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) {
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      document.body.classList.remove("sidebar-open");
    }
  });

  // Before / After Comparison Slider
  document.querySelectorAll(".compare-widget").forEach((widget) => {
    const stage = widget.querySelector(".compare-stage");
    const range = widget.querySelector(".compare-range");
    const beforeImg = widget.querySelector(".compare-img-before");
    const afterImg = widget.querySelector(".compare-img-after");
    const leftLbl = widget.querySelector(".compare-label--left");
    const rightLbl = widget.querySelector(".compare-label--right");
    const cap = widget.querySelector(".season-caption");

    if (stage && range) {
      const updatePos = (val) => {
        const clamped = Math.max(0, Math.min(100, Number(val)));
        stage.style.setProperty("--pos", clamped + "%");
      };
      range.addEventListener("input", () => updatePos(range.value));
      updatePos(range.value || 50);
    }

    widget.querySelectorAll(".compare-scene-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        widget.querySelectorAll(".compare-scene-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (beforeImg) beforeImg.src = btn.dataset.before || "";
        if (afterImg) afterImg.src = btn.dataset.after || "";
        if (leftLbl) leftLbl.textContent = btn.dataset.beforeLabel || "Editor Render";
        if (rightLbl) rightLbl.textContent = btn.dataset.afterLabel || "In-Game VS 1.22.7";
        if (cap && btn.dataset.caption) cap.textContent = btn.dataset.caption;
      });
    });
  });

  // 4-Season Switcher
  document.querySelectorAll(".season-widget").forEach((widget) => {
    const btns = Array.from(widget.querySelectorAll(".season-btn"));
    const imgs = Array.from(widget.querySelectorAll(".season-stage img"));
    const autoBtn = widget.querySelector(".season-auto-btn");
    const cap = widget.querySelector(".season-caption");
    let idx = 0;
    let timer = null;

    function showSeason(newIdx) {
      idx = (newIdx + btns.length) % btns.length;
      const target = btns[idx].dataset.season;
      btns.forEach((b, i) => b.classList.toggle("active", i === idx));
      imgs.forEach((im) => im.classList.toggle("active", im.dataset.season === target));
      if (cap && btns[idx].dataset.caption) cap.textContent = btns[idx].dataset.caption;
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (autoBtn) {
        autoBtn.textContent = "Auto Cycle";
        autoBtn.classList.remove("active");
      }
    }

    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        stopAuto();
        showSeason(i);
      });
    });

    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        if (timer) {
          stopAuto();
        } else {
          autoBtn.textContent = "Pause";
          autoBtn.classList.add("active");
          timer = setInterval(() => showSeason(idx + 1), 2200);
        }
      });
    }

    showSeason(0);
  });
})();
