# 🚀 Gyors Kezdési Útmutató - KÜLKAT Frontend

## ⚡ Első lépések (5 perc alatt!)

### 1. Projekt indítása

```bash
cd turbofutyi
npm install
npm start
```

Nyisd meg a böngészőt: `http://localhost:4200`

### 2. Backend API URL beállítása

**FONTOS!** Mielőtt használnád, állítsd be a Laravel backend címét!

Nyisd meg ezeket a fájlokat és módosítsd az `apiUrl` változót:

📁 `src/app/services/auth.service.ts`
```typescript
private apiUrl = 'http://localhost:8000/api';  // ← Itt állítsd be!
```

📁 `src/app/services/creature.service.ts`
```typescript
private apiUrl = 'http://localhost:8000/api';  // ← Itt állítsd be!
```

📁 `src/app/services/contact.service.ts`
```typescript
private apiUrl = 'http://localhost:8000/api';  // ← Itt állítsd be!
```

### 3. Bejelentkezés

1. Nyisd meg: `http://localhost:4200/login`
2. Használj egy teszt felhasználót (amit a backend biztosít):
   - Email: `admin@kulkat.hu`
   - Jelszó: `password`

---

## 📂 Fájlstruktúra (Egyszerűen)

```
src/app/
├── 📁 components/          ← Oldalak (login, creatures, stb.)
├── 📁 services/            ← API hívások (auth, creatures, contact)
├── 📁 models/              ← TypeScript típusok
├── 📁 guards/              ← Auth védelem
├── 📁 interceptors/        ← Token automatikus küldése
├── app.routes.ts          ← Útvonalak
└── app.config.ts          ← App beállítások
```

---

## 🎯 Mit csináltam? (Komponensek)

### 1. **Login** 🔐
- Bejelentkezési form
- Token mentése
- Automatikus átirányítás

**Fájlok:**
- `src/app/components/login/login.component.ts`
- `src/app/components/login/login.component.html`
- `src/app/components/login/login.component.scss`

---

### 2. **Lények Lista** 📋
- Összes lény megjelenítése kártyákban
- Törlés, szerkesztés, galéria gombok
- Reszponzív grid

**Fájlok:**
- `src/app/components/creatures-list/creatures-list.component.ts`

---

### 3. **Új Lény Létrehozása** ➕
- Form validációval
- Kategória választó
- Képességek hozzáadása checkbox-okkal

**Fájlok:**
- `src/app/components/creature-create/creature-create.component.ts`

---

### 4. **Lény Részletei** 👁️
- Minden adat megjelenítése
- Képességek listája
- Navigációs gombok

**Fájlok:**
- `src/app/components/creature-detail/creature-detail.component.ts`

---

### 5. **Lény Szerkesztése** ✏️
- Előre kitöltött form
- Képességek módosítása
- Mentés és mégse gombok

**Fájlok:**
- `src/app/components/creature-edit/creature-edit.component.ts`

---

### 6. **Galéria** 🖼️
- Képek megjelenítése
- Új kép feltöltése
- Reszponzív grid

**Fájlok:**
- `src/app/components/creature-gallery/creature-gallery.component.ts`

---

### 7. **Kapcsolat** 📧
- Kapcsolati űrlap
- Email validáció
- Sikeres küldés visszajelzés

**Fájlok:**
- `src/app/components/contact/contact.component.ts`

---

## 🔧 Szolgáltatások (Services)

### 1. **AuthService** 🔑
Authentikáció kezelése

```typescript
// Bejelentkezés
this.authService.login(email, password)

// Kijelentkezés
this.authService.logout()

// Token lekérése
this.authService.getToken()

// Be van-e jelentkezve?
this.authService.isLoggedIn()
```

---

### 2. **CreatureService** 🦄
Lények kezelése

```typescript
// Összes lény
this.creatureService.getCreatures()

// Egy lény
this.creatureService.getCreature(id)

// Új lény
this.creatureService.createCreature(data)

// Módosítás
this.creatureService.updateCreature(id, data)

// Törlés
this.creatureService.deleteCreature(id)

// Képesség hozzáadása
this.creatureService.addAbilityToCreature(creatureId, abilityId)

// Galéria
this.creatureService.getGallery(creatureId)
this.creatureService.uploadImage(creatureId, file)
```

---

### 3. **ContactService** 📬
Kapcsolatfelvétel

```typescript
// Üzenet küldése
this.contactService.sendMessage(data)
```

---

## 🛡️ Biztonság

### Auth Guard
Védi a bejelentkezést igénylő oldalakat.

```typescript
// app.routes.ts
{ path: 'creatures', component: CreaturesListComponent, canActivate: [authGuard] }
```

### Auth Interceptor
Automatikusan hozzáadja a tokent minden kéréshez.

```typescript
// Automatikusan működik, nem kell hozzányúlni!
Authorization: Bearer {token}
```

---

## 🎨 Design

### Színek
- **Elsődleges:** `#667eea` → `#764ba2` (gradient)
- **Siker:** `#4caf50` (zöld)
- **Figyelmeztetés:** `#ff9800` (narancs)
- **Hiba:** `#f44336` (piros)
- **Info:** `#2196f3` (kék)

### Ikonok
Az alkalmazás emoji ikonokat használ:
- 🦄 - Logó
- ✨ - Képességek
- 📷 - Galéria
- 📧 - Kapcsolat
- 🔍 - Keresés

---

## 📱 Reszponzív

Az alkalmazás 3 méretben működik:

1. **Mobil** (< 768px)
   - Egy oszlopos layout
   - Nagyobb gombok
   - Hamburger menü

2. **Tablet** (768px - 968px)
   - Két oszlopos grid
   - Közepes gombok

3. **Desktop** (> 968px)
   - Három+ oszlopos grid
   - Teljes menü

---

## ❓ Gyakori Hibák

### 1. "Cannot GET /api/..."
**Probléma:** A backend nem fut vagy rossz URL.

**Megoldás:**
- Indítsd el a Laravel backendet
- Ellenőrizd az `apiUrl` beállítást a service fájlokban

---

### 2. "401 Unauthorized"
**Probléma:** Nincs bejelentkezve vagy rossz token.

**Megoldás:**
- Jelentkezz be újra
- Töröld a localStorage-t: `localStorage.clear()`

---

### 3. CORS Error
**Probléma:** A backend nem engedélyezi a kéréseket.

**Megoldás (Laravel backend):**
```php
// config/cors.php
'allowed_origins' => ['http://localhost:4200'],
```

---

## 🐛 Debugolás

### Chrome DevTools Console
Nyisd meg: F12 → Console

A console-ban látod:
- API hívásokat
- Hibákat
- Log üzeneteket

### Network Tab
F12 → Network

Itt látod:
- API kéréseket és válaszokat
- Headers-t
- Response body-t

---

## 📝 Hasznos Parancsok

```bash
# Fejlesztői szerver
npm start

# Production build
npm run build

# Tesztek
npm test

# Linting
npm run lint
```

---

## 🎓 Mit tanulhatsz belőle?

1. **Angular alapok**
   - Komponensek
   - Services
   - Routing
   - Forms

2. **RxJS**
   - Observables
   - Subscriptions
   - Operators

3. **HTTP kommunikáció**
   - API hívások
   - Interceptors
   - Error handling

4. **Authentikáció**
   - Token kezelés
   - Guards
   - LocalStorage

5. **Best practices**
   - Validáció
   - Error handling
   - User feedback
   - Reszponzív design

---

## 🎉 Kész vagy!

Most már tudod használni és továbbfejleszteni az alkalmazást!

Ha elakadsz:
1. Nézd meg a `FRONTEND_README.md` fájlt (részletes dokumentáció)
2. Olvasd el a kódban lévő kommenteket
3. Próbáld ki az Angular DevTools-t

**Sok sikert! 🚀**
