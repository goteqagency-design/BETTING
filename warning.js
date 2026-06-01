// ===== PointzWin Warning Popup (Every 10 Minutes) =====
(function () {
  const INTERVAL_MS = 10 * 60 * 1000; // 10 minutes
  const STORAGE_KEY = "pw_last_warning_time";

  function buildModal() {
    if (document.getElementById("pwWarningModal")) return;

    const modal = document.createElement("div");
    modal.id = "pwWarningModal";
    modal.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      display: none; align-items: center; justify-content: center;
      background: rgba(0,0,0,.55);
      padding: 18px;
    `;

    modal.innerHTML = `
      <div style="
        width: min(560px, 100%);
        background: rgba(15,22,39,.96);
        border: 1px solid rgba(255,255,255,.14);
        border-radius: 18px;
        box-shadow: 0 18px 55px rgba(0,0,0,.45);
        padding: 16px;
        color: #fff;
        font-family: Arial, sans-serif;
      ">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div style="font-weight:900; font-size:16px;">⚠️ Betting Risk Warning</div>
          <button id="pwWarnClose" style="
            width:42px;height:42px;border-radius:14px;
            border:1px solid rgba(255,255,255,.14);
            background: rgba(255,255,255,.06);
            color:#fff; cursor:pointer; font-size:18px;
          ">×</button>
        </div>

        <div style="margin-top:10px; line-height:1.55; color: rgba(255,255,255,.86); font-size:14px;">
          Betting involves risk and can result in losses. PointzWin does not guarantee winnings.
          Only wager what you can afford to lose. If betting is affecting your life, please seek help.
        </div>

        <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end;">
          <a href="terms.html" style="
            padding:12px 14px; border-radius:14px;
            border:1px solid rgba(255,255,255,.14);
            background: rgba(255,255,255,.06);
            color:#fff; text-decoration:none; font-weight:800;
          ">View Terms</a>

          <button id="pwWarnOk" style="
            padding:12px 14px; border-radius:14px;
            border:0; background: #1f58ff;
            color:#fff; cursor:pointer; font-weight:900;
          ">I Understand</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    function hide() {
      modal.style.display = "none";
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) hide();
    });

    document.getElementById("pwWarnClose").addEventListener("click", hide);
    document.getElementById("pwWarnOk").addEventListener("click", hide);
  }

  function showModal() {
    buildModal();
    const modal = document.getElementById("pwWarningModal");
    modal.style.display = "flex";
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  }

  function shouldShowNow() {
    const last = Number(localStorage.getItem(STORAGE_KEY) || "0");
    return Date.now() - last >= INTERVAL_MS;
  }

  // Show once on load if 10 minutes passed
  window.addEventListener("load", () => {
    if (shouldShowNow()) showModal();
  });

  // Then show every 10 minutes while user stays on the site
  setInterval(() => {
    showModal();
  }, INTERVAL_MS);
})();
