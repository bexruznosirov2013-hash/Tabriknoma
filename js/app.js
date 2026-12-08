let soundEnabled = true;
let audioCtx = null;
const STORAGE_KEY = "tabrik_studio_saved_v8";

function getAudioContext() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone(freq, duration, delay = 0, type = "triangle", vol = 0.08) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
}

function sfxClick() { playTone(523.25, 0.12, 0, "sine", 0.07); }
function sfxSlideChange() {
    playTone(587.33, 0.14, 0, "triangle", 0.08);
    playTone(880, 0.18, 0.07, "triangle", 0.07);
}
function sfxCelebrate() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.22, i * 0.08, "triangle", 0.08));
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById("sound-toggle-btn");
    btn.textContent = soundEnabled ? "🔊 Ovoz: ON" : "🔇 Ovoz: OFF";
    btn.classList.toggle("muted", !soundEnabled);
    if (soundEnabled) sfxSlideChange();
}

// Kengaytirilgan rasm to'plamlari (har bir bayram uchun ko'p rasmlar)
const slidePhotoSets = {
    "Tug'ilgan kun": [
        "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
    ],
    "8-Mart": [
        "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=80"
    ],
    "Navro'z": [
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
    ],
    "Yangi yil": [
        "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1482517967837-2b3b4912f715?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1544273677-c433136021d4?auto=format&fit=crop&w=1000&q=80"
    ],
    "Ustozlar kuni": [
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1000&q=80"
    ]
};

const gradients = [
    { name: "Yoqut & Olov", bg: "linear-gradient(135deg, #be123c, #e11d48, #f97316)", accent: "#e11d48", hex: "E11D48" },
    { name: "Safir & Zumrad", bg: "linear-gradient(135deg, #1d4ed8, #0284c7, #0d9488)", accent: "#2563eb", hex: "2563EB" },
    { name: "Binafsha & Zarhal", bg: "linear-gradient(135deg, #6d28d9, #9333ea, #db2777)", accent: "#9333ea", hex: "9333EA" },
    { name: "Zarang & Oltin", bg: "linear-gradient(135deg, #b45309, #d97706, #eab308)", accent: "#d97706", hex: "D97706" },
    { name: "Bahoriy Yashil", bg: "linear-gradient(135deg, #15803d, #059669, #0891b2)", accent: "#059669", hex: "059669" },
    { name: "Pushti Marvarid", bg: "linear-gradient(135deg, #9d174d, #db2777, #f43f5e)", accent: "#db2777", hex: "DB2777" }
];

const occasions = ["Tug'ilgan kun", "8-Mart", "Navro'z", "Yangi yil", "Ustozlar kuni"];
const styles = ["3D Yorqin", "Bayramona", "Yulduzli", "Samimiy", "Zamonaviy", "Quvonchli", "Nafis", "Shodiyona", "Orzuli", "Unutilmas", "Ziyofat"];

let catalog = [];
let idNum = 1;
occasions.forEach((occ, oIdx) => {
    const photos = slidePhotoSets[occ];
    gradients.forEach((g, gIdx) => {
        styles.forEach((st, sIdx) => {
            catalog.push({
                id: idNum++,
                occasion: occ,
                label: `${g.name} • ${st}`,
                bg: g.bg,
                accent: g.accent,
                hex: g.hex,
                cardPhoto: photos[(gIdx + sIdx + oIdx) % photos.length]
            });
        });
    });
});

let currentFilter = "Tug'ilgan kun";
let shownCount = 24;
let selectedDesign = catalog[0];
let activeSlideIdx = 0;
let slidesState = [];

function getSavedDB() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
        return {};
    }
}

function setSavedDB(db) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = "";
    const list = currentFilter === "all" ? catalog : catalog.filter(item => item.occasion === currentFilter);
    const slice = list.slice(0, shownCount);

    slice.forEach(item => {
        const card = document.createElement("div");
        card.className = "design-card";
        card.innerHTML = `
            <div class="card-photo-header" style="background-image:url('${item.cardPhoto}')">
                <div class="card-photo-badges">
                    <span class="card-badge">#${item.id}</span>
                    <span class="card-badge">${item.occasion}</span>
                </div>
            </div>
            <div class="card-content">
                <div>
                    <h3>${item.occasion}</h3>
                    <p>${item.label}</p>
                </div>
                <button class="card-action">Dizaynni tanlash</button>
            </div>
        `;
        card.onclick = () => {
            sfxCelebrate();
            selectDesign(item);
        };
        grid.appendChild(card);
    });

    document.getElementById("load-more-btn").style.display = shownCount >= list.length ? "none" : "inline-block";
}

function filterGallery(occ, btn) {
    sfxClick();
    currentFilter = occ;
    shownCount = 24;
    document.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery();
}

function loadMoreDesigns() {
    sfxClick();
    shownCount += 24;
    renderGallery();
}

function selectDesign(design) {
    selectedDesign = design;
    document.getElementById("occasion").value = design.occasion;
    document.getElementById("selected-theme-badge").textContent = `#${design.id} • ${design.label}`;
    generateAITextForAll(false);
    switchView("editor");
    confetti({ particleCount: 75, spread: 80, origin: { y: 0.7 } });
}

function onOccasionChange() {
    sfxClick();
    generateAITextForAll(false);
}

function applyTone(tone) {
    sfxClick();
    const occ = document.getElementById("occasion").value;
    const role = document.getElementById("recipientRole").value.trim() || "Qadrdonim";
    const name = document.getElementById("recipientName").value.trim();
    const who = name ? `${role} ${name}` : role;

    if (tone === "warm") {
        document.getElementById("currentSlideText").value = `${who}, ${occ.toLowerCase()}ingiz bilan chin yurakdan tabriklayman! Hayotingizda har doim samimiyat, sog'lik, mehr, hurmat va xotirjamlik hukm sursin. Har bir kuningiz yorqin quvonchlarga, iliq so'zlarga, mehr-oqibatga va eng baxtli lahzalarga boy bo'lsin!`;
    } else {
        document.getElementById("currentSlideText").value = `${who}, bayramingiz muborak! Sizga mustahkam sog'lik, cheksiz omad, baland parvozlar, shirin orzularning ro'yobi, yangi imkoniyatlar va oilaviy fayz-baraka tilayman! Har bir kuningiz quvonchli yangiliklar, ulkan zafarlar va samimiy do'stlar davrasi bilan to'lsin!`;
    }
    updateCurrentSlideText(document.getElementById("currentSlideText").value);
}

// Ko'plab samimiy tilaklar bilan 5 ta slayd + 1 ta yakuniy "Rahmat" sahifasi ("Kimdan:" faqat oxirida)
function generateAITextForAll(playSound = true) {
    if (playSound) sfxCelebrate();
    const occ = document.getElementById("occasion").value;
    const role = document.getElementById("recipientRole").value.trim() || "Qadrdonim";
    const name = document.getElementById("recipientName").value.trim();
    const sender = document.getElementById("senderName").value.trim() || "Yaqiningiz";
    const who = name ? `${role} ${name}` : role;
    const photos = slidePhotoSets[occ] || slidePhotoSets["Tug'ilgan kun"];

    const s1Pool = [
        `Bugun siz uchun eng yorqin, eng quvonchli va eng unutilmas kun! ${who}, ${occ.toLowerCase()}ingiz bilan chin qalbdan tabriklayman. Bugungi bayram kayfiyati yuragingizga cheksiz nur, quvonch, iliqlik va ko'tarinki ruh bag'ishlasin! Har bir daqiqangiz nurli, fayzli va baxtli o'tsin!`,
        `Qadrli ${who}, bugungi go'zal ayyom — ${occ.toLowerCase()}ingiz muborak bo'lsin! Sizdek samimiy va qadrli insonning quvonchi barchamizga bayram. Bugun sizga faqat yaxshi yangiliklar, shirin tabassum va yorqin lahzalar hamroh bo'lsin!`
    ];

    const s2Pool = [
        `${who}, sizga dunyodagi eng ezgu, eng sof va eng samimiy tilaklarni yo'llayman! Hayotingizda doimo mehr-oqibat, hurmat-e'zoz, xotirjamlik, qalb huzuri va yorqin baxt hukm sursin. Qalbingizdagi barcha yaxshi niyatlar chiroyli tarzda ro'yobga chiqishini tilayman!`,
        `Aziz va qadrli ${who}, ${occ.toLowerCase()}ingiz bilan tabriklab, sizga eng go'zal va samimiy tilaklarimni bildiraman! Har bir kuningiz mehrga, samimiy tabassumlarga, quvonchli voqealarga va iliq xotiralarga to'la bo'lsin!`
    ];

    const s3Pool = [
        `Sizga avvalo mustahkam sog'lik, bitmas-tuganmas kuch-quvvat, yengilmas g'ayrat va tetiklik tilayman! Hech qachon charchamang, dard ko'rmang, oilangiz va yaqinlaringiz davrasida doimo sog'-omon, baxtiyor, tinch va xotirjam bo'lib yuring!`,
        `Sog'lik — eng katta boylik! ${who}, sizga uzoq umr, mustahkam salomatlik, tinchlik-xotirjamlik, yengillik va xonadoningizga fayz-baraka tilayman. Har bir tongni sog'lom, tetik va umid bilan kutib oling!`
    ];

    const s4Pool = [
        `Oldingizda turgan barcha reja, orzu va maqsadlaringiz oson, chiroyli va barakali amalga oshsin! Har bir qadamingizda omad, yangi g'oyalar, ishonch va ulkan zafarlar sizga hamroh bo'lsin. Eng baland marralar va yorqin yutuqlar sizni kutmoqda!`,
        `Yangi imkoniyatlar, porloq g'alabalar va katta muvaffaqiyatlar doimo siz tomonda bo'lsin! ${who}, har bir harakatingizda baraka, ishlaringizda rivoj, o'qish va ijodingizda yuksak natijalar va ulkan zafarlar tilayman!`
    ];

    const s5Pool = [
        `Yuzingizdan hech qachon samimiy tabassum arimasin, ko'zlaringiz doimo quvonch va ishonchdan porlasin! Yoningizda sizni chin dildan qadrlaydigan, qo'llab-quvvatlaydigan vafodor va mehribon insonlar doimo bisyor bo'lsin! Eng go'zal kunlar hali oldinda!`,
        `Hayotingizdagi har bir kun yangi baxtli xotiralarga boy bo'lsin! ${who}, quvonchli lahzalaringiz ko'payaversin, qalbingizdagi umid, muhabbat va ishonch hech qachon so'nmasin. Har bir yilingiz avvalgidan ham go'zalroq bo'lsin!`
    ];

    slidesState = [
        {
            badge: `1-Slayd • ${occ}`,
            title: `${who}!`,
            body: s1Pool[Math.floor(Math.random() * s1Pool.length)],
            sender: "",
            photo: photos[0],
            isThanks: false
        },
        {
            badge: `2-Slayd • Samimiy Tilaklar`,
            title: `Qadrli ${who},`,
            body: s2Pool[Math.floor(Math.random() * s2Pool.length)],
            sender: "",
            photo: photos[1],
            isThanks: false
        },
        {
            badge: `3-Slayd • Sog'lik va Xotirjamlik`,
            title: "Mustahkam Sog'lik Tilayman",
            body: s3Pool[Math.floor(Math.random() * s3Pool.length)],
            sender: "",
            photo: photos[2],
            isThanks: false
        },
        {
            badge: `4-Slayd • Orzu va Zafarlar`,
            title: "Yangi Yutuqlar Sari",
            body: s4Pool[Math.floor(Math.random() * s4Pool.length)],
            sender: "",
            photo: photos[3],
            isThanks: false
        },
        {
            badge: `5-Slayd • Quvonchli Lahzalar`,
            title: "Baxtli Kunlar Davom Etsin",
            body: s5Pool[Math.floor(Math.random() * s5Pool.length)],
            sender: "",
            photo: photos[4],
            isThanks: false
        },
        {
            badge: "Yakuniy Sahifa",
            title: "E'tiboringiz uchun rahmat!",
            body: `Ushbu tabriknomani ko'rganingiz uchun katta rahmat. ${who}, yana bir bor ${occ.toLowerCase()}ingiz muborak bo'lsin! Sizga doimo baxt, sog'lik va quvonch tilayman!`,
            sender: `Kimdan: ${sender}`,
            photo: photos[5],
            isThanks: true
        }
    ];

    renderSlideButtons();
    syncEditorInputs();
    renderCurrentSlide(false);
}

function rebuildAllSlides() {
    const occ = document.getElementById("occasion").value;
    const role = document.getElementById("recipientRole").value.trim() || "Qadrdonim";
    const name = document.getElementById("recipientName").value.trim();
    const sender = document.getElementById("senderName").value.trim() || "Yaqiningiz";
    const who = name ? `${role} ${name}` : role;

    if (!slidesState.length) {
        generateAITextForAll(false);
        return;
    }

    slidesState[0].title = `${who}!`;
    slidesState[1].title = `Qadrli ${who},`;
    slidesState[5].body = `Ushbu tabriknomani ko'rganingiz uchun katta rahmat. ${who}, yana bir bor ${occ.toLowerCase()}ingiz muborak bo'lsin! Sizga doimo baxt, sog'lik va quvonch tilayman!`;
    slidesState[5].sender = `Kimdan: ${sender}`;

    syncEditorInputs();
    renderCurrentSlide(false);
}

function shuffleCurrentSlidePhoto() {
    sfxSlideChange();
    const occ = document.getElementById("occasion").value;
    const pool = slidePhotoSets[occ] || slidePhotoSets["Tug'ilgan kun"];
    const nextPhoto = pool[Math.floor(Math.random() * pool.length)];
    slidesState[activeSlideIdx].photo = nextPhoto;
    document.getElementById("slidePhotoInput").value = nextPhoto;
    renderCurrentSlide(true);
}

function removeCurrentSlidePhoto() {
    sfxClick();
    if (!slidesState[activeSlideIdx]) return;
    slidesState[activeSlideIdx].photo = "";
    document.getElementById("slidePhotoInput").value = "";
    renderCurrentSlide(false);
}

function syncEditorInputs() {
    const cur = slidesState[activeSlideIdx];
    if (!cur) return;
    const labelName = cur.isThanks ? "Rahmat sahifasi" : `${activeSlideIdx + 1}-slayd`;
    document.getElementById("current-slide-text-label").textContent = `${labelName} matni (qo'lda ham yozing):`;
    document.getElementById("current-slide-photo-label").textContent = `${labelName} rasmi (URL, fayl yoki rasmsiz):`;
    document.getElementById("currentSlideText").value = cur.body;
    document.getElementById("slidePhotoInput").value = cur.photo.startsWith("data:") ? "Yuklangan rasm" : cur.photo;
}

function updateCurrentSlideText(val) {
    if (!slidesState[activeSlideIdx]) return;
    slidesState[activeSlideIdx].body = val;
    renderCurrentSlide(false);
}

function updateCurrentSlidePhoto(val) {
    if (!slidesState[activeSlideIdx] || val === "Yuklangan rasm") return;
    slidesState[activeSlideIdx].photo = val.trim();
    renderCurrentSlide(false);
}

function handleSlidePhotoFile(event) {
    const file = event.target.files[0];
    if (!file || !slidesState[activeSlideIdx]) return;
    const reader = new FileReader();
    reader.onload = () => {
        slidesState[activeSlideIdx].photo = reader.result;
        document.getElementById("slidePhotoInput").value = "Yuklangan rasm";
        sfxSlideChange();
        renderCurrentSlide(true);
    };
    reader.readAsDataURL(file);
}

function buildFlyingHTML() {
    const flyers = [
        { icon: "🎈", top: "14%", dur: "6.5s", delay: "0s", size: "2.3rem" },
        { icon: "✨", top: "32%", dur: "5.2s", delay: "1.2s", size: "2rem" },
        { icon: "🎁", top: "58%", dur: "7.2s", delay: "2.1s", size: "2.2rem" },
        { icon: "🌟", top: "76%", dur: "5.8s", delay: "0.7s", size: "2.1rem" },
        { icon: "🎉", top: "45%", dur: "6.2s", delay: "3.0s", size: "2.4rem" }
    ];
    return flyers.map(f =>
        `<span class="fly-item" style="--top-pos:${f.top};--fly-dur:${f.dur};--fly-delay:${f.delay};--fly-size:${f.size};">${f.icon}</span>`
    ).join("");
}

function drawSlide(targetEl, slideObj, animClass, designObj) {
    targetEl.style.background = designObj.bg;
    const senderBlock = slideObj.sender ? `<div class="stage-sender">${slideObj.sender}</div>` : "";
    const photoBlock = slideObj.photo
        ? `<img src="${slideObj.photo}" alt="${slideObj.title}" class="slide-photo-frame" onerror="this.style.display='none'">`
        : `<div class="no-photo-banner">✨ Rasmsiz klassik bayramona slayd ✨</div>`;

    targetEl.innerHTML = `
        ${buildFlyingHTML()}
        <div class="photo-card-layout ${animClass}">
            <span class="stage-badge" style="background:${designObj.accent}">${slideObj.badge}</span>
            ${photoBlock}
            <h1 class="stage-title">${slideObj.title}</h1>
            <p class="stage-body">${slideObj.body}</p>
            ${senderBlock}
        </div>
    `;
}

function renderSlideButtons() {
    const wrap = document.getElementById("slide-dots-container");
    wrap.innerHTML = "";
    slidesState.forEach((s, i) => {
        const b = document.createElement("button");
        b.className = `dot-btn ${i === activeSlideIdx ? "active" : ""}`;
        b.textContent = s.isThanks ? "Rahmat" : `${i + 1}-Slayd`;
        b.onclick = () => {
            activeSlideIdx = i;
            sfxSlideChange();
            renderSlideButtons();
            syncEditorInputs();
            renderCurrentSlide(false);
        };
        wrap.appendChild(b);
    });
}

function renderCurrentSlide(withConfetti = false) {
    if (!slidesState.length) generateAITextForAll(false);
    const anim = document.getElementById("animStyle").value;
    drawSlide(document.getElementById("live-stage"), slidesState[activeSlideIdx], anim, selectedDesign);
    if (withConfetti) {
        confetti({ particleCount: 60, spread: 75, origin: { y: 0.65 } });
    }
}

function suggestRandomCode() {
    sfxClick();
    const namePart = (document.getElementById("recipientName").value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "") || "TABRIK").slice(0, 8);
    const numPart = Math.floor(100 + Math.random() * 900);
    document.getElementById("customCodeInput").value = `${namePart}-${numPart}`;
}

function saveCustomCodeGreeting() {
    if (!slidesState.length) generateAITextForAll(false);
    const rawCode = document.getElementById("customCodeInput").value.trim().toUpperCase();
    if (!rawCode) {
        alert("Iltimos, o'zingiz xohlagan kodni yozing!");
        return;
    }

    const db = getSavedDB();
    db[rawCode] = {
        code: rawCode,
        occasion: document.getElementById("occasion").value,
        role: document.getElementById("recipientRole").value.trim() || "Qadrdonim",
        name: document.getElementById("recipientName").value.trim(),
        sender: document.getElementById("senderName").value.trim() || "Yaqiningiz",
        slides: JSON.parse(JSON.stringify(slidesState)),
        design: selectedDesign,
        anim: document.getElementById("animStyle").value,
        used: false,
        savedAt: new Date().toLocaleString("uz-UZ")
    };
    setSavedDB(db);

    document.getElementById("final-code-text").textContent = rawCode;
    document.getElementById("code-output-box").classList.remove("hidden");
    renderProfileList();
    sfxCelebrate();
    confetti({ particleCount: 95, spread: 85, origin: { y: 0.65 } });
}

function copyFinalCode() {
    const code = document.getElementById("final-code-text").textContent;
    navigator.clipboard.writeText(code);
    sfxClick();
    alert(`Kod nusxalandi: ${code}`);
}

function renderProfileList() {
    const listEl = document.getElementById("profile-list");
    if (!listEl) return;
    const db = getSavedDB();
    const entries = Object.values(db).reverse();

    if (!entries.length) {
        listEl.innerHTML = `<div class="profile-item-card"><p class="profile-meta">Hali tabrik saqlanmagan. Konstruktorda o'zingiz xohlagan kodni yozib saqlang.</p></div>`;
        return;
    }

    listEl.innerHTML = entries.map(item => {
        const who = item.name ? `${item.role} ${item.name}` : item.role;
        const statusText = item.used ? "Ishlatilgan (1 marta ochilgan)" : "Faol kod";
        return `
            <div class="profile-item-card">
                <div>
                    <span class="profile-code-tag">${item.code}</span>
                </div>
                <h3>${who} — ${item.occasion}</h3>
                <p class="profile-meta">Kimdan: ${item.sender} • Holati: ${statusText} • ${item.savedAt}</p>
                <div class="profile-actions">
                    <button class="btn primary-btn" onclick="openSavedFromProfile('${item.code}')">▶ Ko'rish</button>
                    <button class="btn secondary-btn" onclick="copySpecificCode('${item.code}')">📋 Kodni nusxalash</button>
                    <button class="btn secondary-btn" onclick="deleteSavedCode('${item.code}')">🗑 O'chirish</button>
                </div>
            </div>
        `;
    }).join("");
}

function openSavedFromProfile(code) {
    const db = getSavedDB();
    if (!db[code]) return;
    openFullscreen(db[code]);
}

function copySpecificCode(code) {
    navigator.clipboard.writeText(code);
    sfxClick();
    alert(`Kod nusxalandi: ${code}`);
}

function deleteSavedCode(code) {
    sfxClick();
    const db = getSavedDB();
    delete db[code];
    setSavedDB(db);
    renderProfileList();
}

let cinemaPack = null;
let cinemaIdx = 0;
let autoPlayEnabled = true;
let autoPlayTimer = null;

function startAutoPlayTimer() {
    stopAutoPlayTimer();
    if (!autoPlayEnabled) return;
    autoPlayTimer = setInterval(() => {
        if (!cinemaPack || cinemaIdx >= cinemaPack.slides.length - 1) {
            stopAutoPlayTimer();
            return;
        }
        cinemaIdx += 1;
        const isThanks = cinemaPack.slides[cinemaIdx].isThanks;
        if (isThanks) sfxCelebrate();
        else sfxSlideChange();
        updateCinema(true);
    }, 10000);
}

function stopAutoPlayTimer() {
    if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
    }
}

function toggleAutoPlay() {
    autoPlayEnabled = !autoPlayEnabled;
    const btn = document.getElementById("auto-play-btn");
    btn.textContent = autoPlayEnabled ? "⏱ Avto (10s): ON" : "⏸ Avto (10s): OFF";
    btn.classList.toggle("paused", !autoPlayEnabled);
    sfxClick();
    if (autoPlayEnabled) startAutoPlayTimer();
    else stopAutoPlayTimer();
}

function openFullscreen(customPack = null) {
    if (!slidesState.length) generateAITextForAll(false);
    cinemaPack = customPack || {
        slides: slidesState,
        design: selectedDesign,
        anim: document.getElementById("animStyle").value
    };
    cinemaIdx = 0;
    autoPlayEnabled = true;
    const autoBtn = document.getElementById("auto-play-btn");
    autoBtn.textContent = "⏱ Avto (10s): ON";
    autoBtn.classList.remove("paused");

    document.getElementById("cinema-modal").classList.remove("hidden");
    sfxCelebrate();
    updateCinema(true);
    startAutoPlayTimer();
}

function updateCinema(withConfetti = false) {
    const s = cinemaPack.slides[cinemaIdx];
    drawSlide(document.getElementById("cinema-stage"), s, cinemaPack.anim, cinemaPack.design);
    document.getElementById("cinema-indicator").textContent = `${cinemaIdx + 1} / ${cinemaPack.slides.length}`;
    if (withConfetti) {
        confetti({ particleCount: s.isThanks ? 115 : 65, spread: 85 });
    }
}

function cinemaStep(dir) {
    const next = cinemaIdx + dir;
    if (next < 0) {
        cinemaIdx = cinemaPack.slides.length - 1;
    } else if (next >= cinemaPack.slides.length) {
        cinemaIdx = cinemaPack.slides.length - 1;
    } else {
        cinemaIdx = next;
    }
    const isThanks = cinemaPack.slides[cinemaIdx].isThanks;
    if (isThanks) sfxCelebrate();
    else sfxSlideChange();
    updateCinema(true);
    startAutoPlayTimer();
}

function closeFullscreen() {
    stopAutoPlayTimer();
    sfxClick();
    document.getElementById("cinema-modal").classList.add("hidden");
}

function redeemCode() {
    const code = document.getElementById("code-input").value.trim().toUpperCase();
    const status = document.getElementById("redeem-status");
    const db = getSavedDB();

    if (!db[code]) {
        playTone(220, 0.25, 0, "sawtooth", 0.06);
        status.textContent = "❌ Bunday kod topilmadi!";
        return;
    }

    openFullscreen(db[code]);
}

function downloadPPTX() {
    if (!slidesState.length) generateAITextForAll(false);
    sfxCelebrate();
    const pptx = new PptxGenJS();
    pptx.layout = "LAYOUT_16x9";

    slidesState.forEach(s => {
        const slide = pptx.addSlide();
        slide.background = { color: "0F172A" };
        slide.addText(s.badge, { x: 1, y: 0.7, w: "80%", h: 0.5, fontSize: 16, color: "FDE047", align: "center", bold: true });
        slide.addText(s.title, { x: 0.8, y: 1.5, w: "84%", h: 1.1, fontSize: 36, color: "FFFFFF", align: "center", bold: true });
        slide.addText(s.body, { x: 1.0, y: 2.9, w: "80%", h: 2.1, fontSize: 20, color: "F9FAFB", align: "center" });
        if (s.sender) {
            slide.addText(s.sender, { x: 1, y: 5.3, w: "80%", h: 0.5, fontSize: 16, color: "FDE047", align: "center", bold: true });
        }
    });

    const name = document.getElementById("recipientName").value.trim() || "Tabriknoma";
    pptx.writeFile({ fileName: `${name}_Tabrik_Slaydlar.pptx` });
}

async function downloadVideo() {
    if (!slidesState.length) generateAITextForAll(false);
    sfxCelebrate();
    const canvas = document.getElementById("exportCanvas");
    const ctx = canvas.getContext("2d");
    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks = [];

    recorder.ondataavailable = e => chunks.push(e.data);
    recorder.onstop = () => {
        const url = URL.createObjectURL(new Blob(chunks, { type: "video/webm" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "Tabriknoma_Video.webm";
        a.click();
    };

    alert("Video tayyorlanmoqda (60 soniya). Iltimos kuting...");
    recorder.start();

    for (let i = 0; i < slidesState.length; i++) {
        const s = slidesState[i];
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#fde047";
        ctx.textAlign = "center";
        ctx.font = "bold 24px Montserrat";
        ctx.fillText(s.badge, 640, 125);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 50px Montserrat";
        ctx.fillText(s.title, 640, 235);

        ctx.fillStyle = "#f9fafb";
        ctx.font = "28px Montserrat";
        ctx.fillText(s.body.slice(0, 68), 640, 345);
        if (s.body.length > 68) ctx.fillText(s.body.slice(68, 136), 640, 388);
        if (s.body.length > 136) ctx.fillText(s.body.slice(136, 204), 640, 431);

        if (s.sender) {
            ctx.fillStyle = "#fde047";
            ctx.font = "bold 25px Montserrat";
            ctx.fillText(s.sender, 640, 585);
        }

        await new Promise(r => setTimeout(r, 10000));
    }
    recorder.stop();
}

function switchView(view) {
    sfxClick();
    ["gallery", "editor", "profile", "redeem"].forEach(v => {
        document.getElementById(`view-${v}`).classList.toggle("hidden", v !== view);
    });
    document.querySelectorAll(".tab-btn").forEach((b, i) => {
        b.classList.toggle("active",
            (view === "gallery" && i === 0) ||
            (view === "editor" && i === 1) ||
            (view === "profile" && i === 2) ||
            (view === "redeem" && i === 3)
        );
    });
    if (view === "profile") renderProfileList();
}

renderGallery();
generateAITextForAll(false);
renderProfileList();

/* === TABRIKAI STUDIO PRO: PER-SLIDE DESIGN, STUDENT TEMPLATES, BIRTHDAY MELODY, FIREWORKS & VIEWER === */
(function () {
    const SLIDE_THEMES = [
        { id: "royal-indigo", label: "Qirollik Binafsha", bg: "linear-gradient(135deg, #1e1b4b, #4338ca, #7e22ce)", anim: "ts-anim-zoom", animLabel: "Kattalashib kirish" },
        { id: "sunset-rose", label: "Quyoshli Pushti", bg: "linear-gradient(135deg, #831843, #db2777, #f97316)", anim: "ts-anim-rise", animLabel: "Pastdan ko'tarilish" },
        { id: "emerald-gold", label: "Zumrad va Oltin", bg: "linear-gradient(135deg, #064e3b, #0d9488, #d97706)", anim: "ts-anim-flip", animLabel: "Aylanib ochilish" },
        { id: "ocean-neon", label: "Tungi Ummon", bg: "linear-gradient(135deg, #0f172a, #0284c7, #2563eb)", anim: "ts-anim-pulse", animLabel: "Yorqin ko'rinish" }
    ];

    function defaultStudentSlides() {
        return [
            {
                title: "1-Slayd: Kirish va Mavzu",
                text: "Bu yerga mavzu yoki samimiy tabrik sarlavhasini yozing.",
                image: "",
                themeId: "royal-indigo",
                anim: "ts-anim-zoom",
                isFinal: false
            },
            {
                title: "2-Slayd: Asosiy Fikr",
                text: "Eng muhim fikr yoki tilakni qisqa va ravon yozing.",
                image: "",
                themeId: "sunset-rose",
                anim: "ts-anim-rise",
                isFinal: false
            },
            {
                title: "3-Slayd: Muhim Fakt / Misol",
                text: "O'quv misoli, qiziqarli fakt yoki esdalik voqeani kiriting.",
                image: "",
                themeId: "emerald-gold",
                anim: "ts-anim-flip",
                isFinal: false
            },
            {
                title: "4-Slayd: Yakun va Salyut!",
                text: "Barcha ezgu tilaklar va yakuniy xulosa shu yerda porlaydi!",
                image: "",
                themeId: "ocean-neon",
                anim: "ts-anim-pulse",
                isFinal: true
            }
        ];
    }

    let state = {
        code: "TABRIK-2026",
        occasion: "Tug'ilgan kun",
        recipientName: "",
        senderName: "",
        slides: defaultStudentSlides(),
        activeIndex: 0,
        viewerMode: false,
        soundEnabled: true
    };

    // Web Audio API: Happy Birthday to You kuyi
    function playHappyBirthdayMelody() {
        if (!state.soundEnabled) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!window.__tsAudioCtx) window.__tsAudioCtx = new AudioCtx();
            const ctx = window.__tsAudioCtx;
            if (ctx.state === "suspended") ctx.resume();

            // G4, G4, A4, G4, C5, B4 | G4, G4, A4, G4, D5, C5
            const notes = [
                [392.00, 0.28], [392.00, 0.28], [440.00, 0.52], [392.00, 0.52], [523.25, 0.52], [493.88, 0.90],
                [392.00, 0.28], [392.00, 0.28], [440.00, 0.52], [392.00, 0.52], [587.33, 0.52], [523.25, 0.90],
                [392.00, 0.28], [392.00, 0.28], [783.99, 0.52], [659.25, 0.52], [523.25, 0.52], [493.88, 0.52], [440.00, 0.85],
                [698.46, 0.28], [698.46, 0.28], [659.25, 0.52], [523.25, 0.52], [587.33, 0.52], [523.25, 1.05]
            ];

            let t = ctx.currentTime + 0.05;
            notes.forEach(([freq, dur]) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(freq, t);
                gain.gain.setValueAtTime(0.001, t);
                gain.gain.exponentialRampToValueAtTime(0.14, t + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(t);
                osc.stop(t + dur + 0.02);
                t += dur + 0.04;
            });
        } catch (_) {}
    }

    function playFireworkPop() {
        if (!state.soundEnabled) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx || !window.__tsAudioCtx) return;
            const ctx = window.__tsAudioCtx;
            const t = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(180 + Math.random() * 140, t);
            osc.frequency.exponentialRampToValueAtTime(42, t + 0.22);
            gain.gain.setValueAtTime(0.12, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.23);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.24);
        } catch (_) {}
    }

    // Final salyut portlash effekti
    function triggerGrandFireworks() {
        const canvas = document.getElementById("ts-fireworks-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.display = "block";

        const particles = [];
        const colors = ["#fbbf24", "#f472b6", "#38bdf8", "#4ade80", "#c084fc", "#fb7185"];

        function spawnBurst(cx, cy) {
            playFireworkPop();
            for (let i = 0; i < 42; i++) {
                const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.2;
                const speed = 2.2 + Math.random() * 5.2;
                particles.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    size: 2.5 + Math.random() * 3.5,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    gravity: 0.08
                });
            }
        }

        let bursts = 0;
        const burstTimer = setInterval(() => {
            spawnBurst(
                canvas.width * (0.18 + Math.random() * 0.64),
                canvas.height * (0.18 + Math.random() * 0.42)
            );
            bursts++;
            if (bursts >= 6) clearInterval(burstTimer);
        }, 420);

        let frames = 0;
        function tick() {
            frames++;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += p.gravity;
                p.alpha -= 0.016;
                if (p.alpha <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            if (frames < 220 || particles.length > 0) {
                requestAnimationFrame(tick);
            } else {
                canvas.style.display = "none";
            }
        }
        requestAnimationFrame(tick);
    }

    function readImageFile(file, cb) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
            const img = new Image();
            img.onload = function () {
                const maxW = 720;
                const scale = img.width > maxW ? (maxW / img.width) : 1;
                const c = document.createElement("canvas");
                c.width = Math.round(img.width * scale);
                c.height = Math.round(img.height * scale);
                const g = c.getContext("2d");
                g.drawImage(img, 0, 0, c.width, c.height);
                cb(c.toDataURL("image/jpeg", 0.72));
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }

    function buildUI() {
        if (document.getElementById("ts-studio-root")) return;
        const host = document.createElement("div");
        host.id = "ts-studio-root";
        host.className = "ts-shell";
        host.innerHTML = 
            <div class="ts-top-bar ts-editor-only">
                <div style="width:100%;display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
                    <input id="ts-code-input" class="ts-field" style="flex:1 1 170px;" placeholder="KOD (masalan: SIN-7E-1)" />
                    <select id="ts-occasion-select" class="ts-field" style="flex:1 1 170px;">
                        <option value="Tug'ilgan kun">🎂 Tug'ilgan kun</option>
                        <option value="O'quv loyihasi">📚 O'quv loyihasi</option>
                        <option value="Bayram tabrigi">🎉 Bayram tabrigi</option>
                        <option value="Minnetdorlik">💐 Minnetdorlik</option>
                    </select>
                </div>
                <div class="ts-pill-row">
                    <button id="ts-save-btn" class="ts-btn">☁️ Kod bilan saqlash</button>
                    <button id="ts-view-link-btn" class="ts-btn gold">▶ Faqat ko'rish (Viewer)</button>
                    <button id="ts-reset-student-btn" class="ts-btn sec">📝 O'quvchi shabloni</button>
                </div>
                <div id="ts-status-banner" style="width:100%;font-weight:700;padding:4px 2px;"></div>
            </div>

            <div class="ts-preview-wrap" id="ts-preview-stage">
                <div class="ts-slide-bg" id="ts-slide-bg"></div>
                <div class="ts-slide-overlay" id="ts-slide-anim-box">
                    <div id="ts-slide-kicker" style="font-size:0.88rem;opacity:.9;letter-spacing:.4px;"></div>
                    <h2 class="ts-slide-title" id="ts-slide-title"></h2>
                    <img id="ts-slide-img" class="ts-slide-img" style="display:none;" alt="Slayd rasmi" />
                    <p class="ts-slide-text" id="ts-slide-text"></p>
                    <div class="ts-nav-row">
                        <button class="ts-btn sec" id="ts-prev-btn">⬅️ Oldingi</button>
                        <button class="ts-btn gold" id="ts-music-btn">🎵 Kuy / Salyut</button>
                        <button class="ts-btn" id="ts-fullscreen-btn">⛶ To'liq ekran</button>
                        <button class="ts-btn sec" id="ts-next-btn">Keyingi ➡️</button>
                    </div>
                    <div class="ts-dots" id="ts-dots"></div>
                </div>
            </div>

            <div class="ts-editor-only" style="margin-top:16px;">
                <h3 style="margin:0 0 6px;">Slayd kartochkalari (har biriga alohida rasm, dizayn va ochilish)</h3>
                <p style="margin:0 0 12px;opacity:.82;font-size:0.95rem;">O'quvchilar tayyor katakchalarga matn va rasmni darhol kiritishi mumkin — ortiqcha menyular yo'q.</p>
                <div class="ts-grid-cards" id="ts-cards-grid"></div>
            </div>
        ;
        document.body.prepend(host);

        document.getElementById("ts-code-input").value = state.code;
        document.getElementById("ts-code-input").addEventListener("input", e => {
            state.code = String(e.target.value || "").trim().toUpperCase();
        });
        document.getElementById("ts-occasion-select").addEventListener("change", e => {
            state.occasion = e.target.value;
            renderStage();
        });
        document.getElementById("ts-prev-btn").addEventListener("click", () => goSlide(state.activeIndex - 1));
        document.getElementById("ts-next-btn").addEventListener("click", () => goSlide(state.activeIndex + 1));
        document.getElementById("ts-music-btn").addEventListener("click", () => {
            if (state.occasion.toLowerCase().includes("tug") || state.activeIndex === state.slides.length - 1) {
                playHappyBirthdayMelody();
                triggerGrandFireworks();
            } else {
                playHappyBirthdayMelody();
            }
        });
        document.getElementById("ts-fullscreen-btn").addEventListener("click", () => {
            const stage = document.getElementById("ts-preview-stage");
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
            } else if (stage && stage.requestFullscreen) {
                stage.requestFullscreen().catch(() => {});
            }
        });
        document.getElementById("ts-reset-student-btn").addEventListener("click", () => {
            state.slides = defaultStudentSlides();
            state.activeIndex = 0;
            renderCards();
            renderStage();
            setStatus("📝 4 ta tayyor o'quvchi slaydi yuklandi — shunchaki to'ldiring!");
        });
        document.getElementById("ts-save-btn").addEventListener("click", saveCurrentCode);
        document.getElementById("ts-view-link-btn").addEventListener("click", () => {
            const c = encodeURIComponent(state.code || "TABRIK-2026");
            const url = new URL(window.location.href);
            url.searchParams.set("code", state.code || "TABRIK-2026");
            url.searchParams.set("view", "1");
            window.open(url.toString(), "_blank");
        });

        renderCards();
        renderStage();
    }

    function setStatus(msg) {
        const el = document.getElementById("ts-status-banner");
        if (el) el.textContent = msg;
    }

    function renderCards() {
        const grid = document.getElementById("ts-cards-grid");
        if (!grid) return;
        grid.innerHTML = "";

        state.slides.forEach((sl, idx) => {
            const theme = SLIDE_THEMES.find(t => t.id === sl.themeId) || SLIDE_THEMES[idx % SLIDE_THEMES.length];
            const card = document.createElement("div");
            card.className = "ts-slide-card";

            const themeOpts = SLIDE_THEMES.map(t =>
                <option value="" ></option>
            ).join("");

            const animOpts = SLIDE_THEMES.map(t =>
                <option value="" ></option>
            ).join("");

            card.innerHTML = 
                <div class="ts-card-head">
                    <span>Slayd #</span>
                    <span class="ts-badge"></span>
                </div>
                <input class="ts-field ts-in-title" placeholder="Slayd sarlavhasi..." value="" />
                <textarea class="ts-field ts-in-text" placeholder="Slayd matnini yozing..."></textarea>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <select class="ts-field ts-in-theme" style="flex:1 1 130px;"></select>
                    <select class="ts-field ts-in-anim" style="flex:1 1 130px;"></select>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                    <label class="ts-btn sec" style="flex:1 1 auto;text-align:center;margin:0;cursor:pointer;">
                        🖼️ Rasm tanlash
                        <input type="file" accept="image/*" class="ts-in-file" style="display:none;" />
                    </label>
                    <label style="display:flex;align-items:center;gap:6px;font-size:0.9rem;font-weight:600;cursor:pointer;">
                        <input type="checkbox" class="ts-in-final"  />
                        Oxirgi salyut slaydi
                    </label>
                </div>
            ;

            card.querySelector(".ts-in-title").addEventListener("input", e => {
                state.slides[idx].title = e.target.value;
                if (state.activeIndex === idx) renderStage();
            });
            card.querySelector(".ts-in-text").addEventListener("input", e => {
                state.slides[idx].text = e.target.value;
                if (state.activeIndex === idx) renderStage();
            });
            card.querySelector(".ts-in-theme").addEventListener("change", e => {
                state.slides[idx].themeId = e.target.value;
                renderCards();
                if (state.activeIndex === idx) renderStage();
            });
            card.querySelector(".ts-in-anim").addEventListener("change", e => {
                state.slides[idx].anim = e.target.value;
                if (state.activeIndex === idx) renderStage();
            });
            card.querySelector(".ts-in-file").addEventListener("change", e => {
                const file = e.target.files && e.target.files[0];
                readImageFile(file, dataUrl => {
                    state.slides[idx].image = dataUrl;
                    if (state.activeIndex === idx) renderStage();
                    setStatus("✅ Slayd #" + (idx + 1) + " uchun rasm yuklandi.");
                });
            });
            card.querySelector(".ts-in-final").addEventListener("change", e => {
                state.slides[idx].isFinal = !!e.target.checked;
            });

            grid.appendChild(card);
        });
    }

    function renderStage() {
        const sl = state.slides[state.activeIndex] || state.slides[0];
        if (!sl) return;
        const theme = SLIDE_THEMES.find(t => t.id === sl.themeId) || SLIDE_THEMES[state.activeIndex % SLIDE_THEMES.length];

        const stage = document.getElementById("ts-preview-stage");
        const bg = document.getElementById("ts-slide-bg");
        const animBox = document.getElementById("ts-slide-anim-box");
        const kicker = document.getElementById("ts-slide-kicker");
        const title = document.getElementById("ts-slide-title");
        const img = document.getElementById("ts-slide-img");
        const text = document.getElementById("ts-slide-text");
        const dots = document.getElementById("ts-dots");

        if (stage) stage.style.background = theme.bg;
        if (bg) {
            if (sl.image) {
                bg.style.backgroundImage = url("");
            } else {
                bg.style.backgroundImage = "none";
            }
        }
        if (kicker) kicker.textContent = ${state.occasion} •  / ;
        if (title) title.textContent = sl.title || "";
        if (text) text.textContent = sl.text || "";
        if (img) {
            if (sl.image) {
                img.src = sl.image;
                img.style.display = "block";
            } else {
                img.removeAttribute("src");
                img.style.display = "none";
            }
        }

        if (animBox) {
            animBox.classList.remove("ts-anim-zoom", "ts-anim-rise", "ts-anim-flip", "ts-anim-pulse");
            void animBox.offsetWidth;
            animBox.classList.add(sl.anim || theme.anim || "ts-anim-zoom");
        }

        if (dots) {
            dots.innerHTML = state.slides.map((_, i) =>
                <button class="ts-dot " onclick="window.__tsGoSlide()" aria-label="Slayd "></button>
            ).join("");
        }

        const isLast = state.activeIndex === state.slides.length - 1;
        if (sl.isFinal || isLast) {
            if (state.occasion.toLowerCase().includes("tug")) {
                playHappyBirthdayMelody();
            }
            triggerGrandFireworks();
        }
    }

    function goSlide(idx) {
        const total = state.slides.length;
        if (!total) return;
        state.activeIndex = ((idx % total) + total) % total;
        renderStage();
    }
    window.__tsGoSlide = goSlide;

    async function saveCurrentCode() {
        const c = String(state.code || "TABRIK-2026").trim().toUpperCase();
        state.code = c;
        const payload = {
            code: c,
            occasion: state.occasion,
            slides: state.slides,
            updatedAt: Date.now()
        };
        setStatus("⏳ " + c + " saqlanmoqda...");
        if (window.TabrikCloud && typeof window.TabrikCloud.saveCode === "function") {
            const res = await window.TabrikCloud.saveCode(c, payload);
            if (res && res.cloud) {
                setStatus("✅ " + c + " bulutga saqlandi! Kod bilan ochilganda faqat ko'rish rejimi ishlaydi.");
            } else {
                setStatus("⚠️ Lokal saqlandi (" + ((res && res.error) || "bulut tekshirilmoqda") + ").");
            }
        } else {
            localStorage.setItem("tabrik_pro_" + c, JSON.stringify(payload));
            setStatus("✅ " + c + " saqlandi.");
        }
    }

    async function loadFromUrlIfCodePresent() {
        const params = new URLSearchParams(window.location.search);
        const codeParam = params.get("code");
        const viewParam = params.get("view");
        if (!codeParam && !viewParam) return;

        state.viewerMode = true;
        document.body.classList.add("ts-viewer-only");
        buildUI();

        const c = String(codeParam || "").trim().toUpperCase();
        if (!c) return;

        let found = null;
        if (window.TabrikCloud && typeof window.TabrikCloud.getCode === "function") {
            found = await window.TabrikCloud.getCode(c);
        }
        if (!found) {
            try {
                const raw = localStorage.getItem("tabrik_pro_" + c);
                if (raw) found = JSON.parse(raw);
            } catch (_) {}
        }
        if (found && Array.isArray(found.slides) && found.slides.length > 0) {
            state.code = c;
            state.occasion = found.occasion || "Tug'ilgan kun";
            state.slides = found.slides;
            state.activeIndex = 0;
            renderStage();
            if (state.occasion.toLowerCase().includes("tug")) {
                playHappyBirthdayMelody();
            }
        }
    }

    window.addEventListener("DOMContentLoaded", function () {
        const params = new URLSearchParams(window.location.search);
        if (params.get("code") || params.get("view")) {
            loadFromUrlIfCodePresent();
        } else {
            buildUI();
        }
    });
})();