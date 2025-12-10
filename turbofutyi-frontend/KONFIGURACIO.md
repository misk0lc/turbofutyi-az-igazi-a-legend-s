# 🔧 Konfiguráció és Környezeti Változók

## API URL beállítása

Az API URL-t 2 helyen lehet beállítani:

### 1. Módszer: Environment fájlokban (Ajánlott)

**Fejlesztői környezet:**
```typescript
// src/environments/environment.ts
export const environment = {
  apiUrl: 'http://localhost:8000/api'  // ← Itt állítsd be
};
```

**Éles környezet:**
```typescript
// src/environments/environment.prod.ts
export const environment = {
  apiUrl: 'https://api.kulkat.hu/api'  // ← Itt állítsd be
};
```

### 2. Módszer: Közvetlenül a service fájlokban

Ha nem szeretnéd használni az environment fájlokat, állítsd be közvetlenül:

**auth.service.ts:**
```typescript
private apiUrl = 'http://localhost:8000/api';
```

**creature.service.ts:**
```typescript
private apiUrl = 'http://localhost:8000/api';
```

**contact.service.ts:**
```typescript
private apiUrl = 'http://localhost:8000/api';
```

---

## Hasznos tippek

### CORS beállítás (Laravel backend)

```php
// config/cors.php
'allowed_origins' => ['http://localhost:4200'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

### Laravel .env fájl

```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:4200
SESSION_DOMAIN=localhost
SANCTUM_STATEFUL_DOMAINS=localhost:4200
```

---

## Production build

```bash
ng build --configuration production
```

Ez használni fogja az `environment.prod.ts` fájlt!

---

Részletes információkért lásd: `FRONTEND_README.md`
