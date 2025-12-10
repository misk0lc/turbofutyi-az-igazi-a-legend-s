# API Dokumentáció - Különleges Lények Nyilvántartó Rendszer

## 🔐 Authentikáció

### POST `/api/login`
Admin bejelentkezés.

**Request Body:**
```json
{
  "email": "admin@lenyek.hu",
  "password": "password123"
}
```

**Válasz (200 OK):**
```json
{
  "message": "Sikeres bejelentkezés",
  "user": {
    "id": 1,
    "name": "Admin",
    "email": "admin@lenyek.hu"
  },
  "token": "1|abc123token..."
}
```

**Hibás bejelentkezés (401):**
```json
{
  "message": "Hibás email vagy jelszó"
}
```

---

### POST `/api/logout`
Admin kijelentkezés.

**Headers:**
```
Authorization: Bearer {token}
```

**Válasz (200 OK):**
```json
{
  "message": "Sikeres kijelentkezés"
}
```

---

## 🦄 Lények (Creatures)

### GET `/api/creatures`
Összes lény lekérése (publikus).

**Válasz (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "nev": "Teleportáló Teve",
      "leiras": "Különleges teve...",
      "kategoria_id": 1,
      "ritka_szint": "legendás",
      "aktiv": true,
      "created_at": "2025-12-10T08:00:00.000000Z",
      "kategoria": {
        "id": 1,
        "nev": "Mágikus",
        "leiras": "Varázslatos képességekkel..."
      },
      "kepessegek": [
        {
          "id": 1,
          "nev": "Teleportálás",
          "leiras": "Képes azonnal..."
        }
      ],
      "galeriakepek": []
    }
  ]
}
```

---

### GET `/api/creatures/{id}`
Egy adott lény lekérése (publikus).

**Válasz (200 OK):**
```json
{
  "data": {
    "id": 1,
    "nev": "Teleportáló Teve",
    "leiras": "Különleges teve...",
    "kategoria": {...},
    "kepessegek": [...],
    "galeriakepek": [...],
    "esemenyek": [...]
  }
}
```

**Nem található (404):**
```json
{
  "message": "Lény nem található"
}
```

---

### POST `/api/creatures`
Új lény létrehozása (védett - szükséges token).

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "nev": "Hangulatváltós Kaktusz",
  "leiras": "Mosolygós kaktusz, amely mindenkit boldoggá tesz.",
  "kategoria_id": 2,
  "ritka_szint": "ritka",
  "aktiv": true
}
```

**Validációs szabályok:**
- `nev`: kötelező, string, max 255 karakter
- `leiras`: opcionális, string
- `kategoria_id`: kötelező, létező kategória ID
- `ritka_szint`: opcionális, string
- `aktiv`: opcionális, boolean

**Válasz (201 Created):**
```json
{
  "message": "Lény sikeresen létrehozva",
  "data": {
    "id": 4,
    "nev": "Hangulatváltós Kaktusz",
    ...
  }
}
```

---

### PUT `/api/creatures/{id}`
Lény módosítása (védett).

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "nev": "Módosított név",
  "aktiv": false
}
```

**Válasz (200 OK):**
```json
{
  "message": "Lény sikeresen frissítve",
  "data": {...}
}
```

---

### DELETE `/api/creatures/{id}`
Lény törlése (védett).

**Headers:**
```
Authorization: Bearer {token}
```

**Válasz (200 OK):**
```json
{
  "message": "Lény sikeresen törölve"
}
```

---

## ⚡ Képességek (Abilities)

### POST `/api/creatures/{id}/abilities`
Képesség hozzáadása lényhez (védett).

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "kepesseg_id": 3
}
```

**Válasz (200 OK):**
```json
{
  "message": "Képesség sikeresen hozzáadva",
  "data": {
    "id": 1,
    "nev": "Teleportáló Teve",
    "kepessegek": [...]
  }
}
```

**Már létezik (400):**
```json
{
  "message": "Ez a képesség már hozzá van adva ehhez a lényhez"
}
```

---

### DELETE `/api/creatures/{id}/abilities/{abilityId}`
Képesség eltávolítása lényről (védett).

**Headers:**
```
Authorization: Bearer {token}
```

**Válasz (200 OK):**
```json
{
  "message": "Képesség sikeresen eltávolítva"
}
```

---

## 🖼️ Galéria

### GET `/api/creatures/{id}/gallery`
Lény összes képének lekérése (publikus).

**Válasz (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "leny_id": 1,
      "fajlnev": "1733821200_teve.jpg",
      "utvonal": "lenyek/1733821200_teve.jpg",
      "cim": "Teleportálás közben",
      "created_at": "2025-12-10T08:00:00.000000Z"
    }
  ]
}
```

---

### POST `/api/creatures/{id}/gallery`
Kép feltöltése lényhez (védett).

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Request Body (FormData):**
```
image: [file] (jpeg, png, jpg, gif, max 2MB)
cim: "Kép címe" (opcionális)
```

**Validációs szabályok:**
- `image`: kötelező, image típus, max 2048 KB
- `cim`: opcionális, string

**Válasz (201 Created):**
```json
{
  "message": "Kép sikeresen feltöltve",
  "data": {
    "id": 5,
    "leny_id": 1,
    "fajlnev": "1733821200_teve.jpg",
    "utvonal": "lenyek/1733821200_teve.jpg",
    "cim": "Kép címe"
  }
}
```

---

## 📧 Kapcsolati Űrlap

### POST `/api/contact`
Kapcsolati üzenet küldése (publikus).

**Request Body:**
```json
{
  "nev": "Kiss János",
  "email": "janos@example.com",
  "targy": "Kérdés a lényekről",
  "uzenet": "Sziasztok! Érdekelne, hogy..."
}
```

**Validációs szabályok:**
- `nev`: kötelező, string, max 255 karakter
- `email`: kötelező, valid email
- `targy`: opcionális, string, max 255 karakter
- `uzenet`: kötelező, string

**Válasz (201 Created):**
```json
{
  "message": "Üzenet sikeresen elküldve",
  "data": {
    "id": 1,
    "nev": "Kiss János",
    "email": "janos@example.com",
    "targy": "Kérdés a lényekről",
    "uzenet": "Sziasztok! Érdekelne...",
    "elolvasva": false,
    "created_at": "2025-12-10T08:00:00.000000Z"
  }
}
```

---

### GET `/api/contact`
Összes üzenet lekérése (védett - adminoknak).

**Headers:**
```
Authorization: Bearer {token}
```

**Válasz (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "nev": "Kiss János",
      "email": "janos@example.com",
      "targy": "Kérdés a lényekről",
      "uzenet": "Sziasztok! Érdekelne...",
      "elolvasva": false,
      "created_at": "2025-12-10T08:00:00.000000Z"
    }
  ]
}
```

---

## 📊 Összefoglaló - Végpontok

| Metódus | Végpont | Védelem | Leírás |
|---------|---------|---------|--------|
| POST | /api/login | Nem | Admin bejelentkezés |
| POST | /api/logout | Token | Admin kijelentkezés |
| GET | /api/creatures | Nem | Összes lény |
| GET | /api/creatures/{id} | Nem | Egy lény részletei |
| POST | /api/creatures | Token | Új lény létrehozása |
| PUT | /api/creatures/{id} | Token | Lény módosítása |
| DELETE | /api/creatures/{id} | Token | Lény törlése |
| POST | /api/creatures/{id}/abilities | Token | Képesség hozzáadása |
| DELETE | /api/creatures/{id}/abilities/{abilityId} | Token | Képesség törlése |
| GET | /api/creatures/{id}/gallery | Nem | Galéria lekérése |
| POST | /api/creatures/{id}/gallery | Token | Kép feltöltése |
| POST | /api/contact | Nem | Üzenet küldése |
| GET | /api/contact | Token | Üzenetek lekérése |

**Összesen: 13 végpont** ✅

---

## 🚀 Használat

### 1. Adatbázis beállítása

Állítsd be a `.env` fájlban:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=lenyek_db
DB_USERNAME=root
DB_PASSWORD=
```

### 2. Migrációk futtatása

```bash
php artisan migrate
```

### 3. Seeder futtatása (teszt adatok)

```bash
php artisan db:seed
```

### 4. Storage link létrehozása (képekhez)

```bash
php artisan storage:link
```

### 5. Szerver indítása

```bash
php artisan serve
```

Az API elérhető: `http://localhost:8000/api`

---

## 🔑 Teszt Admin

```
Email: admin@lenyek.hu
Jelszó: password123
```

---

## 🌐 CORS Beállítása

Ha a frontend külön szerveren fut, engedélyezd a CORS-t a `config/cors.php` fájlban vagy használj middleware-t.
