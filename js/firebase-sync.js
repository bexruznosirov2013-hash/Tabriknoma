(function () {
    const COLLECTION_NAME = "tabrik_codes";
    const LOCAL_KEYS = ["tabrik_studio_saved_v8", "tabrik_studio_codes_v1", "tabrikai_saved_codes"];

    function norm(c) { return String(c || "").trim().toUpperCase(); }

    function readStore() {
        for (const k of LOCAL_KEYS) {
            try {
                const raw = localStorage.getItem(k);
                if (!raw) continue;
                const p = JSON.parse(raw);
                if (p && typeof p === "object") return { key: k, data: p };
            } catch (_) {}
        }
        return { key: LOCAL_KEYS[0], data: {} };
    }

    function writeLocal(code, payload) {
        const c = norm(code);
        if (!c) return;
        const { key, data } = readStore();
        const item = Object.assign({}, payload, { code: c, updatedAt: Date.now() });
        if (Array.isArray(data)) {
            const i = data.findIndex(x => norm(x && (x.code || x.id)) === c);
            if (i >= 0) data[i] = item; else data.push(item);
            localStorage.setItem(key, JSON.stringify(data));
        } else {
            data[c] = item;
            localStorage.setItem(key, JSON.stringify(data));
        }
    }

    function readLocal(code) {
        const c = norm(code);
        if (!c) return null;
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                const raw = localStorage.getItem(k);
                if (!raw) continue;
                let p = null;
                try { p = JSON.parse(raw); } catch (_) { continue; }
                if (!p || typeof p !== "object") continue;
                if (Array.isArray(p)) {
                    const hit = p.find(x => x && norm(x.code || x.id) === c);
                    if (hit) return hit;
                } else {
                    if (p[c] && typeof p[c] === "object") return Object.assign({ code: c }, p[c]);
                    for (const [ek, ev] of Object.entries(p)) {
                        if (norm(ek) === c && ev && typeof ev === "object") return Object.assign({ code: c }, ev);
                        if (ev && typeof ev === "object" && norm(ev.code) === c) return Object.assign({ code: c }, ev);
                    }
                }
            }
        } catch (_) {}
        return null;
    }

    async function ensureDb() {
        if (!window.tabrikDB) throw new Error("window.tabrikDB topilmadi");
        if (typeof window.tabrikDB.enableNetwork === "function") {
            await window.tabrikDB.enableNetwork();
        }
        return window.tabrikDB;
    }

    function fitDocSize(obj) {
        const copy = JSON.parse(JSON.stringify(obj));
        if (Array.isArray(copy.slides)) {
            copy.slides = copy.slides.map(s => {
                if (s && typeof s.image === "string" && s.image.length > 220000) {
                    return Object.assign({}, s, { image: "" });
                }
                return s;
            });
        }
        return copy;
    }

    window.TabrikCloud = {
        lastError: "",
        async saveCode(code, payload) {
            const c = norm(code);
            if (!c) throw new Error("Kod bo'sh bo'lmasligi kerak.");
            const record = Object.assign({}, payload, { code: c, updatedAt: Date.now() });
            writeLocal(c, record);
            try {
                const db = await ensureDb();
                await db.collection(COLLECTION_NAME).doc(c).set(fitDocSize(record), { merge: true });
                window.TabrikCloud.lastError = "";
                return { ok: true, cloud: true, record };
            } catch (err) {
                const msg = (err && (err.code || err.message)) ? (err.code ? (err.code + ": " + err.message) : err.message) : String(err);
                window.TabrikCloud.lastError = msg;
                return { ok: true, cloud: false, error: msg, record };
            }
        },
        async getCode(code) {
            const c = norm(code);
            if (!c) return null;
            try {
                const db = await ensureDb();
                const snap = await Promise.race([
                    db.collection(COLLECTION_NAME).doc(c).get(),
                    new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 4500))
                ]);
                if (snap && snap.exists) {
                    const d = snap.data();
                    writeLocal(c, d);
                    window.TabrikCloud.lastError = "";
                    return d;
                }
            } catch (err) {
                const msg = (err && (err.code || err.message)) ? (err.code ? (err.code + ": " + err.message) : err.message) : String(err);
                window.TabrikCloud.lastError = msg;
            }
            return readLocal(c);
        },
        async listCodes() {
            const merged = new Map();
            const { data } = readStore();
            if (Array.isArray(data)) {
                data.forEach(x => { const c = norm(x && (x.code || x.id)); if (c) merged.set(c, Object.assign({}, x, { code: c })); });
            } else if (data && typeof data === "object") {
                Object.entries(data).forEach(([k, v]) => {
                    const c = norm(k || (v && v.code));
                    if (c && v && typeof v === "object") merged.set(c, Object.assign({}, v, { code: c }));
                });
            }
            try {
                const db = await ensureDb();
                const qs = await Promise.race([
                    db.collection(COLLECTION_NAME).get(),
                    new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 4500))
                ]);
                qs.forEach(doc => {
                    const c = norm(doc.id);
                    const d = doc.data() || {};
                    merged.set(c, Object.assign({}, d, { code: c }));
                    writeLocal(c, d);
                });
            } catch (_) {}
            return Array.from(merged.values()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        }
    };
})();