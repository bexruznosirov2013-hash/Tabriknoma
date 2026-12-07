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

/* === UNIFIED CLOUD SAVE & REDEEM BRIDGE === */
(function () {
    function getPayload(codeOverride) {
        const rawCode = (codeOverride !== undefined && codeOverride !== null)
            ? codeOverride
            : (document.getElementById("customCodeInput") ? document.getElementById("customCodeInput").value : "TABRIK-777");
        const c = String(rawCode || "TABRIK-777").trim().toUpperCase();
        return {
            code: c,
            occasion: document.getElementById("occasion") ? document.getElementById("occasion").value : "Tug'ilgan kun",
            recipientRole: document.getElementById("recipientRole") ? document.getElementById("recipientRole").value : "Qadrdonim",
            recipientName: document.getElementById("recipientName") ? document.getElementById("recipientName").value : "",
            senderName: document.getElementById("senderName") ? document.getElementById("senderName").value : "",
            animStyle: document.getElementById("animStyle") ? document.getElementById("animStyle").value : "anim-wow",
            slides: Array.isArray(window.slides) ? window.slides : (Array.isArray(window.currentSlides) ? window.currentSlides : []),
            savedAt: Date.now()
        };
    }

    function applyGreeting(data) {
        if (!data || typeof data !== "object") return false;
        ["occasion", "recipientRole", "recipientName", "senderName", "animStyle"].forEach(id => {
            const el = document.getElementById(id);
            if (el && data[id] !== undefined) el.value = data[id];
        });
        if (Array.isArray(data.slides) && data.slides.length > 0) {
            window.slides = data.slides;
            window.currentSlides = data.slides;
            if (typeof window.currentSlideIndex === "number") window.currentSlideIndex = 0;
        }
        if (typeof window.renderCurrentSlide === "function") window.renderCurrentSlide(true);
        if (typeof window.renderSlideDots === "function") window.renderSlideDots();
        return true;
    }

    async function refreshProfile() {
        const listEl = document.getElementById("profile-list");
        if (!listEl || !window.TabrikCloud || typeof window.TabrikCloud.listCodes !== "function") return;
        const items = await window.TabrikCloud.listCodes();
        if (!Array.isArray(items) || !items.length) return;
        listEl.innerHTML = items.map(item => {
            const c = String(item.code || "").toUpperCase().replace(/"/g, "&quot;");
            const title = [item.occasion, item.recipientRole, item.recipientName].filter(Boolean).join(" • ") || "Tabriknoma";
            const sub = item.senderName ? "Kimdan: " + item.senderName : "Saqlangan kod";
            return '<div class="profile-item-card"><div><span class="profile-code-tag">' + c + '</span><h3 style="margin-top:10px;font-size:1.1rem;">' + title + '</h3><p class="profile-meta">' + sub + '</p></div><div class="profile-actions"><button class="btn primary-btn" onclick="openSavedGreetingByCode(\'' + c + '\')">▶ Ochish</button><button class="btn secondary-btn" onclick="copyCodeValue(\'' + c + '\')">📋 Nusxa</button></div></div>';
        }).join("");
    }

    window.copyCodeValue = function (code) {
        if (code && navigator.clipboard) navigator.clipboard.writeText(String(code).toUpperCase()).catch(function () {});
    };

    window.openSavedGreetingByCode = async function (rawCode) {
        const c = String(rawCode || "").trim().toUpperCase();
        const statusEl = document.getElementById("redeem-status");
        if (!c) {
            if (statusEl) statusEl.textContent = "⚠️ Kodni kiriting.";
            return false;
        }
        if (statusEl) statusEl.textContent = "⏳ Qidirilmoqda...";
        let rec = null;
        if (window.TabrikCloud && typeof window.TabrikCloud.getCode === "function") {
            rec = await window.TabrikCloud.getCode(c);
        }
        if (!rec) {
            const errTxt = (window.TabrikCloud && window.TabrikCloud.lastError) ? (" (" + window.TabrikCloud.lastError + ")") : "";
            if (statusEl) statusEl.textContent = "❌ " + c + " kodi topilmadi." + errTxt;
            return false;
        }
        if (statusEl) statusEl.textContent = "";
        applyGreeting(rec);
        if (typeof window.switchView === "function") window.switchView("editor");
        return true;
    };

    const prevSave = window.saveCustomCodeGreeting;
    window.saveCustomCodeGreeting = async function () {
        const inputEl = document.getElementById("customCodeInput");
        const c = String((inputEl ? inputEl.value : "") || "TABRIK-777").trim().toUpperCase();
        if (inputEl) inputEl.value = c;
        if (typeof prevSave === "function") { try { await prevSave(); } catch (_) {} }
        const payload = getPayload(c);
        let res = { cloud: false, error: "" };
        if (window.TabrikCloud && typeof window.TabrikCloud.saveCode === "function") {
            res = await window.TabrikCloud.saveCode(c, payload);
        }
        const box = document.getElementById("code-output-box");
        const txt = document.getElementById("final-code-text");
        if (txt) txt.textContent = c;
        if (box) {
            box.classList.remove("hidden");
            let badge = document.getElementById("cloud-sync-badge");
            if (!badge) {
                badge = document.createElement("p");
                badge.id = "cloud-sync-badge";
                badge.style.marginTop = "8px";
                badge.style.fontSize = "0.9rem";
                box.appendChild(badge);
            }
            if (res && res.cloud) {
                badge.textContent = "☁️ Firebase bulut bazasiga saqlandi (boshqa qurilmada ham ochiladi).";
            } else {
                badge.textContent = "⚠️ Faqat shu qurilmaga saqlandi. Firebase xatosi: " + ((res && res.error) || "Firestore yoqilmagan yoki Rules yopiq");
            }
        }
        await refreshProfile();
    };

    const prevRedeem = window.redeemCode;
    window.redeemCode = async function () {
        const inputEl = document.getElementById("code-input");
        const c = String((inputEl ? inputEl.value : "") || "").trim().toUpperCase();
        const statusEl = document.getElementById("redeem-status");
        if (!c) {
            if (statusEl) statusEl.textContent = "⚠️ Kodni kiriting.";
            return;
        }
        const ok = await window.openSavedGreetingByCode(c);
        if (!ok && typeof prevRedeem === "function") { try { prevRedeem(); } catch (_) {} }
    };

    const prevSwitch = window.switchView;
    if (typeof prevSwitch === "function") {
        window.switchView = function (viewName) {
            prevSwitch(viewName);
            if (viewName === "profile") refreshProfile();
        };
    }

    window.addEventListener("DOMContentLoaded", function () { setTimeout(refreshProfile, 350); });
})();