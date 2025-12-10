# 🦄 KÜLKAT - Különleges Lények Katasztere

**Angular Frontend alkalmazás** a Különleges Lények Kataszteréhez (KÜLKAT)

Ez egy hivatalos nyilvántartó rendszer, amely különleges, ritka, néha mágikus lényeket, tárgyakat és jelenségeket tart számon.

## 📋 Tartalom

- [Technológiák](#technológiák)
- [Funkciók](#funkciók)
- [Telepítés](#telepítés)
- [Használat](#használat)
- [Projekt Struktúra](#projekt-struktúra)
- [API Integráció](#api-integráció)
- [Komponensek](#komponensek)

## 🛠 Technológiák

- **Angular 20.3** - Frontend framework
- **TypeScript** - Programozási nyelv
- **SCSS** - Stíluslapok
- **RxJS** - Reaktív programozás
- **Reactive Forms** - Űrlapkezelés
- **HTTP Client** - API kommunikáció
- **Router** - Navigáció
- **Guards** - Védett útvonalak

## ✨ Funkciók

### Authentikáció
- ✅ Bejelentkezés Bearer Token-nel
- ✅ Token automatikus mentése localStorage-ba
- ✅ Token automatikus küldése minden API kéréshez (interceptor)
- ✅ Auth Guard - védett oldalak
- ✅ Kijelentkezés

### Lények kezelése (CRUD)
- ✅ Lények listázása
- ✅ Lény részleteinek megtekintése
- ✅ Új lény létrehozása
- ✅ Lény szerkesztése
- ✅ Lény törlése
- ✅ Kategóriák megjelenítése
- ✅ Képességek hozzáadása/eltávolítása

### Galéria
- ✅ Képek megtekintése lényenként
- ✅ Új képek feltöltése
- ✅ Reszponzív képgaléria

### Kapcsolatfelvétel
- ✅ Kapcsolati űrlap reactive validációval
- ✅ Hibaüzenetek kezelése
- ✅ Sikeres küldés visszajelzés

### Design & UX
- ✅ Reszponzív design (mobil, tablet, desktop)
- ✅ Modern, színes UI gradient háttérrel
- ✅ Smooth animációk és átmenetek
- ✅ Felhasználóbarát hibaüzenetek
- ✅ Betöltés állapotok (spinnerek)

## 📦 Telepítés

### Előfeltételek
- Node.js (v18 vagy újabb)
- npm vagy yarn
- Angular CLI (`npm install -g @angular/cli`)

### Lépések

1. **Projekt klónozása**
   ```bash
   git clone <repository-url>
   cd turbofutyi
   ```

2. **Függőségek telepítése**
   ```bash
   npm install
   ```

3. **Backend API URL beállítása**
   
   Nyisd meg a következő fájlokat és állítsd be a Laravel backend címét:
   - `src/app/services/auth.service.ts`
   - `src/app/services/creature.service.ts`
   - `src/app/services/contact.service.ts`
   
   Változtasd meg az `apiUrl` változót:
   ```typescript
   private apiUrl = 'http://localhost:8000/api';
   ```

4. **Fejlesztői szerver indítása**
   ```bash
   npm start
   # vagy
   ng serve
   ```

5. **Böngészőben megnyitás**
   
   Nyisd meg: `http://localhost:4200`

## 🚀 Használat

### Bejelentkezés

1. Navigálj a login oldalra: `http://localhost:4200/login`
2. Add meg az email címed és jelszavad
3. A token automatikusan mentésre kerül és minden kéréshez hozzáadódik

**Teszt bejelentkezés** (ha a backend biztosít ilyet):
- Email: `admin@kulkat.hu`
- Jelszó: `password`

### Lények kezelése

- **Lista megtekintése:** `http://localhost:4200/creatures`
- **Új lény:** Kattints az "+ Új lény hozzáadása" gombra
- **Részletek:** Kattints egy lényre a kártyán
- **Szerkesztés:** Kattints a "Szerkesztés" gombra
- **Galéria:** Kattints a "Galéria" gombra
- **Törlés:** Kattints a "Törlés" gombra (megerősítés szükséges)

### Kapcsolatfelvétel

Navigálj: `http://localhost:4200/contact`

## 📁 Projekt Struktúra

```
src/app/
├── components/              # Angular komponensek
│   ├── login/              # Bejelentkezés
│   ├── creatures-list/     # Lények listája
│   ├── creature-create/    # Új lény létrehozása
│   ├── creature-detail/    # Lény részletei
│   ├── creature-edit/      # Lény szerkesztése
│   ├── creature-gallery/   # Galéria
│   └── contact/            # Kapcsolat
├── services/               # Angular szolgáltatások
│   ├── auth.service.ts     # Authentikáció
│   ├── creature.service.ts # Lények kezelése
│   └── contact.service.ts  # Kapcsolatfelvétel
├── models/                 # TypeScript interfészek
│   ├── user.model.ts       # User model
│   └── creature.model.ts   # Creature, Category, Ability, stb.
├── guards/                 # Route guards
│   └── auth.guard.ts       # Auth guard
├── interceptors/           # HTTP interceptors
│   └── auth.interceptor.ts # Token interceptor
├── app.routes.ts          # Routing konfiguráció
├── app.config.ts          # App konfiguráció
├── app.ts                 # Root komponens
└── app.html               # Root template
```

## 🔌 API Integráció

### Authentikáció Endpointok

```typescript
POST /api/login
Body: { email: string, password: string }
Response: { token: string, user: User }

POST /api/logout
Headers: Authorization: Bearer {token}
```

### Lények Endpointok

```typescript
GET /api/creatures
GET /api/creatures/:id
POST /api/creatures
PUT /api/creatures/:id
DELETE /api/creatures/:id
```

### Képességek

```typescript
GET /api/abilities
POST /api/creatures/:id/abilities
DELETE /api/creatures/:id/abilities/:abilityId
```

### Galéria

```typescript
GET /api/creatures/:id/gallery
POST /api/creatures/:id/gallery
```

### Kapcsolat

```typescript
POST /api/contact
Body: { name: string, email: string, message: string }
```

## 🧩 Komponensek

### LoginComponent
- Bejelentkezési űrlap
- Form validáció
- Token kezelés

### CreaturesListComponent
- Lények megjelenítése kártyákban
- Szűrés kategóriák szerint (ha implementálva)
- Törlés funkció

### CreatureCreateComponent
- Új lény form
- Kategória választó
- Képességek kiválasztása checkbox-okkal

### CreatureDetailComponent
- Lény összes adatának megjelenítése
- Képességek listázása
- Létrehozás/módosítás dátumok

### CreatureEditComponent
- Lény adatainak módosítása
- Előre kitöltött form
- Képességek kezelése

### CreatureGalleryComponent
- Képek grid megjelenítése
- Kép feltöltés
- Lightbox nézet

### ContactComponent
- Kapcsolati űrlap
- Email validáció
- Sikeres küldés visszajelzés

## 🎨 Stílusok

Az alkalmazás modern, színes gradient designt használ:

**Színek:**
- Elsődleges: `#667eea` → `#764ba2` (lila gradient)
- Siker: `#4caf50`
- Figyelmeztetés: `#ff9800`
- Hiba: `#f44336`
- Info: `#2196f3`

**Reszponzív breakpointok:**
- Mobil: < 768px
- Tablet: 768px - 968px
- Desktop: > 968px

## 🔒 Biztonság

- Bearer Token authentikáció
- HTTP Interceptor automatikus token hozzáadásához
- Auth Guard védett útvonalakhoz
- CSRF védelem (backend oldalon)
- XSS védelem

## 📝 Form Validáció

Minden űrlap Reactive Forms-ot használ validációval:

- **Email:** kötelező, valid email formátum
- **Jelszó:** kötelező, min. 6 karakter
- **Név:** kötelező, min. 2-3 karakter
- **Leírás:** kötelező, min. 10 karakter
- **Kategória:** kötelező választás

## 🐛 Hibakezelés

Az alkalmazás kezeli a következő hibákat:

- API kapcsolati hibák
- Authentikációs hibák (401, 403)
- Validációs hibák
- Szerver hibák (500)
- Hálózati hibák

## 📱 Reszponzív Design

- Mobile-first megközelítés
- Flexbox és CSS Grid layout
- Touch-friendly gombok és linkek
- Reszponzív képek
- Hamburger menü (ha implementálva)

## 🚧 Fejlesztés

### Build Production verzióhoz

```bash
ng build --configuration production
```

A build kimenet a `dist/` mappában lesz.

### Tesztek futtatása

```bash
# Unit tesztek
ng test

# E2E tesztek
ng e2e
```

### Kód minőség ellenőrzése

```bash
# Linting
ng lint

# Format ellenőrzés
npm run format:check
```

## 👥 Csapat

- **Frontend fejlesztő:** Angular szakember
- **Backend fejlesztő:** Laravel szakember

## 📄 Licensz

Ez egy gyakorló projekt, oktatási célokra.

## 🙏 Köszönetnyilvánítás

Ez a projekt a KÜLKAT (Különleges Lények Katasztere) gyakorló projektfeladat része.

---

**Happy Coding! 🦄✨**
