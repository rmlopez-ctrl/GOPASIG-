const BR = [
    "Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Dela Paz", "Kalawaan",
    "Kapasigan", "Kapitolyo", "Malinao", "Manggahan", "Maybunga", "Oranbo", "Palatiw",
    "Pinagbuhatan", "Pineda", "Rosario", "Sagad", "San Antonio", "San Joaquin", "San Jose",
    "San Miguel", "San Nicolas", "Santa Cruz", "Santa Lucia", "Santa Rosa", "Santo Tomas",
    "Santolan", "Sumilang", "Ugong"
];

const DEF = [
    {
        id: 1,
        n: "Maybunga Rainforest Park",
        c: "Pamilya",
        e: "🌳",
        bg: "#7bc47f",
        fee: "Libre ang pasok; may bayad ang ilang activities",
        h: "Lun-Sab 8AM-5PM, sarado ng Linggo (i-check muna)",
        d: "City park sa Barangay Maybunga na may lagoon, gardens, play areas at iba pang family activities.",
        ll: [14.5753, 121.09774],
        via: "jeepney o UV papuntang Maybunga; magtanong sa babaan para sa Rainforest Park"
    },
    {
        id: 2,
        n: "Capitol Commons",
        c: "Kainan",
        e: "🍽️",
        bg: "#f2a65a",
        fee: "Libre ang pasok; depende sa bibilhin",
        h: "Depende sa establishment",
        d: "Lifestyle district sa Meralco Avenue, Ortigas Center area ng Pasig, na may park, restaurants at cafés.",
        ll: [14.57566, 121.06354],
        via: "jeepney o UV papuntang Meralco Ave o Shaw Boulevard, saka maglakad papuntang Capitol Commons"
    },
    {
        id: 3,
        n: "Immaculate Conception Cathedral of Pasig",
        c: "Pasyalan",
        e: "⛪",
        bg: "#c9a7e8",
        fee: "Libre",
        h: "Tue-Sun, 8AM-11:30AM at 1PM-5PM (i-check ang parish schedule)",
        d: "Makasaysayang cathedral na itinatag noong 1573, nasa lumang sentro ng Pasig.",
        ll: [14.56049, 121.07704],
        via: "jeepney papuntang Pasig Palengke o Plaza, saka maglakad papunta sa cathedral"
    },
    {
        id: 4,
        n: "Pasig City Museum",
        c: "Pasyalan",
        e: "🏛️",
        bg: "#7aa7e8",
        fee: "I-check muna ang entrance fee",
        h: "Tue-Sun, 9AM-4PM (i-check muna)",
        d: "Museo sa dating Concepcion Mansion na nagpapakita ng kasaysayan at kultura ng Pasig.",
        ll: [14.56097, 121.07633],
        via: "jeepney papuntang Pasig Palengke o Plaza, saka maglakad papunta sa Plaza Rizal"
    },
    {
        id: 5,
        n: "Bahay na Tisa",
        c: "Pasyalan",
        e: "🏠",
        bg: "#e8a7b8",
        fee: "I-confirm sa may-ari",
        h: "Lun-Biy 2PM-7PM (mag-message muna bago pumunta)",
        d: "Makasaysayang bahay sa P. Gomez Street, Barangay San Jose, na kinilalang Important Cultural Property.",
        ll: [14.56068, 121.07425],
        via: "jeepney papuntang Pasig Palengke, saka maglakad o mag-tricycle papuntang P. Gomez Street"
    },
    {
        id: 6,
        n: "Plaza Rizal",
        c: "Pamilya",
        e: "🌳",
        bg: "#5cc2c9",
        fee: "Libre",
        h: "Bukas buong araw",
        d: "Pampublikong plaza sa heritage area ng Pasig, katabi ng cathedral at Pasig City Museum.",
        ll: [14.5606, 121.07632],
        via: "jeepney papuntang Pasig Palengke o Plaza"
    },
    {
        id: 7,
        n: "Arco de Emperador - Arcovia City",
        c: "Pasyalan",
        e: "🏛️",
        bg: "#f2a65a",
        fee: "Libre ang outdoor viewing",
        h: "Bukas buong araw (iwasan ang tanghaling-tapat; mainit)",
        d: "Kilalang arko at photo spot sa Arcovia City, Barangay Ugong, Pasig, sa tabi ng C-5.",
        ll: [14.57747, 121.07609],
        via: "jeepney o UV papuntang C-5/Ugong, saka maglakad papuntang Arcovia City"
    },
    {
        id: 8,
        n: "Pasig City Mega Market (Pasig Palengke)",
        c: "Pasyalan",
        e: "🛒",
        bg: "#8fd18f",
        fee: "Libre pumasok; depende sa bibilhin",
        h: "Depende sa puwesto (karaniwang umaga hanggang hapon)",
        d: "Pangunahing palengke ng Pasig sa Caruncho Avenue, malapit sa Pasig City Hall. Sariwang gulay, isda, karne at lokal na pagkain.",
        ll: [14.55866, 121.08459],
        via: "jeepney o UV papuntang Pasig Palengke o Pasig City Hall; bumaba sa Caruncho Avenue"
    },
    {
        id: 9,
        n: "Tiendesitas",
        c: "Pamilya",
        e: "🛍️",
        bg: "#f4b183",
        fee: "Libre ang pasok; may bayad ang parking",
        h: "Araw-araw, mga 10AM-10PM (i-check muna)",
        d: "Village-style na pamilihan sa Ortigas Avenue na may tindahan ng handicrafts, kainan, pet shops at pang-pamilyang pasyalan.",
        ll: [14.58607, 121.07799],
        via: "jeepney o UV papuntang Ortigas Avenue Extension o C-5; bumaba sa Tiendesitas"
    },
    {
        id: 10,
        n: "Metrowalk",
        c: "Kainan",
        e: "🍻",
        bg: "#d4a5e8",
        fee: "Libre ang pasok; depende sa bibilhin",
        h: "Gabi hanggang madaling-araw (depende sa resto/bar)",
        d: "Kilalang entertainment at dining complex sa Meralco Avenue na may restaurants, bars at live bands.",
        ll: [14.58756, 121.06404],
        via: "jeepney o UV papuntang Ortigas Center/Meralco Ave; bumaba sa Metrowalk"
    },
    {
        id: 11,
        n: "Kapitolyo Food Strip",
        c: "Kainan",
        e: "🍕",
        bg: "#ffb74d",
        fee: "Depende sa kainan",
        h: "Tanghali-hatinggabi (depende sa resto)",
        d: "Sikat na food strip sa East Capitol Drive, Barangay Kapitolyo, na maraming restaurants, cafés at hangout spots.",
        ll: [14.57184, 121.06055],
        via: "jeepney papuntang Kapitolyo (mula Shaw Blvd o Meralco Ave), saka maglakad papuntang East Capitol Drive"
    }
];

const K = "gopasig_v2";
let S;
try {
    S = JSON.parse(localStorage.getItem(K));
}
catch (e) { }
S = S || {
    spots: DEF, pts: 0, done: [], it: [], rev: [{ u: "Maria", s: "Rainforest Park", t: "Ang ganda, pamilya-friendly!" }], ev: ["Pasig Christmas Festival - Dec 15"], chat: []
};

const hp = p => btoa(unescape(encodeURIComponent(p)));
S.users = S.users || [];
const SK = "gopasig_sess";
let sess = {};
try {
    sess = JSON.parse(sessionStorage.getItem(SK)) || {};
}
catch (e) { }
S.cur = sess.cur || null;
S.adm = sess.adm || null;
{
    const u = S.cur && S.users.find(x => x.e == S.cur);
    if (u) {
        S.pts = u.pts || 0;
        S.done = u.done || [];
        S.it = u.it || [];
    } else {
        S.cur = null;
        S.pts = 0;
        S.done = [];
        S.it = [];
    }
}
if (S.sv !== 3) {
    const ok = x => DEF.some(d => d.id == x);
    S.spots = DEF.map(x => ({ ...x }));
    S.sv = 3;
    S.it = (S.it || []).filter(ok);
    S.done = (S.done || []).filter(ok);
    S.users.forEach(u => {
        u.it = (u.it || []).filter(ok);
        u.done = (u.done || []).filter(ok);
    });
}
S.rev.forEach(r => r.r = r.r || 5);
if (!S.users.length) {
    S.users.push({
        age: 22, g: "Female", tt: "Local Visitor", photo: "",
        pts: 300, done: [1, 2, 3], it: [], off: false
    });
}

const save = () => {
    if (S.cur) {
        const u = S.users.find(x => x.e == S.cur);
        if (u) {
            u.pts = S.pts;
            u.done = S.done;
            u.it = S.it;
        }
    }
    try {
        sessionStorage.setItem(SK, JSON.stringify({ cur: S.cur, adm: S.adm }));
    }
    catch (e) { }
    try {
        localStorage.setItem(K, JSON.stringify({ ...S, cur: null, adm: null, pts: 0, done: [], it: [] }));
    }
    catch (e) { }
};
window.addEventListener("storage", ev => {
    if (ev.key !== K || !ev.newValue) {
        return;
    }
    try {
        const N = JSON.parse(ev.newValue), keep = { cur: S.cur, adm: S.adm, pts: S.pts, done: S.done, it: S.it };
        Object.keys(S).forEach(k => delete S[k]);
        Object.assign(S, N, keep);
        const u = S.cur && S.users.find(x => x.e == S.cur);
        if (u) {
            S.pts = u.pts || 0;
            S.done = u.done || [];
            S.it = u.it || [];
        }
    }
    catch (e) { }
});

let tab = "home", fil = "All", sub = "Profile", rv = null, map = null, guide = null, W = null;
const $ = s => document.querySelector(s), esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const badge = p => p >= 500 ? "Pasig Master" : p >= 200 ? "Adventurer" : "Baguhan";
const TABS = [["home", "🏠", "Home"], ["commute", "🚌", "Commute"], ["explore", "🧭", "Explore"], ["weather", "☁️", "Weather"], ["user", "👤", "User"]];
const GENDERS = ["Male", "Female", "Prefer not to say"];
const TTYPES = ["Local Visitor", "Domestic Tourist", "Foreign Tourist"];
let pf = null;
const curUser = () => S.users.find(x => x.e == S.cur);
const okEmail = e => /^\S+@\S+\.\S+$/.test(e);
const opts = (list, sel) => list.map(x => `<option ${x == sel ? "selected" : ""}>${x}</option>`).join("");
const avatarHtml = () => {
    const u = curUser();
    return u && u.photo ? `<img src="${esc(u.photo)}" alt="">` : "🙂";
};

const field = (icon, inner) => `<div class="af"><span>${icon}</span>${inner}</div>`;
const pwField = (id, ph) => field("🔒", `<input id="${id}" type="password" placeholder="${ph}"><button type="button" class="eye" onclick="togglePw('${id}',this)">👁</button>`);

function togglePw(id, b) {
    const i = $("#" + id);
    i.type = i.type == "password" ? "text" : "password";
    b.textContent = i.type == "password" ? "👁" : "🙈";
}

function go(t) {
    tab = t;
    pf = null;
    rv = null;
    guide = null;
    render();
}

function checkin(id) {
    if (S.done.includes(id)) {
        return;
    }
    S.done.push(id);
    S.pts += 100;
    save();
    if (S.pts == 200 || S.pts == 500) {
        alert("🎉 Bagong badge: " + badge(S.pts) + "!");
    }
    if (tab == "explore" && map) {
        const e = document.querySelector(".pts"), p = S.spots.find(x => x.id == id);
        if (e) {
            e.textContent = "⭐ " + S.pts;
        }
        if (p && MK[id]) {
            MK[id].setIcon(pin(p));
            MK[id].setPopupContent(popHtml(p));
        }
        return;
    }
    render();
}

function goNav(id, bi) {
    tab = "explore";
    rv = null;
    guide = null;
    render();
    startNav(id, bi);
}

function addIt(id) {
    if (!S.it.includes(id)) {
        S.it.push(id);
    }
    save();
    render();
}

const slug = p => p.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const IMAGE_FILES = {
    1: "maybunga-rainforest-park.jpg",
    2: "capitol-commons.webp",
    3: "immaculate-conception-cathedral-of-pasig.jpg",
    4: "pasig-city-museum.webp",
    5: "bahay-na-tisa.jpg",
    6: "plaza-rizal.webp",
    7: "arco-de-emperador-arcovia-city.jpg",
    8: "pasig-city-mega-market-pasig-palengke.jpg",
    10: "metrowalk.jpg",
    11: "kapitolyo-food-strip.jpg"
};
const imgOf = p => p.img || IMAGE_FILES[p.id] || slug(p) + ".jpg";

function imgErr(el) {
    if (el.dataset.t != "1" && /\.jpg$/.test(el.src)) {
        el.dataset.t = "1";
        el.src = el.src.replace(/\.jpg$/, ".png");
    } else {
        el.remove();
    }
}

function card(p) {
    const d = S.done.includes(p.id);
    return `<div class="card"><div class="pic" style="background:${p.bg}">${p.e}<img src="${esc(imgOf(p))}" alt="${esc(p.n)}" onerror="imgErr(this)"></div><div class="cb"><h3>${esc(p.n)}</h3>
<div class="m">${esc(p.c)} • Fee: ${esc(p.fee)} • ${esc(p.h)}</div><p>${esc(p.d)}</p><div class="row">
<button class="b" ${d ? "disabled" : ""} onclick="checkin(${p.id})">${d ? "✔ Naka-check-in" : "📍 Check-in +100"}</button>
<button onclick="addIt(${p.id})">${S.it.includes(p.id) ? "✔ Itinerary" : "➕ Itinerary"}</button><button onclick="goNav(${p.id})">🧭 Navigate</button><button onclick="rv=${p.id};render()">⭐ Review</button></div></div></div>`;
}

function home() {
    const cs = ["All", "Pasyalan", "Kainan", "Pamilya"];
    const ev = S.ev.length ? `<div class="card"><div class="cb"><b>📢 City Event Announcements</b>${S.ev.map(e => `<div class="m" style="margin-top:6px">• ${esc(e)}</div>`).join("")}</div></div>` : "";
    let f = "";
    if (rv) {
        const p = S.spots.find(x => x.id == rv);
        f = `<div class="card"><div class="cb"><h3>Review: ${esc(p.n)}</h3><select class="f" id="rs" style="width:100%;padding:9px"><option value="5">★★★★★ (5)</option><option value="4">★★★★☆ (4)</option><option value="3">★★★☆☆ (3)</option><option value="2">★★☆☆☆ (2)</option><option value="1">★☆☆☆☆ (1)</option></select><textarea id="rt" placeholder="Feedback mo..."></textarea><button class="b" onclick="addRev('${esc(p.n)}')">Ipadala</button> <button onclick="rv=null;render()">Cancel</button></div></div>`;
    }
    return ev + f + `<div class="row" style="margin:0 0 12px">${cs.map(c => `<button class="chip ${fil == c ? "on" : ""}" onclick="fil='${c}';render()">${c}</button>`).join("")}</div>` + S.spots.filter(p => fil == "All" || p.c == fil).map(card).join("");
}

function addRev(s) {
    const t = $("#rt").value.trim();
    if (!t) {
        return alert("Isulat ang feedback mo");
    }
    const u = S.users.find(x => x.e == S.cur);
    S.rev.push({ u: u ? u.n : "Guest", s, t, r: +$("#rs").value });
    rv = null;
    save();
    alert("Salamat sa review!");
    render();
}

function commute() {
    const o = S.spots.map(p => `<option value="${p.id}">${esc(p.n)}</option>`).join("");
    let g = "";
    if (guide) {
        const p = S.spots.find(x => x.id == guide.d);
        g = `<div class="card" style="border:0"><div class="gh">Commute Guide</div><div class="gs">${esc(guide.b)} to ${esc(p.n)}</div><div class="op">Option A</div><div class="gb">
<p><b>1. From ${esc(guide.b)}:</b> Maglakad o sumakay ng tricycle papunta sa pinakamalapit na main road o sakayan ng jeepney.</p>
<p><b>2. Main route:</b> Sumakay ng ${esc(p.via)}.</p><p><b>3. Papunta sa ${esc(p.n)}:</b> Mula sa babaan, maglakad o mag-tricycle. Bukas: ${esc(p.h)}. Fee: ${esc(p.fee)}.</p>
${esc(guide.b)} papunta sa ${esc(p.n)}.</i></p><div class="row" style="margin-top:0"><button class="b" onclick="goNav(${p.id},${BR.indexOf(guide.b)})">🧭 Navigate Here</button></div></div></div>`;
    }
    return `<div class="sel"><label>Select Barangay</label><select id="cb">${BR.map(b => `<option ${guide && guide.b == b ? "selected" : ""}>${b}</option>`).join("")}</select></div>
<div class="sel"><label>Select Destination</label><select id="cd">${o}</select></div><div style="text-align:center"><button class="b" style="padding:10px 36px" onclick="guide={b:$('#cb').value,d:+$('#cd').value};render()">Search</button></div><div style="margin-top:14px">${g}</div>`;
}

function explore() {
    return `<div class="navw"><div id="lm"></div><div id="navp"></div></div>`;
}

function pin(p) {
    const d = S.done.includes(p.id);
    return L.divIcon({ className: "", iconSize: [46, 58], iconAnchor: [23, 56], popupAnchor: [0, -52], html: `<div style="position:relative;width:46px;height:58px"><div style="position:absolute;left:1px;top:0;width:44px;height:44px;background:#d92d2d;border:3px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg) translate(3px,3px);box-shadow:0 2px 6px #0007"></div><div style="position:absolute;left:7px;top:6px;width:32px;height:32px;border-radius:50%;overflow:hidden;background:${p.bg};display:flex;align-items:center;justify-content:center;font-size:17px;border:2px solid #fff">${p.e}<img src="${esc(imgOf(p))}" onerror="imgErr(this)" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div>${d ? '<div style="position:absolute;right:-2px;top:-4px;background:#2e9e4f;color:#fff;border-radius:50%;width:18px;height:18px;font:700 11px/18px system-ui;text-align:center;border:2px solid #fff">✓</div>' : ""}</div>` });
}

function initMap() {
    const pts = S.spots.map(p => p.ll);
    ME = null;
    NL = null;
    map = L.map("lm", { zoomControl: false }).setView([14.5764, 121.0847], 13);
    if (pts.length) {
        map.fitBounds(pts, { padding: [60, 60], maxZoom: 14 });
    }
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18, attribution: "Tiles © Esri" }).addTo(map);
    MK = {};
    const mk = MK;
    S.spots.forEach(p => {
        mk[p.id] = L.marker(p.ll, { icon: pin(p) }).addTo(map).bindPopup(() => popHtml(p), { maxWidth: 270 });
    });
    const ts = L.control({ position: "topleft" });
    ts.onAdd = () => {
        const d = L.DomUtil.create("div");
        d.style.cssText = "position:relative;width:min(330px,calc(100vw - 96px))";
        d.innerHTML = `<select style="width:100%;appearance:none;-webkit-appearance:none;padding:12px 36px 12px 14px;border-radius:10px;border:2px solid #222;background:#fff;box-shadow:0 2px 6px #0005;font:600 16px Georgia,serif;letter-spacing:1px"><option value="">Tourist Spots</option>${S.spots.map(p => `<option value="${p.id}">${esc(p.n)}</option>`).join("")}</select><span style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:20px;font-weight:700;pointer-events:none">⋮</span>`;
        L.DomEvent.disableClickPropagation(d);
        d.firstChild.onchange = e => {
            const id = e.target.value;
            if (id && mk[id]) {
                map.flyTo(mk[id].getLatLng(), 16);
                mk[id].openPopup();
            }
        };
        return d;
    };
    ts.addTo(map);
    const lc = L.control({ position: "topright" });
    lc.onAdd = () => {
        const b = L.DomUtil.create("button");
        b.innerHTML = "◎";
        b.style.cssText = "width:42px;height:42px;font-size:22px;border-radius:50%;padding:0;box-shadow:0 2px 6px #0005";
        L.DomEvent.on(b, "click", e => {
            L.DomEvent.stop(e);
            map.locate({ setView: true, maxZoom: 16 });
        });
        return b;
    };
    lc.addTo(map);
    L.control.zoom({ position: "topright" }).addTo(map);
    map.on("locationfound", e => setMe(e.latlng, true));
    map.on("locationerror", () => alert("Paki-allow ang location permission."));
    if (NAV) {
        NAV = null;
    }
}

let NAV = null, NM = "car", MK = {}, ME = null, NL = null, OM = null;
const GEO = {};

async function geoBrgy(name) {
    if (GEO[name]) {
        return GEO[name];
    }
    const inPasig = h => +h.lat > 14.50 && +h.lat < 14.64 && +h.lon > 121.03 && +h.lon < 121.13;
    const qs = ["Barangay " + name + ", Pasig, Metro Manila, Philippines", name + ", Pasig, Philippines"];
    for (const q of qs) {
        try {
            const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=ph&q=" + encodeURIComponent(q));
            const h = (await r.json()).find(inPasig);
            if (h) {
                return GEO[name] = L.latLng(+h.lat, +h.lon);
            }
        }
        catch (e) { }
    }
    return null;
}

function setOrigin(ll, name) {
    if (!map) {
        return;
    }
    if (OM) {
        OM.remove();
    }
    OM = L.circleMarker(ll, { radius: 10, color: "#fff", weight: 3, fillColor: "#16a34a", fillOpacity: 1 }).addTo(map).bindTooltip("Brgy. " + name, { permanent: true, direction: "top", offset: [0, -8] });
}

const MODES = { car: { s: "routed-car", p: "driving", l: "🚗 Sasakyan", v: 0 }, foot: { s: "routed-foot", p: "foot", l: "🚶 Lakad", v: 1.25 }, bike: { s: "routed-bike", p: "bike", l: "🚲 Bisikleta", v: 4.2 } };
const MD = {
    "left": "Kumaliwa", "right": "Kumanan", "slight left": "Bahagyang kumaliwa", "slight right": "Bahagyang kumanan", "sharp left": "Kumaliwa nang matalim", "sharp right": "Kumanan nang matalim", "straight": "Dumiretso", "uturn": "Mag-U-turn"
};

const ARW = {
    "left": "⬅️", "right": "➡️", "slight left": "↖️", "slight right": "↗️", "sharp left": "⬅️", "sharp right": "➡️", "straight": "⬆️", "uturn": "↩️"
};

const fmtD = m => m >= 1000 ? (m / 1000).toFixed(1) + " km" : Math.max(5, Math.round(m / 5) * 5) + " m";
const fmtT = s => {
    const m = Math.max(1, Math.round(s / 60));
    return m >= 60 ? (Math.floor(m / 60) + " oras " + (m % 60 ? m % 60 + " min" : "")).trim() : m + " min";
};

function stepText(s) {
    const m = s.maneuver || {}, t = m.type, md = m.modifier, nm = s.name ? " sa " + s.name : "";
    if (t == "depart") {
        return "Magsimula" + nm;
    }
    if (t == "arrive") {
        return "Nakarating ka na sa destinasyon" + (md == "left" ? " (nasa kaliwa)" : md == "right" ? " (nasa kanan)" : "");
    }
    if (t == "roundabout" || t == "rotary" || t == "roundabout turn") {
        return "Pumasok sa rotonda" + (m.exit ? " at lumabas sa ika-" + m.exit + " labasan" : "") + nm;
    }
    if (t == "exit roundabout" || t == "exit rotary") {
        return "Lumabas sa rotonda" + nm;
    }
    if (t == "merge") {
        return "Sumanib" + nm;
    }
    if (t == "fork") {
        return (MD[md] || "Magpatuloy") + " sa sangandaan" + nm;
    }
    if (t == "end of road") {
        return (MD[md] || "Magpatuloy") + " sa dulo ng kalsada" + nm;
    }
    return (MD[md] || "Magpatuloy") + nm;
}

function stepIcon(s) {
    const m = s.maneuver || {};
    return m.type == "depart" ? "📍" : m.type == "arrive" ? "🏁" : /roundabout|rotary/.test(m.type || "") ? "🔄" : (ARW[m.modifier] || "⬆️");
}

function popHtml(p) {
    const d = S.done.includes(p.id);
    return `<div style="min-width:200px"><img src="${esc(imgOf(p))}" style="width:100%;border-radius:6px;max-height:110px;object-fit:cover" onerror="this.remove()"><br><b>${esc(p.n)}</b><br>${esc(p.c)} • ${esc(p.fee)} • ${esc(p.h)}
<div style="margin-top:8px"><button class="b" style="width:100%" onclick="startNav(${p.id})">🧭 Navigate Here</button></div>
<div class="row" style="margin-top:6px"><button onclick="checkin(${p.id})" ${d ? "disabled" : ""}>📍 Check-in</button></div></div>`;
}

function setMe(ll, open) {
    if (!map) {
        return;
    }
    if (ME) {
        ME.setLatLng(ll);
    } else {
        ME = L.circleMarker(ll, { radius: 9, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1 }).addTo(map).bindPopup("Ikaw ito");
    }
    if (open) {
        ME.openPopup();
    }
}

async function fetchRoute(a, b, mode) {
    const M = MODES[mode], c = a.lng + "," + a.lat + ";" + b[1] + "," + b[0], q = "?overview=full&geometries=geojson&steps=true", urls = ["https://routing.openstreetmap.de/" + M.s + "/route/v1/" + M.p + "/" + c + q];
    if (mode == "car") {
        urls.push("https://router.project-osrm.org/route/v1/driving/" + c + q);
    }
    for (const u of urls) {
        try {
            const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12000);
            const r = await fetch(u, { signal: ctl.signal });
            clearTimeout(t);
            const j = await r.json();
            if (j.code == "Ok" && j.routes && j.routes[0]) {
                return j.routes[0];
            }
        }
        catch (e) { }
    }
    return null;
}

const FIT = { paddingTopLeft: [40, 70], paddingBottomRight: [40, 250] };

async function navRoute() {
    const n = NAV;
    if (!n || !map || !n.from) {
        return;
    }
    n.st = n.st == "arr" ? "arr" : "load";
    navUI();
    const r = await fetchRoute(n.from, n.to.ll, n.mode);
    if (NAV !== n || !map) {
        return;
    }
    if (NL) {
        NL.remove();
        NL = null;
    }
    if (!r) {
        n.r = null;
        n.dist = map.distance(n.from, n.to.ll);
        if (n.st != "arr") {
            n.st = "fail";
        }
        NL = L.layerGroup([L.polyline([n.from, n.to.ll], { color: "#b3131b", weight: 4, dashArray: "8 8" })]).addTo(map);
        map.fitBounds([n.from, n.to.ll], FIT);
        navUI();
        return;
    }
    const co = r.geometry.coordinates.map(c => [c[1], c[0]]), M = MODES[n.mode];
    NL = L.layerGroup([L.polyline(co, { color: "#fff", weight: 11, opacity: .95 }), L.polyline(co, { color: "#1d4ed8", weight: 6, opacity: .95 })]).addTo(map);
    n.r = r;
    n.dist = r.distance;
    n.dur = M.v ? r.distance / M.v : r.duration;
    n.steps = [].concat(...r.legs.map(l => l.steps)).map(s => ({ t: stepText(s), a: stepIcon(s), d: s.distance, ll: [s.maneuver.location[1], s.maneuver.location[0]] }));
    if (n.st != "arr") {
        n.st = "ok";
    }
    map.fitBounds(L.latLngBounds(co), FIT);
    navUI();
}

function startNav(id, bi) {
    const p = S.spots.find(x => x.id == id);
    if (!p || !map) {
        return;
    }
    if (NAV && NAV.w != null) {
        navigator.geolocation.clearWatch(NAV.w);
    }
    if (NL) {
        NL.remove();
        NL = null;
    }
    if (OM) {
        OM.remove();
        OM = null;
    }
    map.closePopup();
    const fixed = bi != null && BR[bi] != null;
    const n = NAV = {
        to: p, mode: NM, st: "loc", open: false, w: null, from: null, bi: fixed ? bi : null, bn: fixed ? BR[bi] : null
    };
    navUI();
    if (fixed) {
        geoBrgy(n.bn).then(ll => {
            if (NAV !== n || !map) {
                return;
            }
            if (!ll) {
                n.st = "err";
                n.msg = "Hindi mahanap sa mapa ang Brgy. " + n.bn + " (kailangan ng internet). Subukan ulit.";
                return navUI();
            }
            n.from = ll;
            setOrigin(ll, n.bn);
            navRoute();
        });
        return;
    }
    if (!navigator.geolocation || window.isSecureContext === false) {
        n.st = "err";
        n.msg = "Hindi available ang location sa browser na ito. Buksan ang app gamit ang HTTPS link o localhost.";
        return navUI();
    }
    navigator.geolocation.getCurrentPosition(pos => {
        if (NAV !== n || !map) {
            return;
        }
        n.from = L.latLng(pos.coords.latitude, pos.coords.longitude);
        setMe(n.from, false);
        n.w = navigator.geolocation.watchPosition(q => {
            if (NAV !== n || !map) {
                return;
            }
            const ll = L.latLng(q.coords.latitude, q.coords.longitude);
            n.from = ll;
            setMe(ll, false);
            if (map.distance(ll, n.to.ll) < 40 && n.st != "arr") {
                n.st = "arr";
                navUI();
            }
        }, () => { }, { enableHighAccuracy: true, maximumAge: 5000 });
        navRoute();
    }, err => {
        if (NAV !== n) {
            return;
        }
        n.st = "err";
        n.msg = err.code == 1 ? "Hindi pinayagan ang location. I-allow ang Location para sa site na ito (🔒 sa address bar o Settings ng browser), tapos subukan ulit." : err.code == 2 ? "Hindi ma-detect ang location mo ngayon. I-on ang GPS/Wi-Fi at subukan ulit." : "Natagalan ang paghahanap ng location mo. Subukan ulit.";
        navUI();
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
}

function navMode(k) {
    NM = k;
    if (!NAV) {
        return;
    }
    NAV.mode = k;
    if (NAV.from) {
        navRoute();
    } else {
        navUI();
    }
}

function navToggle() {
    if (NAV) {
        NAV.open = !NAV.open;
        navUI();
    }
}

function navStep(i) {
    if (NAV && NAV.steps && map) {
        map.flyTo(NAV.steps[i].ll, 17);
    }
}

function navRefresh() {
    const n = NAV;
    if (!n) {
        return;
    }
    n.st = "loc";
    navUI();
    navigator.geolocation.getCurrentPosition(pos => {
        if (NAV !== n || !map) {
            return;
        }
        n.from = L.latLng(pos.coords.latitude, pos.coords.longitude);
        setMe(n.from, false);
        navRoute();
    }, () => {
        if (NAV === n) {
            n.st = "err";
            n.msg = "Hindi ma-update ang location mo. Subukan ulit.";
            navUI();
        }
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
}

function stopNav() {
    if (NAV && NAV.w != null) {
        navigator.geolocation.clearWatch(NAV.w);
    }
    NAV = null;
    if (OM) {
        OM.remove();
        OM = null;
    }
    if (NL) {
        NL.remove();
        NL = null;
    }
    navUI();
}

function navUI() {
    const el = $("#navp");
    if (!el) {
        return;
    }
    const n = NAV;
    if (!n) {
        el.innerHTML = "";
        return;
    }
    const head = `<div class="nh"><b>🧭 ${n.bn ? "Brgy. " + esc(n.bn) + " → " : ""}${esc(n.to.n)}</b><button class="r" onclick="stopNav()">⏹ Stop Navigation</button></div>`;
    const modes = `<div class="nm">${Object.keys(MODES).map(k => `<button class="chip ${n.mode == k ? "on" : ""}" onclick="navMode('${k}')">${MODES[k].l}</button>`).join("")}</div>`;
    let b = "";
    if (n.st == "loc") {
        b = `<div class="m" style="margin:8px 0">📡 ${n.bn ? "Hinahanap ang Brgy. " + esc(n.bn) + "..." : "Hinahanap ang kasalukuyan mong location... (i-allow ang permission kung hihingin)"}</div>`;
    } else if (n.st == "err") {
        b = `<div class="m" style="margin:8px 0;color:#b3131b">⚠️ ${esc(n.msg)}</div><div class="nact"><button class="b" onclick="startNav(${n.to.id}${n.bi != null ? "," + n.bi : ""})">🔁 Subukan ulit</button>${n.bi != null ? `<button onclick="startNav(${n.to.id})">📡 Gamitin ang GPS</button>` : ""}</div>`;
    } else {
        b = modes;
        if (n.st == "load") {
            b += `<div class="m" style="margin:8px 0">🛣️ Kinukuha ang ruta...</div>`;
        } else if (n.st == "fail") {
            b += `<div class="m" style="margin:8px 0">⚠️ Hindi makuha ang ruta ngayon (kailangan ng internet). Straight-line distance lang: <b>${fmtD(n.dist)}</b>.</div><div class="nact"><button class="b" onclick="navRoute()">🔁 Ulitin</button></div>`;
        } else {
            if (n.st == "arr") {
                b += `<div style="font-weight:700;color:#2e7d32;margin:4px 0">🏁 Nakarating ka na sa ${esc(n.to.n)}!</div>`;
            }
            const eta = new Date(Date.now() + n.dur * 1000).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" });
            b += `<div class="nsum"><div><b>${fmtD(n.dist)}</b><span>Distance</span></div><div><b>${fmtT(n.dur)}</b><span>Travel time</span></div><div><b>${eta}</b><span>ETA</span></div></div>
<div class="nact"><button onclick="navToggle()">${n.open ? "▼ Itago" : "▲ Ipakita"} ang Step-by-step (${n.steps.length})</button>${n.bi != null ? `<button onclick="startNav(${n.to.id})">📡 Mula sa GPS ko</button>` : `<button onclick="navRefresh()">🔄 I-update</button>`}</div>`;
            if (n.open) {
                b += `<ol class="nsteps">${n.steps.map((s, i) => `<li onclick="navStep(${i})"><span class="ni">${s.a}</span><span class="nt">${esc(s.t)}</span>${s.d > 0 ? `<b>${fmtD(s.d)}</b>` : ""}</li>`).join("")}</ol>`;
            }

        }
    }
    el.innerHTML = `<div class="np">${head}${b}</div>`;
}

const SAMPLE = {
    t: 28, hum: 83, rain: 40, wind: 1.8, h: [["12:00 PM", 29], ["03:00 PM", 27], ["06:00 PM", 26]], dy: [["Sat", 25], ["Sun", 26], ["Mon", 27]], live: false
};

function weather() {
    const w = W || SAMPLE, dt = new Date().toLocaleDateString("en-US", { month: "long", day: "2-digit", year: "numeric" });
    return `<div style="padding:4px"><div style="display:flex;justify-content:space-between"><div><div style="font-size:26px">City of Pasig</div><div class="m">${dt}</div></div><div class="w"><div class="big">${Math.round(w.t)}°</div><div class="m">${w.rain >= 50 ? "Rain" : "Maulap"}</div></div></div>
<div class="tiles"><div class="tile">💨<br>${w.wind} km/h</div><div class="tile">☁️<br>${w.rain}%</div><div class="tile">💧<br>${w.hum}%</div></div>
<h3 style="text-align:center">Today</h3><div class="tiles">${w.h.map(h => `<div class="tile">${h[0]}<br>🌦️<br><b>${Math.round(h[1])}°C</b></div>`).join("")}</div>
<div class="card"><div class="cb"><b>Next Days</b>${w.dy.map(d => `<div class="row" style="justify-content:space-between"><span>${d[0]}</span><span>⛅</span><span>${Math.round(d[1])}°C</span></div>`).join("")}</div></div>
<div class="m">${w.live ? "Live data mula sa Open-Meteo." : "Sample data (offline)."}</div></div>`;
}

async function loadW() {
    try {
        const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=14.5764&longitude=121.0847&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max&timezone=Asia%2FManila&forecast_days=4");
        const j = await r.json(), n = new Date().getHours(), H = j.hourly.temperature_2m;
        const at = i => [((i % 12) || 12) + ":00 " + (i < 12 || i >= 24 ? "AM" : "PM"), H[Math.min(i, H.length - 1)]];
        const s = Math.min(n + 1, 21);
        W = {
            t: j.current.temperature_2m, hum: j.current.relative_humidity_2m, wind: j.current.wind_speed_10m, rain: j.hourly.precipitation_probability[n] || 0, h: [at(s), at(s + 3), at(s + 6)], dy: j.daily.time.slice(1, 4).map((d, i) => [new Date(d).toLocaleDateString("en-US", { weekday: "short" }), j.daily.temperature_2m_max[i + 1]]), live: true
        };
        if (tab == "weather") {
            render();
        }
    }
    catch (e) { }
}

function user() {
    const u = curUser() || { n: "Guest", e: "" };
    const t = `<div class="tabs">${["Profile", "Settings"].map(x => `<button class="${sub == x ? "on" : ""}" onclick="sub='${x}';render()">${x == "Profile" ? "👤" : "⚙️"}<br>${x}</button>`).join("")}</div>`;
    if (sub == "Settings") {
        return t + `<button class="b" style="width:100%;padding:14px;margin-bottom:10px" onclick="tab='chat';render()">Help and Support</button><button style="width:100%;padding:14px;margin-bottom:10px" onclick="logout()">Logout</button><button class="r" style="width:100%;padding:14px" onclick="if(confirm('I-reset ang buong demo data?')){localStorage.removeItem(K);location.reload()}">Reset demo</button>`;
    }
    const n = S.pts >= 500 ? null : S.pts >= 200 ? 500 : 200;
    const row = (k, label) => {
        const input = k == "age"
            ? `<input id="pfv" type="number" min="1" max="120" value="${esc(u.age || "")}">`
            : `<select class="f" id="pfv">${opts(k == "g" ? GENDERS : TTYPES, u[k])}</select>`;
        const editor = pf == k
            ? `<div class="pedit">${input}<div class="row"><button class="b" onclick="saveField('${k}')">Save</button><button onclick="pCancel()">Cancel</button></div></div>`
            : "";
        return `<div class="prow" onclick="pEdit('${k}')"><b>${label}</b><span>${esc(u[k] || "—")} ✎</span></div>${editor}`;
    };
    const link = (k, label) => `<div class="prow" onclick="pEdit('${k}')"><b>${label}</b><span>▸</span></div>`;
    const emailForm = pf == "email"
        ? `<div class="pedit"><input id="pne" type="email" placeholder="Bagong email"><input id="pcp" type="password" placeholder="Kasalukuyang password"><div class="row"><button class="b" onclick="doChEmail()">Save</button><button onclick="pCancel()">Cancel</button></div></div>`
        : "";
    const passForm = pf == "pass"
        ? `<div class="pedit"><input id="pcp" type="password" placeholder="Kasalukuyang password"><input id="pnp" type="password" placeholder="Bagong password (6+ characters)"><input id="pnp2" type="password" placeholder="Ulitin ang bagong password"><div class="row"><button class="b" onclick="doChPass()">Save</button><button onclick="pCancel()">Cancel</button></div></div>`
        : "";
    return t + `<div class="pf"><div class="avwrap"><div class="avbig">${avatarHtml()}</div><label class="cam">📷<input type="file" accept="image/*" onchange="setPhoto(this)" hidden></label></div><h3 style="margin:0">${esc(u.n)}</h3><div class="m">${esc(u.e)}</div></div>
<div class="pcard">${row("age", "Age")}${row("g", "Gender")}${row("tt", "Tourist Type")}</div>
<div class="pcard">${link("email", "Change Email Address")}${emailForm}${link("pass", "Change Password")}${passForm}</div>
<div class="card"><div class="cb"><h3>Points: ${S.pts}</h3><span class="bg">${badge(S.pts)}</span><div class="bar"><i style="width:${Math.min(100, S.pts / 5)}%"></i></div><div class="m">${n ? (n - S.pts) + " points pa para sa susunod na badge" : "Max badge na!"}</div>
<div style="margin-top:8px"><span class="bg ${S.pts >= 200 ? "" : "lock"}">🥈 Adventurer (200)</span><span class="bg ${S.pts >= 500 ? "" : "lock"}">🏆 Pasig Master (500)</span></div></div></div>
<div class="card"><div class="cb"><h3>🧭 Itinerary ko</h3>${S.it.length ? S.it.map((id, i) => {
        const p = S.spots.find(x => x.id == id);
        return p ? `<div class="row" style="justify-content:space-between"><span>${i + 1}. ${p.e} ${esc(p.n)}</span><button onclick="S.it.splice(${i},1);save();render()">✕</button></div>` : "";
    }).join("") : "<div class='m'>Wala pa. Pindutin ang ➕ Itinerary sa Home.</div>"}</div></div>`;
}

function pEdit(k) {
    pf = pf == k ? null : k;
    render();
}

function pCancel() {
    pf = null;
    render();
}

function saveField(k) {
    const u = curUser(), v = $("#pfv").value.trim();
    if (k == "age") {
        const a = Number(v);
        if (!Number.isInteger(a) || a < 1 || a > 120) {
            return alert("Maglagay ng tamang edad (1 hanggang 120)");
        }
        u.age = a;
    } else {
        u[k] = v;
    }
    pf = null;
    save();
    render();
}

function doChEmail() {
    const u = curUser(), e = $("#pne").value.trim().toLowerCase();
    if (u.p != hp($("#pcp").value)) {
        return alert("Mali ang kasalukuyang password");
    }
    if (!okEmail(e)) {
        return alert("Ilagay ang tamang email");
    }
    if (S.users.some(x => x.e == e && x != u)) {
        return alert("Gamit na ang email na ito");
    }
    u.e = e;
    S.cur = e;
    pf = null;
    save();
    render();
    alert("Napalitan na ang email mo.");
}

function doChPass() {
    const u = curUser(), p = $("#pnp").value;
    if (u.p != hp($("#pcp").value)) {
        return alert("Mali ang kasalukuyang password");
    }
    if (p.length < 6) {
        return alert("Dapat 6 characters pataas ang bagong password");
    }
    if (p != $("#pnp2").value) {
        return alert("Hindi magkapareho ang bagong password");
    }
    u.p = hp(p);
    pf = null;
    save();
    render();
    alert("Napalitan na ang password mo.");
}

function setPhoto(inp) {
    const f = inp.files && inp.files[0];
    if (!f) {
        return;
    }
    const rd = new FileReader();
    rd.onload = () => {
        const im = new Image();
        im.onload = () => {
            const c = document.createElement("canvas"), s = Math.min(im.width, im.height);
            c.width = c.height = 240;
            c.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 240, 240);
            const u = curUser();
            if (u) {
                u.photo = c.toDataURL("image/jpeg", 0.8);
                save();
                render();
            }
        };
        im.onerror = () => alert("Hindi mabasa ang larawang iyon. Subukan ang ibang file.");
        im.src = rd.result;
    };
    rd.readAsDataURL(f);
}

function chat() {
    return `<div class="card"><div class="cb" style="min-height:260px">${S.chat.length ? S.chat.map(m => `<div class="msg ${m.r}">${esc(m.t)}</div>`).join("") : "<div class='m'>Tanungin mo ako (Filipino o English): lugar/place, kainan/food, pamilya/family, fee, commute, points, event.</div>"}</div></div>
<div class="row"><input id="q" placeholder="Mag-type dito..." onkeydown="if(event.key=='Enter')ask()" style="flex:1;margin:0"><button class="b" onclick="ask()">Send</button></div>`;
}

function ask() {
    const q = $("#q").value.trim();
    if (!q) {
        return;
    }
    const l = q.toLowerCase(), by = c => S.spots.filter(p => p.c == c).map(p => p.n).join(", ") || "wala pang nakalista";
    const has = re => re.test(l);
    let a = "Pasensya, hindi ko pa alam yan. Subukan: lugar (place), kainan (food), pamilya (family), fee, commute, points, event.";
    if (has(/^(hi|hello|hey|kumusta|good (morning|afternoon|evening)|magandang)/)) {
        a = "Hello! Ako ang GoPasig assistant. Tanungin mo ako tungkol sa lugar, kainan, pamilya, fee, commute, points o event.";
    } else if (has(/salamat|thank/)) {
        a = "Walang anuman! Magtanong lang kung may kailangan ka pa.";
    } else if (has(/kain|kumain|gutom|food|eat|dining|restaurant|resto|lunch|dinner|breakfast|hungry|meal/)) {
        a = "Kainan: " + by("Kainan");
    } else if (has(/pamilya|bata|anak|family|kid|child/)) {
        a = "Pang-pamilya: " + by("Pamilya");
    } else if (has(/fee|presyo|bayad|libre|free|price|cost|ticket|entrance|admission|magkano|how much/)) {
        a = S.spots.map(p => p.n + ": " + p.fee).join(" | ");
    } else if (has(/commute|sakay|pamasahe|fare|ride|jeep|bus|transport|route|direction|paano pumunta|how to get/)) {
        a = "Tingnan ang Commute tab, piliin ang barangay at destinasyon.";
    } else if (has(/point|badge|reward|puntos/)) {
        a = `May ${S.pts} points ka. Badge: ${badge(S.pts)}.`;
    } else if (has(/event|festival|announce|balita|news/)) {
        a = S.ev.join(" | ") || "Wala pang event.";
    } else if (has(/lugar|pasyal|puntahan|spot|p(la|al)ce|visit|tourist|attraction|destination|tour|where|saan/)) {
        a = "Mga lugar: " + S.spots.map(p => p.n).join(", ");
    }
    S.chat.push({ r: "u", t: q }, { r: "bt", t: a });
    save();
    render();
}

const stars = n => "★".repeat(n) + "☆".repeat(5 - n);

function admin() {
    return `<div class="row" style="justify-content:space-between;margin:0 0 8px"><h3 style="margin:0">Admin Dashboard</h3><button onclick="adminLogout()">Logout</button></div>
<div class="tiles"><div class="tile"><b>${S.users.length}</b><br>Users</div><div class="tile"><b>${S.spots.length}</b><br>Locations</div><div class="tile"><b>${S.ev.length}</b><br>Events</div><div class="tile"><b>${S.rev.length}</b><br>Reviews</div></div>
<div class="card"><div class="cb"><b>1. Users Management</b><table>${S.users.map((u, i) => `<tr><td>${esc(u.n)}<br><span class="m">${esc(u.e)}</span></td><td>${u.pts || 0} pts</td><td><button onclick="S.users[${i}].off=!S.users[${i}].off;save();render()">${u.off ? "Enable" : "Disable"}</button> <button class="r" onclick="delUser(${i})">✕</button></td></tr>`).join("") || "<tr><td class='m'>Wala pang user.</td></tr>"}</table></div></div>
<div class="card"><div class="cb"><b>2. Map Management (Pin Location)</b><div class="m">I-tap ang mapa para ilagay ang pin ng bagong lugar. Siguraduhing nasa loob ng Pasig City ang destination.</div><div id="am" style="height:240px;border-radius:8px;margin:8px 0"></div>
<input id="an" placeholder="Pangalan ng lugar"><textarea id="ad" placeholder="Description"></textarea><select class="f" id="ac" style="width:100%;padding:9px"><option>Pasyalan</option><option>Kainan</option><option>Pamilya</option></select><input id="af" placeholder="Fee (hal. ₱50 o Libre)"><input id="al" placeholder="Lat,Lng (kusang pupunuin kapag tinap ang mapa)"><input id="ai" placeholder="Link ng picture (optional)">
<button class="b" onclick="addSpot()">Pin Location</button><table>${S.spots.map(p => `<tr><td>${esc(p.n)}</td><td>${esc(p.c)}</td><td><button class="r" onclick="delSpot(${p.id})">Delete</button></td></tr>`).join("")}</table></div></div>
<div class="card"><div class="cb"><b>3. Event Announcements</b><input id="ae" placeholder="Bagong event..."><button class="b" onclick="addEv()">Post</button>${S.ev.map((e, i) => `<div class="row" style="justify-content:space-between"><span>${esc(e)}</span><button onclick="S.ev.splice(${i},1);save();render()">✕</button></div>`).join("")}</div></div>
<div class="card"><div class="cb"><b>4. Reviews &amp; Feedback</b>${S.rev.map((r, i) => `<div class="row" style="justify-content:space-between"><span><b>${esc(r.u)}</b> sa ${esc(r.s)}<br><span style="color:#f59e0b">${stars(r.r)}</span> ${esc(r.t)}</span><button onclick="S.rev.splice(${i},1);save();render()">✕</button></div>`).join("") || "<div class='m'>Wala pa.</div>"}</div></div>`;
}

function initPinMap() {
    map = L.map("am").setView([14.5764, 121.0847], 13);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18, attribution: "Tiles © Esri" }).addTo(map);
    S.spots.forEach(p => L.circleMarker(p.ll, { radius: 7, color: "#fff", weight: 2, fillColor: "#d92d2d", fillOpacity: 1 }).addTo(map).bindTooltip(p.n));
    let t;
    map.on("click", e => {
        if (t) {
            t.remove();
        }
        t = L.marker(e.latlng).addTo(map);
        $("#al").value = e.latlng.lat.toFixed(5) + "," + e.latlng.lng.toFixed(5);
    });
}

function addSpot() {
    const n = $("#an").value.trim();
    if (!n) {
        return alert("Lagyan ng pangalan");
    }
    let ll = $("#al").value.split(",").map(Number);
    if (ll.length != 2 || ll.some(isNaN)) {
        return alert("I-tap muna ang mapa para ilagay ang pin");
    }
    S.spots.push({
        id: Date.now(), n, c: $("#ac").value, e: "📍", bg: "#9fb4d6", fee: $("#af").value || "Libre", h: "8AM-5PM", d: $("#ad").value || "Bagong lugar.", ll, img: $("#ai").value.trim() || undefined, via: "jeepney o tricycle papunta sa lugar"
    });
    save();
    render();
}

function delSpot(id) {
    S.spots = S.spots.filter(p => p.id != id);
    S.it = S.it.filter(i => i != id);
    save();
    render();
}

function delUser(i) {
    if (confirm("Burahin ang user na ito?")) {
        S.users.splice(i, 1);
        save();
        render();
    }
}

function addEv() {
    const t = $("#ae").value.trim();
    if (t) {
        S.ev.push(t);
        save();
        render();
    }
}

const ADMIN_CODE = "PASIG_ADMIN";
if (typeof S.adm != "string") {
    S.adm = null;
}
S.admins = S.admins || [];
if (S.adm) {
    tab = "admin";
}

function adminAuth() {
    const back = `<p><a href="#" onclick="am='login';render();return false">← Bumalik sa user login</a></p>`;
    if (am == "adminreg") {
        return `<div class="auth"><div class="logo">🛠️</div><h2>Admin Registration</h2>
${field("👤", '<input id="xn" placeholder="Full Name">')}${field("✉️", '<input id="xe" type="email" placeholder="Admin E-mail">')}${pwField("xp", "Password")}${pwField("xp2", "Confirm Password")}${field("🔑", '<input id="xc" type="password" placeholder="Admin Code">')}
<button class="go" onclick="doAdminReg()">Register Admin</button>
<p>May admin account na? <a href="#" onclick="am='adminlogin';render();return false">Admin Login</a></p>${back}</div>`;
    }
    return `<div class="auth"><div class="logo">🛠️</div><h2>Admin Login</h2>
${field("✉️", '<input id="xe" type="email" placeholder="Admin E-mail">')}${pwField("xp", "Password")}
<button class="go" onclick="doAdminLogin()">Sign in as Admin</button>
<p>Wala pang admin account? <a href="#" onclick="am='adminreg';render();return false">Register Admin</a></p>${back}</div>`;
}

function doAdminReg() {
    const n = $("#xn").value.trim(), e = $("#xe").value.trim().toLowerCase(), p = $("#xp").value;
    if (!n || !okEmail(e)) {
        return alert("Ilagay ang tamang pangalan at email");
    }
    if (p.length < 6) {
        return alert("Dapat 6 characters pataas ang password");
    }
    if (p != $("#xp2").value) {
        return alert("Hindi magkapareho ang password");
    }
    if ($("#xc").value != ADMIN_CODE) {
        return alert("Mali ang Admin Code");
    }
    if (S.admins.some(x => x.e == e)) {
        return alert("Gamit na ang email na ito");
    }
    S.admins.push({ n, e, p: hp(p) });
    S.adm = e;
    tab = "admin";
    save();
    render();
}

function doAdminLogin() {
    const e = $("#xe").value.trim().toLowerCase(), a = S.admins.find(x => x.e == e && x.p == hp($("#xp").value));
    if (!a) {
        return alert("Mali ang email o password ng admin");
    }
    S.adm = a.e;
    tab = "admin";
    save();
    render();
}

function adminLogout() {
    S.adm = null;
    tab = "home";
    am = "login";
    save();
    render();
}

let am = "login";
const loadU = u => {
    S.cur = u.e;
    S.pts = u.pts || 0;
    S.done = u.done || [];
    S.it = u.it || [];
    tab = "home";
    sub = "Profile";
    save();
    render();
};

function logout() {
    pf = null;
    am = "login";
    save();
    S.cur = null;
    S.pts = 0;
    S.done = [];
    S.it = [];
    tab = "home";
    save();
    render();
}

function doLogin() {
    const e = $("#re").value.trim().toLowerCase(), u = S.users.find(x => x.e == e && x.p == hp($("#rp").value));
    if (!u) {
        return alert("Mali ang email o password");
    }
    if (u.off) {
        return alert("Naka-disable ang account na ito. Kausapin ang admin.");
    }
    loadU(u);
}

function doReg() {
    const fn = $("#rfn").value.trim(), ln = $("#rln").value.trim(), e = $("#re").value.trim().toLowerCase(), p = $("#rp").value, age = Number($("#rage").value);
    if (!fn || !ln) {
        return alert("Ilagay ang First Name at Last Name");
    }
    if (!okEmail(e)) {
        return alert("Ilagay ang tamang email");
    }
    if (p.length < 6) {
        return alert("Dapat 6 characters pataas ang password");
    }
    if (p != $("#rp2").value) {
        return alert("Hindi magkapareho ang password");
    }
    if (!Number.isInteger(age) || age < 1 || age > 120) {
        return alert("Maglagay ng tamang edad (1 hanggang 120)");
    }
    if (S.users.some(x => x.e == e)) {
        return alert("Gamit na ang email na ito");
    }
    const u = {
        n: fn + " " + ln, fn, ln, e, p: hp(p),
        age, g: $("#rg").value, tt: $("#rtt").value, photo: "",
        pts: 0, done: [], it: [], off: false
    };
    S.users.push(u);
    loadU(u);
}

function doForgot() {
    const e = $("#fe").value.trim().toLowerCase(), p = $("#fp").value, u = S.users.find(x => x.e == e);
    if (!u) {
        return alert("Walang account na may ganitong email");
    }
    if (p.length < 6) {
        return alert("Dapat 6 characters pataas ang bagong password");
    }
    if (p != $("#fp2").value) {
        return alert("Hindi magkapareho ang password");
    }
    u.p = hp(p);
    save();
    am = "login";
    render();
    alert("Napalitan na ang password. Maaari ka nang mag-login.");
}

function auth() {
    if (am == "adminlogin" || am == "adminreg") {
        return adminAuth();
    }
    if (am == "reg") {
        return `<div class="auth"><h2>Sign Up Form</h2>
<div class="two">${field("👤", '<input id="rfn" placeholder="First Name">')}${field("👤", '<input id="rln" placeholder="Last Name">')}</div>
${field("✉️", '<input id="re" type="email" placeholder="E-mail">')}${pwField("rp", "Password")}${pwField("rp2", "Confirm Password")}
${field("🕒", '<input id="rage" type="number" min="1" max="120" placeholder="Age">')}
<div class="lbl">Gender</div>${field("🚻", `<select id="rg">${opts(GENDERS, "")}</select>`)}
<div class="lbl">Tourist Type</div>${field("🧳", `<select id="rtt">${opts(TTYPES, "")}</select>`)}
<button class="go" onclick="doReg()">Create an Account</button>
<p>May account na? <a href="#" onclick="am='login';render();return false">Sign in</a></p></div>`;
    }
    if (am == "forgot") {
        return `<div class="auth"><div class="logo">🔑</div><h2>Reset Password</h2>
${field("✉️", '<input id="fe" type="email" placeholder="E-mail ng account">')}${pwField("fp", "Bagong password")}${pwField("fp2", "Ulitin ang bagong password")}
<button class="go" onclick="doForgot()">I-reset ang Password</button>
<p class="note">Demo lang ito: walang email verification sa prototype.</p>
<p><a href="#" onclick="am='login';render();return false">← Bumalik sa Sign in</a></p></div>`;
    }
    return `<div class="auth"><div class="logo">🗺️</div><h2>Welcome to GoPasig App!</h2>
${field("👤", '<input id="re" type="email" placeholder="Email">')}${pwField("rp", "Password")}
<div class="fg"><a href="#" onclick="am='forgot';render();return false">Forgot Password?</a></div>
<button class="go" onclick="doLogin()">Sign in</button>
<p>Not a member? <a href="#" onclick="am='reg';render();return false">Register Now</a></p>

<p><a href="#" onclick="am='adminlogin';render();return false">Admin Login</a></p>
</div>`;
}

const SCREENS = { home, commute, explore, weather, user, chat };
SCREENS.admin = admin;

function render() {
    if (NAV && NAV.w != null) {
        navigator.geolocation.clearWatch(NAV.w);
    }
    NAV = null;
    NL = null;
    ME = null;
    OM = null;
    MK = {};
    if (map) {
        map.remove();
        map = null;
    }
    const gate = tab == "admin" ? !S.adm : !S.cur;
    const inAdmin = tab == "admin" && !gate;
    const bare = gate || inAdmin;
    const userHdr = !gate && !inAdmin;
    const logo = '<span style="font-size:24px">🗺️</span><h1>GoPasig!</h1>';
    let h = logo;
    if (inAdmin) {
        h = '<span style="font-size:24px">🛠️</span><h1>GoPasig Admin</h1>';
    }
    if (tab == "chat" && userHdr) {
        h = `<button class="av" onclick="tab='user';render()">←</button><h1>Chat Support</h1>`;
    }
    if (S.cur && userHdr) {
        h += `<span class="pts">⭐ ${S.pts}</span><button class="av" onclick="go('user')">${avatarHtml()}</button>`;
    }
    $("#hd").innerHTML = h;
    $("#hd").style.display = gate ? "none" : "";
    document.querySelector("nav").style.display = bare ? "none" : "block";
    $("#nav").innerHTML = TABS.map(t => `<button class="${tab == t[0] ? "on" : ""}" onclick="go('${t[0]}')"><span>${t[1]}</span>${t[2]}</button>`).join("");
    $("#v").style.padding = gate ? "0" : (tab == "explore" ? "0" : "12px");
    $("#v").innerHTML = gate ? auth() : SCREENS[tab]();
    if (!gate && tab == "explore" && window.L) {
        initMap();
    }
    if (inAdmin && window.L) {
        initPinMap();
    }
    if (!gate && tab == "weather" && !W) {
        loadW();
    }
}
render();

