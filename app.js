/**
 * Application Controller (v4 Ultra):
 * - 4-Mode 3D Particle Morphing (Christmas Tree 🎄 / 3D Heart 💖 / 3D Kitty 小呆猫 🐱 / Aurora Galaxy 🌌)
 * - 3D Animated Wax-Seal Envelope Unsealing + Staggered Letter Reveal
 * - Tactile Stampable Coupons + One-Click WeChat Redemption Copy (小笨奶茶券 & 小笨蛋糕券)
 * - Interactive 10-Point Starlight Pact with Per-Item Puppy Pledge & Contract Seal
 * - Aurora Meteor Shower Climax, Pure View Mode & WeChat-Friendly HD Keepsake Poster Generator
 */
(function () {
  const cfg = window.CHRISTMAS_CONFIG;
  const audio = window.celestialAudio;
  const WISHES_KEY = "aurora_christmas_wishes_xiaodaimao_v3";
  const COUPONS_KEY = "aurora_christmas_coupons_xiaodaimao_v3";
  const PACT_KEY = "aurora_christmas_pact_signed_v3";
  const CUSTOM_PACTS_KEY = "aurora_christmas_custom_pacts_v1";
  const HIDDEN_PACTS_KEY = "aurora_christmas_hidden_pacts_v1";

  // DOM References
  const canvas = document.getElementById("sceneCanvas");
  const welcomeOverlay = document.getElementById("welcomeOverlay");
  const btnLightUp = document.getElementById("btnLightUp");
  const toastEl = document.getElementById("toast");

  // Top-right Quick Romantic Actions
  const btnFlyIn = document.getElementById("btnFlyIn");
  const btnMeteors = document.getElementById("btnMeteors");
  const btnPoster = document.getElementById("btnPoster");
  const btnPureView = document.getElementById("btnPureView");
  const btnExitPure = document.getElementById("btnExitPure");

  // Control Dock
  const btnMorph = document.getElementById("btnMorph");
  const morphIcon = document.getElementById("morphIcon");
  const morphLabel = document.getElementById("morphLabel");
  const btnTheme = document.getElementById("btnTheme");
  const themeLabel = document.getElementById("themeLabel");
  const btnPact = document.getElementById("btnPact");
  const btnCoupons = document.getElementById("btnCoupons");
  const btnWish = document.getElementById("btnWish");
  const btnSnow = document.getElementById("btnSnow");
  const snowLabel = document.getElementById("snowLabel");
  const btnFireworks = document.getElementById("btnFireworks");
  const btnMusic = document.getElementById("btnMusic");
  const musicIcon = document.getElementById("musicIcon");
  const musicLabel = document.getElementById("musicLabel");

  // Modals
  const ornamentModal = document.getElementById("ornamentModal");
  const ornModalOrb = document.getElementById("ornModalOrb");
  const ornModalTag = document.getElementById("ornModalTag");
  const ornModalTitle = document.getElementById("ornModalTitle");
  const ornModalBody = document.getElementById("ornModalBody");
  const ornModalFooter = document.getElementById("ornModalFooter");

  const pactModal = document.getElementById("pactModal");
  const pactList = document.getElementById("pactList");
  const pactNewInput = document.getElementById("pactNewInput");
  const btnAddPact = document.getElementById("btnAddPact");
  const pactCloudBadge = document.getElementById("pactCloudBadge");
  const btnSignPact = document.getElementById("btnSignPact");
  const pactSignedNote = document.getElementById("pactSignedNote");
  const pactSealWatermark = document.getElementById("pactSealWatermark");

  const couponsModal = document.getElementById("couponsModal");
  const walletCouponsList = document.getElementById("walletCouponsList");

  const wishModal = document.getElementById("wishModal");
  const iconPicker = document.getElementById("iconPicker");
  const wishInput = document.getElementById("wishInput");
  const wishPresetsEl = document.getElementById("wishPresets");
  const btnSubmitWish = document.getElementById("btnSubmitWish");
  const savedWishesList = document.getElementById("savedWishesList");
  const btnShareWishes = document.getElementById("btnShareWishes");

  const posterModal = document.getElementById("posterModal");
  const posterPreviewImg = document.getElementById("posterPreviewImg");
  const btnDownloadPoster = document.getElementById("btnDownloadPoster");

  let selectedWishIcon = "⭐";
  let selectedWishColor = "#ffe599";
  let toastTimer = null;
  let lastStampedId = null;

  const allModals = [ornamentModal, pactModal, couponsModal, wishModal, posterModal];

  // ---- LocalStorage & Clipboard helpers ----
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below for mobile WebViews
      }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

  let claimedCoupons = loadJSON(COUPONS_KEY, {});
  let pactSignedAt = loadJSON(PACT_KEY, null);
  let customPactItems = loadJSON(CUSTOM_PACTS_KEY, []);
  if (!Array.isArray(customPactItems)) customPactItems = [];
  let hiddenBuiltinPacts = loadJSON(HIDDEN_PACTS_KEY, {});
  if (!hiddenBuiltinPacts || typeof hiddenBuiltinPacts !== "object") hiddenBuiltinPacts = {};

  // ---- Lightweight Supabase Cloud Sync (Zero SDK, Pure Fetch + Graceful Local Fallback) ----
  const cloudCfg = (cfg && cfg.cloudSync) || {};
  const cloudUrl = (cloudCfg.supabaseUrl || "").trim().replace(/\/+$/, "");
  const cloudKey = (cloudCfg.supabaseAnonKey || "").trim();
  const cloudRoom = (cloudCfg.roomKey || "xiaogou-xiaodaimao-2026").trim();
  const isCloudConfigured = Boolean(cloudUrl && cloudKey);
  let cloudConnected = false;

  function cloudHeaders(extra = {}) {
    const h = {
      "Content-Type": "application/json",
      apikey: cloudKey,
      ...extra
    };
    if (cloudKey.startsWith("eyJ")) {
      h.Authorization = `Bearer ${cloudKey}`;
    }
    return h;
  }

  function updateCloudStatusBadge() {
    const badge = document.querySelector(".saved-wishes-title");
    if (badge) {
      if (cloudConnected) {
        badge.textContent = "☁️ 云端永久保存已开启（双方手机实时同步）";
      } else if (isCloudConfigured) {
        badge.textContent = "⏳ 正在连接云端存储（本机已同步备份）";
      } else {
        badge.textContent = "💾 本机已保存的心愿（配置 Supabase 后可云端互通）";
      }
    }
    if (pactCloudBadge) {
      pactCloudBadge.textContent = cloudConnected
        ? "☁️ 新增约定（云端永久保存 · 双方手机实时同步）"
        : "💾 新增约定（本机已保存 · 联网后自动云端同步）";
    }
  }

  async function cloudUpsert(recordId, kind, payload) {
    if (!isCloudConfigured) return false;
    try {
      const endpoint = `${cloudUrl}/rest/v1/christmas_records?on_conflict=room_key,record_id`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: cloudHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify({
          room_key: cloudRoom,
          record_id: recordId,
          kind,
          payload
        })
      });
      if (res.ok) {
        cloudConnected = true;
        updateCloudStatusBadge();
        return true;
      }
    } catch {
      // Fallback silently to localStorage
    }
    return false;
  }

  async function cloudDelete(recordId) {
    if (!isCloudConfigured) return false;
    try {
      const endpoint = `${cloudUrl}/rest/v1/christmas_records?room_key=eq.${encodeURIComponent(cloudRoom)}&record_id=eq.${encodeURIComponent(recordId)}`;
      const res = await fetch(endpoint, {
        method: "DELETE",
        headers: cloudHeaders()
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function syncFromCloud() {
    if (!isCloudConfigured) {
      updateCloudStatusBadge();
      return;
    }
    try {
      const endpoint = `${cloudUrl}/rest/v1/christmas_records?room_key=eq.${encodeURIComponent(cloudRoom)}&order=created_at.asc`;
      const res = await fetch(endpoint, { headers: cloudHeaders() });
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows)) return;

      cloudConnected = true;
      let wishesChanged = false;
      let couponsChanged = false;
      let pactChanged = false;
      let customPactsChanged = false;
      let hiddenPactsChanged = false;

      const existingIds = new Set(userWishes.map((w) => w.id));
      const existingBodies = new Set(userWishes.map((w) => `${w.icon || "⭐"}|${w.body}`));
      const existingPactIds = new Set(customPactItems.map((p) => p.id));
      const existingPactTexts = new Set(customPactItems.map((p) => p.detail));

      rows.forEach((row) => {
        if (!row || !row.payload) return;
        if (row.kind === "wish") {
          const w = row.payload;
          const bKey = `${w.icon || "⭐"}|${w.body}`;
          if (w.body && !existingIds.has(w.id) && !existingBodies.has(bKey)) {
            userWishes.push(w);
            existingIds.add(w.id);
            existingBodies.add(bKey);
            wishesChanged = true;
          }
        } else if (row.kind === "pact_item") {
          const p = row.payload;
          if (p.detail && !existingPactIds.has(p.id) && !existingPactTexts.has(p.detail)) {
            customPactItems.push(p);
            existingPactIds.add(p.id);
            existingPactTexts.add(p.detail);
            customPactsChanged = true;
          }
        } else if (row.kind === "pact_hidden" && row.payload.builtinId) {
          if (!hiddenBuiltinPacts[row.payload.builtinId]) {
            hiddenBuiltinPacts[row.payload.builtinId] = row.payload.deletedAt || Date.now();
            hiddenPactsChanged = true;
          }
        } else if (row.kind === "coupon" && row.payload.couponId) {
          if (!claimedCoupons[row.payload.couponId]) {
            claimedCoupons[row.payload.couponId] = row.payload.claimedAt || Date.now();
            couponsChanged = true;
          }
        } else if (row.kind === "pact" && row.payload.signedAt) {
          if (!pactSignedAt) {
            pactSignedAt = row.payload.signedAt;
            pactChanged = true;
          }
        }
      });

      if (wishesChanged) {
        saveJSON(WISHES_KEY, userWishes);
        syncOrnamentsToScene();
      }
      if (customPactsChanged) {
        saveJSON(CUSTOM_PACTS_KEY, customPactItems);
      }
      if (hiddenPactsChanged) {
        saveJSON(HIDDEN_PACTS_KEY, hiddenBuiltinPacts);
      }
      if (customPactsChanged || hiddenPactsChanged) {
        renderPact();
      }
      if (couponsChanged) {
        saveJSON(COUPONS_KEY, claimedCoupons);
        renderCoupons();
      }
      if (pactChanged) {
        saveJSON(PACT_KEY, pactSignedAt);
        syncPactSignState();
      }
      updateCloudStatusBadge();
    } catch {
      updateCloudStatusBadge();
    }
  }

  // ---- Toast helper ----
  function showToast(msg, duration = 2900) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), duration);
  }

  // ---- Modal helpers ----
  function openModal(modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function closeAllModals() {
    allModals.forEach(closeModal);
  }

  function spawnSparkles(x, y, emojis = ["💖", "✨", "🐾", "💕", "⭐"]) {
    for (let i = 0; i < 9; i++) {
      const span = document.createElement("span");
      span.className = "pet-sparkle";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.style.left = `${x + (Math.random() - 0.5) * 86}px`;
      span.style.top = `${y - 8 + (Math.random() - 0.5) * 26}px`;
      span.style.setProperty("--dx", `${(Math.random() - 0.5) * 82}px`);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 1200);
    }
  }

  // ---- Render Interactive Stampable Coupons + One-Click WeChat Redeem Copy ----
  function renderCoupons() {
    const buildList = (container) => {
      container.innerHTML = "";
      cfg.coupons.forEach((c) => {
        const claimedTs = claimedCoupons[c.id];
        const isClaimed = Boolean(claimedTs);

        const wrap = document.createElement("div");
        wrap.className = `coupon-card-wrap${isClaimed ? " claimed" : ""}${lastStampedId === c.id ? " just-stamped" : ""}`;
        wrap.style.setProperty("--coupon-accent", c.accent);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "coupon-ticket";
        btn.innerHTML = `
          <div class="coupon-icon-box">${c.icon}</div>
          <div class="coupon-info">
            <div class="coupon-badge">${c.badge}</div>
            <div class="coupon-title">${c.title}</div>
            <div class="coupon-sub">${c.subtitle}</div>
          </div>
          <div class="coupon-action">${isClaimed ? "🐾 小狗已盖章" : "盖章收下"}</div>
        `;

        btn.addEventListener("click", () => {
          const rect = wrap.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          if (!claimedCoupons[c.id]) {
            const ts = Date.now();
            claimedCoupons[c.id] = ts;
            lastStampedId = c.id;
            saveJSON(COUPONS_KEY, claimedCoupons);
            cloudUpsert(`coupon-${c.id}`, "coupon", { couponId: c.id, claimedAt: ts });
            renderCoupons();
            setTimeout(() => { lastStampedId = null; }, 500);
            audio.playStampSound();
            scene.spawnFirework(cx, cy, true);
            scene.releaseSkyLanterns(3);
            spawnSparkles(cx, cy, [c.icon, "🐾", "💖", "✨"]);
            showToast(`${c.icon} 「${c.title}」已盖上小狗爪印！点击下方可复制兑现令发给小狗～`, 3500);
          } else {
            audio.playSoftPing();
            spawnSparkles(cx, cy, [c.icon, "🐾", "✨"]);
            showToast(`${c.icon} 「${c.title}」永久有效，快复制兑现令发给小狗吧！`, 2600);
          }
        });

        wrap.appendChild(btn);

        if (isClaimed) {
          const d = new Date(claimedTs);
          const code = `#XDM-${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
          const bar = document.createElement("div");
          bar.className = "coupon-redeem-bar";
          bar.innerHTML = `
            <span class="coupon-stamp-mark">${c.stampText || "已归小呆猫所有 🐾"} · ${code}</span>
            <button type="button" class="coupon-copy-btn">📋 复制微信兑现令</button>
          `;
          const copyBtn = bar.querySelector(".coupon-copy-btn");
          copyBtn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const msg = c.redeemText || `🐾【${cfg.herName}专属兑现令】我已动用「${c.title}」，请${cfg.myName}立刻安排！`;
            const ok = await copyTextToClipboard(`${msg}（凭证号 ${code}）`);
            audio.playSparkleChime(1.15);
            const rect = copyBtn.getBoundingClientRect();
            spawnSparkles(rect.left + rect.width / 2, rect.top, ["📋", "🐾", "💖", c.icon]);
            showToast(
              ok
                ? `📋 兑现令已复制！快去微信粘贴发给${cfg.myName}立刻安排～`
                : `✨ 已盖章生效！直接截图发给${cfg.myName}即可兑现～`,
              3500
            );
          });
          wrap.appendChild(bar);
        }

        container.appendChild(wrap);
      });
    };

    buildList(walletCouponsList);
  }

  // ---- Render Starlight Pact (Built-in + Cloud-Saved Custom Promises, All Deletable!) ----
  function renderPact() {
    document.getElementById("pactEyebrow").textContent = cfg.pact.eyebrow;
    document.getElementById("pactTitle").textContent = cfg.pact.title;
    document.getElementById("pactSubtitle").textContent = cfg.pact.subtitle;

    pactList.innerHTML = "";
    const visibleBuiltins = cfg.pact.items
      .map((item, idx) => ({ ...item, id: `builtin-pact-${idx}`, isCustom: false }))
      .filter((item) => !hiddenBuiltinPacts[item.id]);

    const allItems = [
      ...visibleBuiltins,
      ...customPactItems.map((item) => ({ ...item, isCustom: true }))
    ];

    if (allItems.length === 0) {
      const empty = document.createElement("li");
      empty.className = "saved-wish-empty";
      empty.textContent = "还没有约定哦，在下方写下你们的新约定吧 ✨";
      pactList.appendChild(empty);
    }

    allItems.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "pact-item";
      const numStr = String(index + 1).padStart(2, "0");
      li.innerHTML = `
        <div class="pact-num">${numStr}</div>
        <div class="pact-content">
          <div class="pact-item-title"></div>
          <div class="pact-item-detail"></div>
        </div>
        <button type="button" class="pact-del-btn" title="删除这条约定">删除</button>
      `;
      const titleEl = li.querySelector(".pact-item-title");
      titleEl.textContent = item.title || "新增专属约定";
      if (item.isCustom) {
        const tag = document.createElement("span");
        tag.className = "pact-custom-tag";
        tag.textContent = "新增 ✨";
        titleEl.appendChild(tag);
      }
      li.querySelector(".pact-item-detail").textContent = item.detail || "";

      li.addEventListener("click", () => {
        li.classList.add("checked");
        audio.playSoftPing();
        const rect = li.getBoundingClientRect();
        spawnSparkles(rect.left + 32, rect.top + 18, ["🐾", "🐶", "✨", "💖"]);
        showToast(`🐶 汪！第 ${numStr} 条约定小狗牢牢记住啦！`, 2600);
      });

      const delBtn = li.querySelector(".pact-del-btn");
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (item.isCustom) {
          customPactItems = customPactItems.filter((p) => p.id !== item.id);
          saveJSON(CUSTOM_PACTS_KEY, customPactItems);
          if (item.id) cloudDelete(item.id);
        } else {
          const ts = Date.now();
          hiddenBuiltinPacts[item.id] = ts;
          saveJSON(HIDDEN_PACTS_KEY, hiddenBuiltinPacts);
          cloudUpsert(`hidden-${item.id}`, "pact_hidden", { builtinId: item.id, deletedAt: ts });
        }
        renderPact();
        audio.playSoftPing();
        showToast(cloudConnected ? "☁️ 已删除这条约定并同步到云端" : "已删除这条约定");
      });

      pactList.appendChild(li);
    });

    // Subtle restore link if any initial built-in promises were deleted
    const deletedIds = Object.keys(hiddenBuiltinPacts);
    if (deletedIds.length > 0) {
      const restoreRow = document.createElement("li");
      restoreRow.className = "pact-restore-row";
      restoreRow.innerHTML = `<button type="button" class="pact-restore-btn">↺ 恢复已删除的 ${deletedIds.length} 条初始约定</button>`;
      restoreRow.querySelector(".pact-restore-btn").addEventListener("click", () => {
        deletedIds.forEach((bid) => cloudDelete(`hidden-${bid}`));
        hiddenBuiltinPacts = {};
        saveJSON(HIDDEN_PACTS_KEY, hiddenBuiltinPacts);
        renderPact();
        audio.playSparkleChime(1.1);
        showToast("✨ 已恢复所有初始约定并同步到云端");
      });
      pactList.appendChild(restoreRow);
    }

    syncPactSignState();
  }

  function syncPactSignState() {
    if (pactSignedAt) {
      btnSignPact.classList.add("signed");
      btnSignPact.textContent = cfg.pact.signedStamp;
      pactSealWatermark.classList.add("visible");
      const d = new Date(pactSignedAt);
      const dateStr = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      pactSignedNote.textContent = `已于 ${dateStr} 星空见证下按爪生效，小狗绝不反悔 ✨`;
    } else {
      btnSignPact.classList.remove("signed");
      btnSignPact.textContent = cfg.pact.signButton;
      pactSealWatermark.classList.remove("visible");
      pactSignedNote.textContent = "点击上方按钮，让小狗在星光下正式按爪宣誓 🐾";
    }
  }

  // ---- Populate static texts from config.js ----
  function hydrateFromConfig() {
    document.getElementById("heroEyebrow").textContent = cfg.heroEyebrow;
    document.getElementById("heroTitle").textContent = cfg.heroTitle;
    document.getElementById("heroSubtitle").textContent = cfg.heroSubtitle;

    document.getElementById("welcomeTag").textContent = cfg.welcomeTag;
    document.getElementById("welcomeTitle").textContent = cfg.welcomeTitle;
    document.getElementById("welcomeDesc").textContent = cfg.welcomeDesc;
    document.getElementById("welcomeButtonText").textContent = cfg.welcomeButton;

    wishPresetsEl.innerHTML = "";
    cfg.wishPresets.forEach((text) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "preset-chip";
      chip.textContent = text;
      chip.addEventListener("click", () => {
        wishInput.value = text;
        wishInput.focus();
      });
      wishPresetsEl.appendChild(chip);
    });

    renderCoupons();
    renderPact();
  }

  // 4-Stage Morph Button Sync: tree -> heart -> kitty -> galaxy -> tree
  function syncMorphButton(mode) {
    if (mode === "tree") {
      morphIcon.textContent = "💖";
      morphLabel.textContent = "变爱心";
    } else if (mode === "heart") {
      morphIcon.textContent = "🐱";
      morphLabel.textContent = `变${cfg.herName}`;
    } else if (mode === "kitty") {
      morphIcon.textContent = "🌌";
      morphLabel.textContent = "变星云";
    } else {
      morphIcon.textContent = "🎄";
      morphLabel.textContent = "变圣诞树";
    }
  }

  function announceMorph(mode) {
    syncMorphButton(mode);
    audio.playSparkleChime(mode === "kitty" ? 1.24 : mode === "heart" ? 1.18 : 1.05);
    if (mode === "heart") {
      showToast(`💖 漫天星光已为${cfg.herName}汇成 3D 跳动爱心！（再点一下还有惊喜哦）`, 3200);
    } else if (mode === "kitty") {
      showToast(`🐱 喵～星光变成了戴着爱心皇冠的 3D 星光${cfg.herName}！拖动可360°旋转看看`, 3600);
    } else if (mode === "galaxy") {
      showToast(`🌌 已展开旋转极光星云漩涡，双指/滚轮可自由缩放！`, 3000);
    } else {
      showToast(`🎄 星光已重新凝聚成极光圣诞树！`, 2600);
    }
  }

  function openOrnamentCard(orn) {
    audio.playSparkleChime(1.12);
    if (orn.action === "open-coupons") {
      openModal(couponsModal);
      return;
    }
    if (orn.action === "open-pact") {
      openModal(pactModal);
      return;
    }
    ornModalOrb.textContent = orn.icon || "⭐";
    ornModalOrb.style.borderColor = orn.color || "#fde68a";
    ornModalOrb.style.boxShadow = `0 0 32px ${orn.color || "#fde68a"}66`;
    ornModalTag.textContent = orn.tag || "冬日星愿";
    ornModalTitle.textContent = orn.title || orn.label;
    ornModalBody.textContent = orn.body || "";
    ornModalFooter.textContent = orn.footer || `—— ${cfg.myName}`;
    openModal(ornamentModal);
  }

  // ---- URL Hash Wish Encoding / Decoding (Cross-Device Shareable Wishes!) ----
  function encodeWishesToHash(wishes) {
    try {
      const compact = wishes.map((w) => ({
        i: w.icon,
        c: w.color,
        b: w.body,
        t: Number(w.t.toFixed(3)),
        a: Number(w.angle.toFixed(3))
      }));
      const json = JSON.stringify(compact);
      const bytes = new TextEncoder().encode(json);
      let bin = "";
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch {
      return "";
    }
  }

  function decodeWishesFromHash() {
    try {
      const hash = window.location.hash || "";
      const match = hash.match(/wishes=([A-Za-z0-9_-]+)/);
      if (!match) return [];
      const b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
      const arr = JSON.parse(new TextDecoder().decode(bytes));
      if (!Array.isArray(arr)) return [];
      return arr.map((w, idx) => ({
        id: `shared-wish-${idx}-${(w.b || "").slice(0, 8)}`,
        icon: w.i || "⭐",
        label: `${cfg.herName}的星愿`,
        tag: `专属星愿（已同步）`,
        color: w.c || "#ffe599",
        t: typeof w.t === "number" ? w.t : 0.35 + (idx % 5) * 0.1,
        angle: typeof w.a === "number" ? w.a : idx * 1.3,
        title: `${cfg.herName}的冬日星愿 ${w.i || "⭐"}`,
        body: w.b || "",
        footer: `由 ${cfg.herName} 许下 · ${cfg.myName} 负责悄悄实现 ✨`
      })).filter((w) => w.body);
    } catch {
      return [];
    }
  }

  let userWishes = [];

  function loadAllPersistentWishes() {
    const fromConfig = Array.isArray(cfg.savedWishes) ? cfg.savedWishes : [];
    const fromLocal = loadJSON(WISHES_KEY, []);
    const fromHash = decodeWishesFromHash();
    const merged = [];
    const seen = new Set();

    [...fromConfig, ...(Array.isArray(fromLocal) ? fromLocal : []), ...fromHash].forEach((w) => {
      if (!w || !w.body) return;
      const key = `${w.icon || "⭐"}|${w.body}`;
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(w);
    });
    userWishes = merged;
    if (fromHash.length > 0) {
      saveJSON(WISHES_KEY, userWishes);
    }
  }

  function syncOrnamentsToScene() {
    scene.setOrnaments([...cfg.ornaments, ...userWishes]);
    renderSavedWishesList();
  }

  function renderSavedWishesList() {
    if (!savedWishesList) return;
    savedWishesList.innerHTML = "";
    if (userWishes.length === 0) {
      savedWishesList.innerHTML = `<div class="saved-wish-empty">还没有挂上自定义心愿哦，写下第一颗星愿挂上树吧 ✨</div>`;
      return;
    }
    userWishes.forEach((w, idx) => {
      const row = document.createElement("div");
      row.className = "saved-wish-row";
      row.innerHTML = `
        <span>${w.icon || "⭐"}</span>
        <span class="saved-wish-text"></span>
        <button type="button" class="saved-wish-del" title="取下这颗心愿">✕</button>
      `;
      row.querySelector(".saved-wish-text").textContent = w.body;
      row.querySelector(".saved-wish-del").addEventListener("click", () => {
        const removed = userWishes.splice(idx, 1)[0];
        saveJSON(WISHES_KEY, userWishes);
        if (removed && removed.id) cloudDelete(removed.id);
        syncOrnamentsToScene();
        audio.playSoftPing();
        showToast("已取下这颗星愿");
      });
      savedWishesList.appendChild(row);
    });
  }

  function syncMusicButton(playing) {
    btnMusic.classList.toggle("active", playing);
    musicIcon.textContent = playing ? "🎶" : "🔇";
    musicLabel.textContent = playing ? "播放中" : "八音盒";
  }

  // ---- Initialize 3D Scene ----
  hydrateFromConfig();
  loadAllPersistentWishes();

  const scene = new window.AuroraChristmasScene(canvas, {
    onOrnamentClick(orn) {
      openOrnamentCard(orn);
    },
    onTopperClick() {
      audio.playSparkleChime(1.25);
      showToast(`✨ 树顶北极星被${cfg.herName}点亮啦！极光能量满格！`, 3000);
    },
    onSkyClick(isHeart) {
      audio.playSoftPing();
      if (isHeart) showToast(`💖 给${cfg.herName}放了一朵爱心烟花`, 1400);
    },
    onMorphChange(mode) {
      announceMorph(mode);
    },
    onChargeRelease() {
      audio.playSparkleChime(1.3);
      showToast(`⚡ 极光蓄力冲击波绽放！`, 2000);
    },
    onIntroArrived() {
      // Beat 3: Particle puppy & kitty materialize right beside the tree, then fade in UI cleanly
      audio.playSparkleChime(1.16);
      setTimeout(() => {
        document.body.classList.add("ui-ready");
      }, 900);
    },
    onPetsClick(anchor) {
      audio.playSparkleChime(1.15);
      if (anchor) spawnSparkles(anchor.x, anchor.y + 12, ["💖", "✨", "🐾", "💕"]);
    }
  });

  syncOrnamentsToScene();
  syncFromCloud();

  // ---- Opening Ritual (1: Pure Aurora Sky -> 2: Zoom into Tree -> 3: Puppy & Kitty Beside Tree) ----
  btnLightUp.addEventListener("click", () => {
    welcomeOverlay.classList.add("hidden");
    document.body.classList.remove("pets-revealed", "ui-ready");
    document.body.classList.add("is-lit");

    const started = audio.start();
    syncMusicButton(started);
    audio.playHarpGlissando();
    scene.lightUp();
  });

  // ---- Top-Right Quick Romantic Capsule Actions ----
  if (btnFlyIn) {
    btnFlyIn.addEventListener("click", () => {
      document.body.classList.remove("pets-revealed", "ui-ready");
      audio.playHarpGlissando();
      scene.replayFlyIn();
      syncMorphButton("tree");
    });
  }
  btnMeteors.addEventListener("click", () => {
    audio.playHarpGlissando();
    scene.triggerMeteorShower();
    showToast(`🌠 极光流星雨来啦！快闭眼许愿，${cfg.myName}陪${cfg.herName}一起看 ✨`, 4200);
  });

  btnPoster.addEventListener("click", () => {
    audio.playSparkleChime(1.16);
    const now = new Date();
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")} · 冬日星光夜${pactSignedAt ? " · 我们的约定已按爪生效 🐾" : ""}`;
    const dataUrl = scene.capturePosterDataURL({
      title: cfg.heroTitle,
      subtitle: `🐶 ${cfg.myName} × 🐱 ${cfg.herName} · 漫天星光与偏爱都归你`,
      dateStr
    });
    posterPreviewImg.src = dataUrl;
    btnDownloadPoster.href = dataUrl;
    openModal(posterModal);
  });

  btnPureView.addEventListener("click", () => {
    document.body.classList.add("pure-view");
    audio.playSoftPing();
    showToast("✨ 已进入纯净观赏模式，可自由旋转缩放或截屏录屏", 2400);
  });

  btnExitPure.addEventListener("click", () => {
    document.body.classList.remove("pure-view");
    audio.playSoftPing();
  });

  // ---- Dock Actions ----
  btnMorph.addEventListener("click", () => {
    const mode = scene.cycleMorphMode();
    announceMorph(mode);
  });

  btnTheme.addEventListener("click", () => {
    const nextTheme = scene.cycleTheme();
    themeLabel.textContent = nextTheme.name;
    audio.playSoftPing();
    showToast(`🎨 已切换为「${nextTheme.name}」极光配色`);
  });

  btnPact.addEventListener("click", () => {
    audio.playSoftPing();
    openModal(pactModal);
  });

  // ---- Add New Cloud-Saved Promise ----
  function handleAddPact() {
    const text = (pactNewInput.value || "").trim();
    if (!text) {
      showToast("先写下一条新约定再加入吧 📜");
      pactNewInput.focus();
      return;
    }
    const newItem = {
      id: `pact-item-${Date.now()}`,
      title: `新增约定 · ${cfg.herName} & ${cfg.myName}`,
      detail: text,
      createdAt: Date.now()
    };
    customPactItems.push(newItem);
    saveJSON(CUSTOM_PACTS_KEY, customPactItems);
    cloudUpsert(newItem.id, "pact_item", newItem);
    renderPact();
    pactNewInput.value = "";
    audio.playSparkleChime(1.18);
    const rect = btnAddPact.getBoundingClientRect();
    spawnSparkles(rect.left + rect.width / 2, rect.top, ["📜", "🐾", "💖", "✨"]);
    showToast(
      cloudConnected
        ? "☁️ 新约定已永久存入云端！双方打开链接都能看到 ✨"
        : "📜 新约定已加入并保存！",
      3400
    );
  }

  if (btnAddPact) btnAddPact.addEventListener("click", handleAddPact);
  if (pactNewInput) {
    pactNewInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddPact();
      }
    });
  }

  btnCoupons.addEventListener("click", () => {
    audio.playSoftPing();
    openModal(couponsModal);
  });

  btnWish.addEventListener("click", () => {
    audio.playSoftPing();
    if (scene.morphMode !== "tree") {
      scene.setMorphMode("tree");
      syncMorphButton("tree");
    }
    openModal(wishModal);
    setTimeout(() => wishInput.focus(), 120);
  });

  btnSnow.addEventListener("click", () => {
    const isStorm = scene.toggleSnowStorm();
    btnSnow.classList.toggle("active", isStorm);
    snowLabel.textContent = isStorm ? "漫天雪" : "暴雪";
    audio.playSoftPing();
    showToast(isStorm ? "❄️ 冬夜晶莹暴雪已开启！小呆猫记得穿厚外套～" : "❄️ 已切回温柔小雪");
  });

  btnFireworks.addEventListener("click", () => {
    scene.launchFireworkShow();
    showToast(`🎆 给${cfg.herName}的极光爱心烟花秀！`, 2600);
  });

  btnMusic.addEventListener("click", () => {
    const playing = audio.toggle();
    syncMusicButton(playing);
    showToast(playing ? "🎶 冬夜水晶八音盒已开启" : "🔇 八音盒已暂停");
  });

  // ---- Pact Paw-Print Signing ----
  btnSignPact.addEventListener("click", () => {
    const rect = btnSignPact.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (!pactSignedAt) {
      pactSignedAt = Date.now();
      saveJSON(PACT_KEY, pactSignedAt);
      cloudUpsert("pact-main", "pact", { signedAt: pactSignedAt });
      syncPactSignState();
      audio.playStampSound();
      scene.spawnFirework(cx, cy, true);
      scene.releaseSkyLanterns(6);
      scene.spawnShockwave(window.innerWidth * 0.5, window.innerHeight * 0.5, "#f9a8d4");
      spawnSparkles(cx, cy, ["🐾", "💖", "📜", "✨", "🐶"]);
      showToast("🐾 小狗已按爪宣誓！我们的约定星空见证永久生效！", 3600);
    } else {
      audio.playSoftPing();
      spawnSparkles(cx, cy, ["🐾", "💖", "✨"]);
      showToast("🐾 小狗已经按过爪啦，一条都不许反悔！", 2600);
    }
  });

  // ---- Wish Hanging Interaction ----
  iconPicker.addEventListener("click", (e) => {
    const btn = e.target.closest(".icon-choice");
    if (!btn) return;
    iconPicker.querySelectorAll(".icon-choice").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedWishIcon = btn.dataset.icon;
    selectedWishColor = btn.dataset.color;
  });

  btnSubmitWish.addEventListener("click", () => {
    const text = wishInput.value.trim();
    if (!text) {
      showToast("先写下一个小愿望再挂上去吧 ✨");
      wishInput.focus();
      return;
    }

    const newOrnament = {
      id: `wish-${Date.now()}`,
      icon: selectedWishIcon,
      label: `${cfg.herName}的星愿`,
      tag: `${cfg.herName}亲手挂上的星愿`,
      color: selectedWishColor,
      t: 0.24 + Math.random() * 0.56,
      angle: Math.random() * Math.PI * 2,
      title: `${cfg.herName}的冬日星愿 ${selectedWishIcon}`,
      body: text,
      footer: `由 ${cfg.herName} 许下 · ${cfg.myName} 负责悄悄实现 ✨`
    };

    userWishes.push(newOrnament);
    saveJSON(WISHES_KEY, userWishes);
    cloudUpsert(newOrnament.id, "wish", newOrnament);
    scene.addOrnament(newOrnament, true);
    renderSavedWishesList();
    audio.playSparkleChime(1.18);
    wishInput.value = "";
    closeModal(wishModal);
    showToast(
      cloudConnected
        ? `☁️ 星愿已永久存入云端并飞上圣诞树！双方打开链接都能看到`
        : `⭐ 星愿已保存在本机并飞上圣诞树！本浏览器刷新还在，点「复制带心愿链接」可同步给${cfg.herName}`,
      3800
    );
  });

  if (btnShareWishes) {
    btnShareWishes.addEventListener("click", async () => {
      if (userWishes.length === 0) {
        showToast("先挂上至少一颗心愿，再复制分享链接吧 ⭐");
        return;
      }
      const encoded = encodeWishesToHash(userWishes);
      const base = `${window.location.origin}${window.location.pathname}`;
      const shareUrl = `${base}#wishes=${encoded}`;
      const ok = await copyTextToClipboard(shareUrl);
      audio.playSparkleChime(1.15);
      showToast(
        ok
          ? `🔗 已复制含 ${userWishes.length} 颗心愿的专属链接！发给${cfg.herName}打开即可同步看到`
          : "已生成带心愿链接，可从地址栏直接复制分享",
        3800
      );
      try {
        window.history.replaceState(null, "", `#wishes=${encoded}`);
      } catch {}
    });
  }

  // ---- Modal Close Handlers ----
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.close);
      if (target) closeModal(target);
    });
  });

  allModals.forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      document.body.classList.remove("pure-view");
    }
  });
})();
