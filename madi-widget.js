/* مدي — مساعدة موقع khidmatyai.com
   ويدجت خفيف: فقاعة صغيرة، تسأل، وترد من بوابة الزوار الآمنة.
   مفيش بيانات محمد ولا أي أسرار — بوابة /api/site/chat معزولة. */
(function () {
  "use strict";
  if (window.__madiSiteLoaded) return;
  window.__madiSiteLoaded = true;

  var API = "https://madi.semohabiby7.workers.dev/api/site/chat";
  var opened = false;

  var css = document.createElement("style");
  css.textContent = [
    "#madiFab{position:fixed;inset-inline-start:18px;bottom:18px;z-index:9998;width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;",
    "background:linear-gradient(180deg,#2FD6C4,#1B9E92);color:#04120F;font-size:24px;font-weight:800;",
    "box-shadow:0 10px 28px #0000004d;display:grid;place-items:center;font-family:inherit}",
    "#madiFab:active{transform:scale(.95)}",
    "#madiBox{position:fixed;inset-inline-start:14px;bottom:88px;z-index:9999;width:min(360px,calc(100vw - 28px));",
    "max-height:min(70vh,520px);background:#0B131A;border:1px solid #1C3A47;border-radius:18px;display:none;",
    "flex-direction:column;overflow:hidden;box-shadow:0 20px 50px #00000066;font-family:'Cairo',system-ui,sans-serif;direction:rtl}",
    "#madiBox.on{display:flex}",
    "#madiHead{background:#10222B;padding:12px 14px;border-bottom:1px solid #1C3A47;display:flex;align-items:center;gap:8px}",
    "#madiHead b{color:#8FE9DE;font-size:14px}#madiHead span{color:#8FA6B0;font-size:11px}",
    "#madiClose{margin-inline-start:auto;background:transparent;border:0;color:#8FA6B0;font-size:20px;cursor:pointer}",
    "#madiLog{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;min-height:120px}",
    ".madiMsg{max-width:88%;padding:9px 11px;border-radius:13px;font-size:13.5px;line-height:1.75;white-space:pre-wrap;word-break:break-word}",
    ".madiMsg.me{align-self:flex-start;background:#182A34;color:#E8F2F4}",
    ".madiMsg.her{align-self:flex-end;background:#0F2A26;border:1px solid #1E4A42;color:#E8F2F4}",
    "#madiIn{display:flex;gap:7px;padding:10px;border-top:1px solid #1C3A47;background:#0B131A}",
    "#madiIn input{flex:1;background:#14232C;border:1px solid #1E3D4B;border-radius:11px;padding:9px 11px;color:#EAF3F5;font-family:inherit;font-size:13px}",
    "#madiIn button{background:linear-gradient(180deg,#2FD6C4,#1B9E92);border:0;border-radius:11px;padding:0 14px;color:#04120F;font-weight:800;font-family:inherit;cursor:pointer}",
  ].join("");
  document.head.appendChild(css);

  var fab = document.createElement("button");
  fab.id = "madiFab";
  fab.type = "button";
  fab.setAttribute("aria-label", "اسأل مدي");
  fab.textContent = "م";
  document.body.appendChild(fab);

  var box = document.createElement("section");
  box.id = "madiBox";
  box.innerHTML =
    '<div id="madiHead"><b>مدي</b><span>مساعدتك في خدمات مصر</span>' +
    '<button id="madiClose" aria-label="إغلاق">×</button></div>' +
    '<div id="madiLog"></div>' +
    '<div id="madiIn"><input id="madiTxt" placeholder="اسأل عن أي خدمة…" /><button id="madiSend">إرسال</button></div>';
  document.body.appendChild(box);

  var log = box.querySelector("#madiLog");
  function put(role, text) {
    var d = document.createElement("div");
    d.className = "madiMsg " + role;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function say(text) {
    var d = put("her", "…");
    d.textContent = "بفكر…";
    return d;
  }

  var greeted = false;
  fab.addEventListener("click", function () {
    opened = !opened;
    box.classList.toggle("on", opened);
    if (opened && !greeted) {
      greeted = true;
      put("her", "أهلاً بيك 👋 أنا مدي. اسألني عن أي خدمة — الورق المطلوب أو الخطوة اللي بعدها.");
    }
  });
  box.querySelector("#madiClose").addEventListener("click", function () {
    opened = false;
    box.classList.remove("on");
  });

  var busy = false;
  function send() {
    var inp = box.querySelector("#madiTxt");
    var q = (inp.value || "").trim();
    if (!q || busy) return;
    inp.value = "";
    put("me", q);
    var holder = say();
    busy = true;
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: q }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        holder.textContent = (d && d.text) || "مش لاقي إجابة — اكتب لنا من صفحة اتصل بنا.";
      })
      .catch(function () {
        holder.textContent = "الخط فصل عندي — جرّب تاني بعد لحظة.";
      })
      .then(function () { busy = false; });
  }
  box.querySelector("#madiSend").addEventListener("click", send);
  box.querySelector("#madiTxt").addEventListener("keydown", function (e) {
    if (e.key === "Enter") send();
  });
})();
