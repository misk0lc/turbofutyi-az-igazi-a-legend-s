# 🤝 Csapatmunka Útmutató - KÜLKAT Projekt

## 📋 Projekt Áttekintés

Ez a projekt két fejlesztő közös munkája:
- **Frontend fejlesztő:** Angular alkalmazás (TE) ✅ KÉSZ
- **Backend fejlesztő:** Laravel API (Osztálytárs)

---

## 🎯 Frontend Fejlesztő Feladatai (✅ KÉSZ)

### ✅ Elkészült:
- [x] Angular projekt inicializálása
- [x] Komponensek létrehozása (7 db)
- [x] Services létrehozása (3 db)
- [x] Modellek és interfészek
- [x] Routing beállítása
- [x] Auth guard és interceptor
- [x] Reszponzív design
- [x] Dokumentáció

### 📦 Amit átadtál a csapatnak:
```
✅ 37 fájl commitolva
✅ 4010 új sor kód
✅ 3 dokumentációs fájl (README, Gyors útmutató, Konfiguráció)
```

---

## 🔧 Backend Fejlesztő Feladatai

### Backend API végpontok (amit implementálni kell):

#### 1. **Authentikáció**
```php
POST /api/login
Body: { email: string, password: string }
Response: { token: string, user: { id, name, email } }

POST /api/logout
Headers: Authorization: Bearer {token}
Response: { message: 'Logged out' }
```

#### 2. **Lények (Creatures)**
```php
GET    /api/creatures              // Összes lény listája
GET    /api/creatures/{id}         // Egy lény részletei
POST   /api/creatures              // Új lény létrehozása
PUT    /api/creatures/{id}         // Lény módosítása
DELETE /api/creatures/{id}         // Lény törlése
```

Request példa (POST/PUT):
```json
{
  "name": "Teleportáló Teve",
  "description": "Egy különleges teve...",
  "category_id": 1,
  "abilities": [1, 3, 5]  // Képesség ID-k tömbje
}
```

#### 3. **Kategóriák**
```php
GET /api/categories  // Összes kategória
```

Response példa:
```json
[
  { "id": 1, "name": "Mágikus", "description": "..." },
  { "id": 2, "name": "Mutáns", "description": "..." }
]
```

#### 4. **Képességek**
```php
GET    /api/abilities  // Összes képesség

POST   /api/creatures/{id}/abilities
Body: { ability_id: 1 }

DELETE /api/creatures/{id}/abilities/{abilityId}
```

#### 5. **Galéria**
```php
GET  /api/creatures/{id}/gallery    // Lény képeinek listája
POST /api/creatures/{id}/gallery    // Kép feltöltése
Body: FormData { image: File }
```

Response példa:
```json
[
  {
    "id": 1,
    "creature_id": 5,
    "image_path": "http://localhost:8000/storage/creatures/image.jpg",
    "created_at": "2025-12-10T10:00:00Z"
  }
]
```

#### 6. **Kapcsolat**
```php
POST /api/contact
Body: { name: string, email: string, message: string }
Response: { message: 'Message sent successfully' }
```

---

## 🗃️ Adatbázis Struktúra (Backend számára)

### Minimum 7 tábla:

1. **users** - Felhasználók (adminok)
   - id, name, email, password, created_at, updated_at

2. **lenyek** (creatures) - Különleges lények
   - id, name, description, category_id, user_id, created_at, updated_at

3. **kategoriak** (categories) - Lénykategóriák
   - id, name, description

4. **kepessegek** (abilities) - Képességek
   - id, name, description

5. **leny_kepesseg** (creature_ability) - N:N kapcsolótábla
   - id, creature_id, ability_id

6. **galeriakepek** (gallery_images) - Képek
   - id, creature_id, image_path, created_at

7. **kapcsolati_uzenetek** (contact_messages) - Kapcsolati űrlap
   - id, name, email, message, created_at

---

## 🔗 Git Workflow (Együttműködés)

### Ágak (Branches):
```
main           → Éles verzió (stabil)
dev            → Fejlesztési ág (integráció)
frontend/*     → Frontend feature ágak
backend/*      → Backend feature ágak
```

### Frontend már commitolt:
```bash
✅ Commit: "feat: KÜLKAT frontend implementáció"
✅ 37 fájl módosítva/létrehozva
```

### Backend fejlesztő lépései:

1. **Klónozd a repót és nézd meg a frontend kódot:**
```bash
git clone <repo-url>
cd turbofutyi
git log --oneline  # Nézd meg a commitokat
```

2. **Hozz létre backend ágat:**
```bash
git checkout -b backend/api-implementation
```

3. **Laravel projekttel dolgozz párhuzamosan**

4. **Commit és push:**
```bash
git add .
git commit -m "feat: Laravel API implementáció"
git push origin backend/api-implementation
```

5. **Pull Request létrehozása** a `dev` ágba

---

## 🔄 Integráció

### CORS beállítás (Laravel backend - FONTOS!)

A Laravel projektben állítsd be a CORS-t:

**config/cors.php:**
```php
return [
    'paths' => ['api/*'],
    'allowed_origins' => ['http://localhost:4200'],
    'allowed_methods' => ['*'],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

**vagy middleware:**
```php
// app/Http/Middleware/Cors.php
public function handle($request, Closure $next)
{
    return $next($request)
        ->header('Access-Control-Allow-Origin', 'http://localhost:4200')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}
```

### .env fájl:
```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:4200
```

---

## 🧪 Tesztelés Együtt

### 1. Backend indítása:
```bash
php artisan serve
# Laravel fut: http://localhost:8000
```

### 2. Frontend indítása:
```bash
cd turbofutyi
npm install
npm start
# Angular fut: http://localhost:4200
```

### 3. API URL beállítása (Frontend)
A frontenden állítsd be a backend címét 3 helyen:
- `src/app/services/auth.service.ts`
- `src/app/services/creature.service.ts`
- `src/app/services/contact.service.ts`

```typescript
private apiUrl = 'http://localhost:8000/api';
```

### 4. Teszt adat létrehozása (Backend)
```bash
php artisan db:seed
```

---

## 📞 Kommunikáció

### Daily Standup kérdések:
1. Mit csináltam tegnap?
2. Mit csinálok ma?
3. Van-e akadály?

### API egyeztetés:
- A frontend **ez alapján** készült
- Ha valamit módosítanál az API-n, egyeztess előtte!
- Használjátok a **Postman** kollekciót teszteléshez

---

## 📋 Checklist Backend számára

### Alapok:
- [ ] Laravel projekt telepítése
- [ ] Adatbázis létrehozása
- [ ] Migrációk elkészítése (7 tábla)
- [ ] Modellek és kapcsolatok
- [ ] Seeder-ek (teszt adatok)

### Authentikáció:
- [ ] Laravel Sanctum/Passport telepítése
- [ ] Login API endpoint
- [ ] Logout API endpoint
- [ ] Token middleware

### API Végpontok:
- [ ] Creatures CRUD
- [ ] Categories list
- [ ] Abilities list + kapcsolás
- [ ] Gallery képfeltöltés
- [ ] Contact üzenet mentése

### Beállítások:
- [ ] CORS konfiguráció
- [ ] Validáció (FormRequest)
- [ ] Error handling
- [ ] API Resources (opcionális)

### Dokumentáció:
- [ ] API dokumentáció (Swagger/Postman)
- [ ] README.md (backend)
- [ ] .env.example fájl

---

## 🎯 Sikerkritériumok

### ✅ Frontend (KÉSZ):
- [x] Komponensek működnek
- [x] Routing működik
- [x] Design reszponzív
- [x] Dokumentáció elkészült

### ⏳ Backend (Folyamatban):
- [ ] API végpontok működnek
- [ ] Authentikáció működik
- [ ] CRUD műveletek működnek
- [ ] Képfeltöltés működik

### 🎉 Integráció:
- [ ] Frontend és backend kommunikál
- [ ] CORS rendben van
- [ ] Tesztelés sikeres
- [ ] Dokumentáció teljes

---

## 📚 Hasznos Linkek

- **Angular dokumentáció:** https://angular.dev
- **Laravel dokumentáció:** https://laravel.com/docs
- **Laravel Sanctum:** https://laravel.com/docs/sanctum
- **API design best practices:** https://restfulapi.net

---

## 🚀 Következő Lépések

### Frontend (TE):
1. ✅ Commitold a változtatásokat (KÉSZ)
2. 📤 Pushöld a remote repo-ba
3. 🔗 Oszd meg a linket az osztálytársaddal
4. ⏳ Várd meg a backend elkészültét
5. 🧪 Teszteljétek együtt

### Backend (Osztálytárs):
1. 📥 Klónozza a repo-t
2. 📖 Olvassa el ezt a dokumentumot
3. 💻 Implementálja az API-t
4. 📤 Commitolja és pusholja
5. 🧪 Teszteljétek együtt

---

**Hajrá csapat! 🦄✨**
