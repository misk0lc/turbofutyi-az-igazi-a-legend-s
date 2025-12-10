# 🚀 Telepítési Útmutató - Lépésről Lépésre

## 🎯 Előfeltételek

Ellenőrizd, hogy telepítve van-e:

- **PHP 8.2+** (`php -v`)
- **Composer** (`composer -V`)
- **MySQL** (XAMPP vagy külön telepítés)
- **Git** (opcionális)

---

## 📦 1. Projekt klónozása / letöltése

Ha Git-tel dolgozol:
```bash
cd c:\xampp\htdocs
git clone [repo-url] morzsafonok
cd morzsafonok\turbofutyi-backend
```

Ha ZIP-ből:
- Csomagold ki a `turbofutyi-backend` mappát
- Helyezd a `c:\xampp\htdocs\morzsafonok\` könyvtárba

---

## 🔧 2. Automatikus telepítés (Windows)

### Egyszerű mód - Install script

1. Nyisd meg a `turbofutyi-backend` mappát
2. Kattints duplán az `install.bat` fájlra
3. Kövesd a lépéseket

**A script elvégzi:**
- ✅ Composer install
- ✅ .env fájl másolás
- ✅ App key generálás
- ✅ Migrációk futtatása
- ✅ Seeder futtatása
- ✅ Storage link létrehozása

---

## 🛠️ 3. Manuális telepítés (részletes)

### 3.1. Composer függőségek

```bash
cd c:\xampp\htdocs\morzsafonok\turbofutyi-backend
composer install
```

Várj, amíg letöltődnek a Laravel csomagok.

---

### 3.2. Environment fájl

Másold a `.env.example` fájlt:

```bash
copy .env.example .env
```

Nyisd meg a `.env` fájlt és állítsd be:

```env
APP_NAME="Lenyek Backend"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=lenyek_db
DB_USERNAME=root
DB_PASSWORD=
```

---

### 3.3. Alkalmazás kulcs generálása

```bash
php artisan key:generate
```

Ez automatikusan beállítja az `APP_KEY`-t a `.env` fájlban.

---

### 3.4. Adatbázis létrehozása

#### XAMPP MySQL indítása:

1. Nyisd meg a XAMPP Control Panel-t
2. Indítsd el az **Apache** és **MySQL** modulokat

#### phpMyAdmin-ban:

1. Nyisd meg: `http://localhost/phpmyadmin`
2. Kattints az **Új** gombra (bal oldalt)
3. Add meg az adatbázis nevét: `lenyek_db`
4. Karakter kódolás: `utf8mb4_unicode_ci`
5. Kattints a **Létrehozás** gombra

**VAGY SQL paranccsal:**

```sql
CREATE DATABASE lenyek_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

### 3.5. Migrációk futtatása

```bash
php artisan migrate
```

Ez létrehozza az összes táblát:
- users
- kategoriak
- kepessegek
- lenyek
- leny_kepesseg
- galeriakepek
- kapcsolati_uzenetek
- esemenyek

**Sikeres output:**
```
Migration table created successfully.
Migrating: ...
Migrated: ... (XX.XXms)
```

---

### 3.6. Teszt adatok betöltése

```bash
php artisan db:seed
```

Ez létrehoz:
- **1 admin felhasználót** (admin@lenyek.hu / password123)
- **4 kategóriát** (Mágikus, Mutáns, Digitális lény, Időutazó)
- **6 képességet** (Teleportálás, Hangulatváltás, stb.)
- **3 lényt** képességekkel

---

### 3.7. Storage link létrehozása

Ez szükséges a képek nyilvános eléréséhez:

```bash
php artisan storage:link
```

**Sikeres output:**
```
The [public/storage] link has been connected to [storage/app/public].
```

---

## 🚦 4. Szerver indítása

```bash
php artisan serve
```

**Output:**
```
INFO  Server running on [http://127.0.0.1:8000].

Press Ctrl+C to stop the server
```

Az API elérhető:
- **Base URL:** `http://localhost:8000/api`
- **Teszt endpoint:** `http://localhost:8000/api/creatures`

---

## 🧪 5. Teszt / Ellenőrzés

### Postman-ban vagy böngészőben:

#### 1. Lények lekérése (publikus)
```
GET http://localhost:8000/api/creatures
```

**Várható válasz:**
```json
{
  "data": [
    {
      "id": 1,
      "nev": "Teleportáló Teve",
      ...
    }
  ]
}
```

#### 2. Bejelentkezés
```
POST http://localhost:8000/api/login
Content-Type: application/json

{
  "email": "admin@lenyek.hu",
  "password": "password123"
}
```

**Várható válasz:**
```json
{
  "message": "Sikeres bejelentkezés",
  "user": {...},
  "token": "1|abc123..."
}
```

Másold ki a `token`-t!

#### 3. Védett végpont tesztelése
```
POST http://localhost:8000/api/creatures
Authorization: Bearer {token}
Content-Type: application/json

{
  "nev": "Teszt Lény",
  "leiras": "Próba",
  "kategoria_id": 1,
  "ritka_szint": "közönséges"
}
```

---

## 📂 6. Projekt áttekintés

### Kulcsfontosságú fájlok:

```
turbofutyi-backend/
├── .env                           # Környezeti változók
├── routes/api.php                 # API végpontok
├── app/
│   ├── Http/Controllers/
│   │   ├── AuthController.php     # Login/Logout
│   │   ├── LenyController.php     # Lények CRUD
│   │   └── KapcsolatiUzenetController.php
│   └── Models/
│       ├── Leny.php
│       ├── Kategoria.php
│       └── ... (többi model)
├── database/
│   ├── migrations/                # Tábla definíciók
│   └── seeders/DatabaseSeeder.php # Teszt adatok
└── storage/app/public/lenyek/    # Feltöltött képek
```

---

## 🐛 Gyakori hibák

### 1. **"could not find driver"**

**Probléma:** PDO MySQL driver nincs engedélyezve.

**Megoldás:**
1. Nyisd meg a `php.ini` fájlt (XAMPP: `C:\xampp\php\php.ini`)
2. Keresd meg: `;extension=pdo_mysql`
3. Távolítsd el a `;` karaktert: `extension=pdo_mysql`
4. Mentsd és indítsd újra a szervert

---

### 2. **"Access denied for user"**

**Probléma:** Hibás adatbázis jelszó.

**Megoldás:**
- Ellenőrizd a `.env` fájlban:
  ```env
  DB_USERNAME=root
  DB_PASSWORD=
  ```
- XAMPP-nál alapértelmezetten nincs jelszó (üres string)

---

### 3. **"Base table or view not found"**

**Probléma:** Nem futottak le a migrációk.

**Megoldás:**
```bash
php artisan migrate:fresh --seed
```

---

### 4. **"Target class [Controller] does not exist"**

**Probléma:** Laravel 11 route namespace probléma.

**Megoldás:** Már javítva a projektben, de ellenőrizd:
- `routes/api.php` teljes névtereket használ
- `bootstrap/app.php` konfiguráció rendben van

---

## 📞 További segítség

- **API Dokumentáció:** `API_DOCUMENTATION.md`
- **Laravel Docs:** https://laravel.com/docs/11.x
- **Sanctum Auth:** https://laravel.com/docs/11.x/sanctum

---

## ✅ Checklist

- [ ] PHP 8.2+ telepítve
- [ ] Composer telepítve
- [ ] XAMPP MySQL fut
- [ ] `composer install` lefutott
- [ ] `.env` fájl beállítva
- [ ] `lenyek_db` adatbázis létrehozva
- [ ] `php artisan migrate` lefutott
- [ ] `php artisan db:seed` lefutott
- [ ] `php artisan storage:link` lefutott
- [ ] Szerver fut (`php artisan serve`)
- [ ] Teszt kérés sikeres (`GET /api/creatures`)

---

**Sikeres telepítést! 🎉**
