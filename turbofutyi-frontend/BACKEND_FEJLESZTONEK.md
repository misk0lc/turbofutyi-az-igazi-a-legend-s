# 📬 Üzenet a Backend Fejlesztőnek

Szia! 👋

Elkészítettem a **KÜLKAT frontend alkalmazást** Angular-ban. Itt minden, amit tudnod kell:

---

## ✅ Amit elkészítettem (Frontend):

- ✅ **7 komponens:** Login, Lista, Létrehozás, Részletek, Szerkesztés, Galéria, Kapcsolat
- ✅ **3 service:** Auth, Creatures, Contact
- ✅ **Teljes routing** védett útvonalakkal
- ✅ **Bearer Token authentikáció** (localStorage + interceptor)
- ✅ **Reszponzív design** (mobil, tablet, desktop)
- ✅ **Form validáció** mindenhol
- ✅ **Dokumentáció:** 4 markdown fájl

**Összes fájl:** 37 db | **Új kód:** 4000+ sor

---

## 🎯 Amit neked kell csinálnod (Backend):

### 1. Laravel API Végpontok (14 db):

#### Authentikáció (2):
```
POST /api/login        → { token, user }
POST /api/logout       → { message }
```

#### Lények - CRUD (5):
```
GET    /api/creatures
GET    /api/creatures/{id}
POST   /api/creatures
PUT    /api/creatures/{id}
DELETE /api/creatures/{id}
```

#### Kategóriák (1):
```
GET /api/categories
```

#### Képességek (3):
```
GET    /api/abilities
POST   /api/creatures/{id}/abilities
DELETE /api/creatures/{id}/abilities/{abilityId}
```

#### Galéria (2):
```
GET  /api/creatures/{id}/gallery
POST /api/creatures/{id}/gallery  (file upload)
```

#### Kapcsolat (1):
```
POST /api/contact
```

---

### 2. Adatbázis (7 tábla):

1. **users** (id, name, email, password)
2. **lenyek** (id, name, description, category_id, user_id)
3. **kategoriak** (id, name, description)
4. **kepessegek** (id, name, description)
5. **leny_kepesseg** (id, creature_id, ability_id) ← N:N
6. **galeriakepek** (id, creature_id, image_path)
7. **kapcsolati_uzenetek** (id, name, email, message)

---

### 3. FONTOS - CORS Beállítás:

```php
// config/cors.php
'allowed_origins' => ['http://localhost:4200'],
```

Különben nem fog működni! 🚨

---

## 📁 Fájlok, amiket nézz meg:

1. **CSAPATMUNKA.md** ← OLVASS el ELŐSZÖR! (részletes backend feladatok)
2. **FRONTEND_README.md** ← Amit a frontend csinál
3. **src/app/services/** ← Itt látod, mit vár a frontend az API-tól

---

## 🚀 Következő Lépések:

### Te (Frontend):
1. ✅ Kód commitolva
2. ✅ Dokumentáció elkészítve
3. 📤 **Pushöld GitHub-ra** és küldd el a linket!
4. ⏳ Várj a backend elkészültére
5. 🧪 Tesztelés együtt

### Osztálytárs (Backend):
1. 📥 Klónozza a projektet
2. 📖 Olvassa el **CSAPATMUNKA.md**
3. 🗃️ Adatbázis + Migrációk
4. 🔧 Laravel Sanctum/Passport
5. 🌐 API végpontok implementálása
6. 📤 Commit + Push
7. 🧪 Tesztelés együtt

---

## 🧪 Hogyan teszteljük?

### 1. Backend indítás:
```bash
php artisan serve
# http://localhost:8000
```

### 2. Frontend indítás:
```bash
cd turbofutyi
npm install
npm start
# http://localhost:4200
```

### 3. Login tesztelés:
- Email: `admin@kulkat.hu`
- Jelszó: `password`

---

## 📞 Ha elakadsz:

1. Nézd meg a **CSAPATMUNKA.md** fájlt
2. Nézd meg a frontend service fájlokat (példák vannak benne)
3. Használj **Postman**-t az API teszteléséhez
4. Kérdezz bátran! 😊

---

## 🎯 Sikerkritérium:

Amikor:
- ✅ Mindketten lokálisan futtatjátok a saját résztek
- ✅ A frontend tud bejelentkezni
- ✅ Lehet létrehozni/szerkeszteni/törölni lényeket
- ✅ A képek feltöltése működik
- ✅ Nincs CORS error

**→ AKKOR KÉSZ VAGYTOK! 🎉**

---

## 🦄 Az alkalmazás célja:

**KÜLKAT** = Különleges Lények Katasztere

Egy nyilvántartó rendszer, ahol:
- Létrehozunk különleges lényeket
- Kategorizáljuk őket (Mágikus, Mutáns, stb.)
- Képességeket adunk hozzájuk (Teleportálás, Láthatatlanság, stb.)
- Galéria képeket töltünk fel
- Kapcsolati üzeneteket fogadunk

---

**Hajrá! Megcsináljátok! 💪🚀**

**- Frontend Fejlesztő**
