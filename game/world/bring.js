/* Progress from the game's first address. A browser keeps saves apart for each address, so the page left there sends the player on with
   the save after the #, which never leaves the device. It is only taken when there is no save here yet, and everything in it is checked
   again when the game reads it, like any other save. */
(function () {
  "use strict";
  const m = /^#save=([\w-]{4,2000000})$/.exec(location.hash); if (!m) return;
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* opened from a file */ }
  try {
    if (Object.keys(localStorage).some((k) => /^fractura\.save/.test(k))) return;
    const all = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
    if (!all || typeof all !== "object" || typeof all["fractura.save.v1"] !== "string") return;
    Object.keys(all).forEach((k) => { if (/^fractura\.[a-z0-9.]{1,20}$/.test(k) && typeof all[k] === "string") localStorage.setItem(k, all[k]); });
  } catch (e) { /* damaged link: a new game */ }
})();
