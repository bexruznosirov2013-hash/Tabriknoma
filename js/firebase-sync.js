(function () {
    const COLLECTION_NAME = "tabrik_codes";
    const LOCAL_KEYS = [
        "tabrik_studio_saved_v8",
        "tabrik_studio_codes_v1",
        "tabrikai_saved_codes"
    ];

    function normalizeCode(code) {
        return (code || "").toString().trim().toUpperCase();
    }

    function readLocalStore() {
        for (const key of LOCAL_KEYS) {
            try {
                const raw = localStorage.getItem(key);
                if (!raw) continue;
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === "object") {
                    return { key, data: parsed };
                }
            } catch (_) {}
        }
        return { key: LOCAL_KEYS[0], data: {} };
    }

    function writeLocalRecord(code, payload) {
        const cleanCode = normalizeCode(code);
        if (!cleanCode) return;
        const { key, data } = readLocalStore();
        if (Array.isArray(data)) {
            const idx = data.findIndex(item => normalizeCode(item && (item.code || item.id)) === cleanCode);
            const entry = Object.assign({}, payload, { code: cleanCode, updatedAt: Date.now() });
            if (idx >= 0) data[idx] = entry;
            else data.push(entry);
            localStorage.setItem(key, JSON.stringify(data));
        } else {
            data[cleanCode] = Object.assign({}, payload, { code: cleanCode, updatedAt: Date.now() });
            localStorage.setItem(key, JSON.stringify(data));
        }
    }

    function readLocalRecord(code) {
        const cleanCode = normalizeCode(code);
        if (!cleanCode) return null;
        const { data } = readLocalStore();
        if (Array.isArray(data)) {
            return data.find(item => normalizeCode(item && (item.code || item.id)) === cleanCode) || null;
        }
        return data[cleanCode] || null;
    }

    window.TabrikCloud = {
        async saveCode(code, payload) {
            const cleanCode = normalizeCode(code);
            if (!cleanCode) throw new Error("Kod bo'sh bo'lmasligi kerak.");

            const record = Object.assign({}, payload, {
                code: cleanCode,
                updatedAt: Date.now()
            });

            writeLocalRecord(cleanCode, record);

            if (window.tabrikDB) {
                await window.tabrikDB
                    .collection(COLLECTION_NAME)
                    .doc(cleanCode)
                    .set(record, { merge: true });
            }

            return record;
        },

        async getCode(code) {
            const cleanCode = normalizeCode(code);
            if (!cleanCode) return null;

            if (window.tabrikDB) {
                try {
                    const snap = await window.tabrikDB
                        .collection(COLLECTION_NAME)
                        .doc(cleanCode)
                        .get();
                    if (snap.exists) {
                        const cloudData = snap.data();
                        writeLocalRecord(cleanCode, cloudData);
                        return cloudData;
                    }
                } catch (err) {
                    console.warn("Firestore o'qishda xato, lokal xotira tekshirilmoqda:", err);
                }
            }

            return readLocalRecord(cleanCode);
        },

        async listCodes() {
            const merged = new Map();
            const { data } = readLocalStore();

            if (Array.isArray(data)) {
                data.forEach(item => {
                    const c = normalizeCode(item && (item.code || item.id));
                    if (c) merged.set(c, Object.assign({}, item, { code: c }));
                });
            } else if (data && typeof data === "object") {
                Object.entries(data).forEach(([k, v]) => {
                    const c = normalizeCode(k || (v && v.code));
                    if (c && v && typeof v === "object") {
                        merged.set(c, Object.assign({}, v, { code: c }));
                    }
                });
            }

            if (window.tabrikDB) {
                try {
                    const querySnap = await window.tabrikDB.collection(COLLECTION_NAME).get();
                    querySnap.forEach(doc => {
                        const c = normalizeCode(doc.id);
                        const docData = doc.data() || {};
                        merged.set(c, Object.assign({}, docData, { code: c }));
                        writeLocalRecord(c, docData);
                    });
                } catch (err) {
                    console.warn("Firestore ro'yxatini olishda xato:", err);
                }
            }

            return Array.from(merged.values()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        }
    };
})();
