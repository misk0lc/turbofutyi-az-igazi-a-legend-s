# 🦄 Különleges Lények Nyilvántartó Rendszer - Backend

## 📝 Leírás

Ez egy Laravel alapú REST API backend különleges, ritka, néha mágikus lények nyilvántartására. A rendszer kategóriákba sorolja a lényeket, különleges képességekkel látja el őket, galéria képeket tölt fel, és fogad kapcsolatfelvételi üzeneteket.

## 🎯 Funkciók

- ✅ Admin authentikáció (Laravel Sanctum)
- ✅ Lények CRUD műveletek
- ✅ Kategóriák és képességek kezelése
- ✅ N:N kapcsolat lények és képességek között
- ✅ Képfeltöltés galériához
- ✅ Kapcsolati űrlap kezelése
- ✅ 13 API végpont
- ✅ Teljes API dokumentáció

## 🛠️ Technológiák

- Laravel 11
- MySQL
- Laravel Sanctum (API token authentikáció)
- File storage (képek tárolása)

## 📦 Telepítés

### 1. Composer függőségek telepítése

```bash
composer install
```

### 2. .env fájl konfigurálása

Másold át a `.env.example` fájlt `.env` néven:

```bash
copy .env.example .env
```

Állítsd be az adatbázis kapcsolatot:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=lenyek_db
DB_USERNAME=root
DB_PASSWORD=
```

### 3. Alkalmazás kulcs generálása

```bash
php artisan key:generate
```

### 4. Adatbázis létrehozása

Hozd létre a `lenyek_db` adatbázist MySQL-ben.

### 5. Migrációk futtatása

```bash
php artisan migrate
```

### 6. Seeder futtatása (teszt adatok)

```bash
php artisan db:seed
```

Ez létrehoz:
- 1 admin felhasználót
- 4 kategóriát
- 6 képességet
- 3 lényt képességekkel

### 7. Storage link létrehozása

```bash
php artisan storage:link
```

### 8. Szerver indítása

```bash
php artisan serve
```

Az API elérhető: `http://localhost:8000/api`

## 🔐 Teszt Bejelentkezés

```
Email: admin@lenyek.hu
Jelszó: password123
```

## 📚 API Dokumentáció

Teljes API dokumentáció: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

### Gyors példák:

**Bejelentkezés:**
```bash
POST http://localhost:8000/api/login
Content-Type: application/json

{
  "email": "admin@lenyek.hu",
  "password": "password123"
}
```

**Lények lekérése:**
```bash
GET http://localhost:8000/api/creatures
```

**Új lény létrehozása:**
```bash
POST http://localhost:8000/api/creatures
Authorization: Bearer {token}
Content-Type: application/json

{
  "nev": "Időutazó Pingvin",
  "leiras": "Különleges pingvin...",
  "kategoria_id": 4,
  "ritka_szint": "legendás"
}
```

## 📂 Projekt Struktúra

```
turbofutyi-backend/
├── app/
│   ├── Http/Controllers/
│   │   ├── AuthController.php       # Login/Logout
│   │   ├── LenyController.php       # Lények CRUD + képességek + galéria
│   │   └── KapcsolatiUzenetController.php  # Kapcsolati űrlap
│   └── Models/
│       ├── Leny.php
│       ├── Kategoria.php
│       ├── Kepesseg.php
│       ├── Galeriakep.php
│       ├── KapcsolatiUzenet.php
│       └── Esemeny.php
├── database/
│   ├── migrations/
│   │   ├── create_kategoriak_table.php
│   │   ├── create_kepessegek_table.php
│   │   ├── create_lenyek_table.php
│   │   ├── create_leny_kepesseg_table.php
│   │   ├── create_galeriakepek_table.php
│   │   ├── create_kapcsolati_uzenetek_table.php
│   │   └── create_esemenyek_table.php
│   └── seeders/
│       └── DatabaseSeeder.php       # Teszt adatok
├── routes/
│   └── api.php                      # API végpontok
├── API_DOCUMENTATION.md             # Teljes API dokumentáció
└── README.md                        # Ez a fájl
```

## 🗄️ Adatbázis Táblák

1. **users** - Adminok
2. **kategoriak** - Lény kategóriák
3. **kepessegek** - Különleges képességek
4. **lenyek** - Főtábla a lényekhez
5. **leny_kepesseg** - N:N kapcsolótábla
6. **galeriakepek** - Képek
7. **kapcsolati_uzenetek** - Kapcsolati űrlap üzenetek
8. **esemenyek** - Lényekkel kapcsolatos események (opcionális)

## 🔌 API Végpontok (13 db)

| Metódus | Végpont | Védelem |
|---------|---------|---------|
| POST | /api/login | ❌ |
| POST | /api/logout | ✅ |
| GET | /api/creatures | ❌ |
| GET | /api/creatures/{id} | ❌ |
| POST | /api/creatures | ✅ |
| PUT | /api/creatures/{id} | ✅ |
| DELETE | /api/creatures/{id} | ✅ |
| POST | /api/creatures/{id}/abilities | ✅ |
| DELETE | /api/creatures/{id}/abilities/{abilityId} | ✅ |
| GET | /api/creatures/{id}/gallery | ❌ |
| POST | /api/creatures/{id}/gallery | ✅ |
| POST | /api/contact | ❌ |
| GET | /api/contact | ✅ |

✅ = Token szükséges  
❌ = Publikus végpont

## 🧪 Tesztelés

Használhatsz:
- **Postman** - API teszteléshez
- **Thunder Client** (VS Code extension)
- **cURL** parancsokkal

## 🌐 Frontend Csatlakozás

A backend készen áll a frontend csatlakoztatására. Axios példa:

```javascript
// Login
const response = await axios.post('http://localhost:8000/api/login', {
  email: 'admin@lenyek.hu',
  password: 'password123'
});

const token = response.data.token;

// Védett kérés
await axios.get('http://localhost:8000/api/contact', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## 📸 Képfeltöltés

A képek a `storage/app/public/lenyek/` mappába kerülnek. Az URL-je:
```
http://localhost:8000/storage/lenyek/filename.jpg
```

## 🤝 Közreműködés

Ez egy kezdőbarát, egyszerű implementáció. A kód tiszta, jól kommentezett és könnyen bővíthető.

---

**Készítve: 2025. december 10.**

Enjoy coding! 🚀✨
