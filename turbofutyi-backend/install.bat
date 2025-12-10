@echo off
echo ==========================================
echo   Lenyek Backend Telepito
echo ==========================================
echo.

REM 1. Composer install
echo [1/7] Composer fuggosegek telepitese...
call composer install
if %errorlevel% neq 0 (
    echo HIBA: Composer install sikertelen!
    pause
    exit /b %errorlevel%
)
echo.

REM 2. .env masolas
echo [2/7] .env fajl masolas...
if not exist .env (
    copy .env.example .env
    echo .env fajl letrehozva. Kerjuk allitsd be az adatbazis kapcsolatot!
) else (
    echo .env fajl mar letezik.
)
echo.

REM 3. App key generate
echo [3/7] Alkalmazas kulcs generalasa...
call php artisan key:generate
echo.

REM 4. Adatbazis info
echo [4/7] Adatbazis konfiguracio
echo.
echo FIGYELEM: Kerjuk, hozd letre a 'lenyek_db' adatbazist MySQL-ben!
echo.
echo MySQL-ben futtasd: CREATE DATABASE lenyek_db;
echo.
pause

REM 5. Migraciok es Seeder egyben
echo [5/7] Adatbazis migraciok es teszt adatok betoltese...
call php artisan migrate:fresh --seed
if %errorlevel% neq 0 (
    echo HIBA: Migraciok sikertelenek! Ellenorizd az adatbazis kapcsolatot.
    pause
    exit /b %errorlevel%
)
echo.

REM 6. Sanctum publikalas
echo [6/7] Sanctum konfiguracio publikalasa...
call php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider" --force
echo.

REM 7. Storage link
echo [7/7] Storage link letrehozasa...
call php artisan storage:link
echo.

echo ==========================================
echo   TELEPITES KESZ!
echo ==========================================
echo.
echo Admin bejelentkezes:
echo Email: admin@lenyek.hu
echo Jelszo: password123
echo.
echo Szerver inditasa: php artisan serve
echo API elerhetoseg: http://localhost:8000/api
echo.
echo API dokumentacio: API_DOCUMENTATION.md
echo.
pause
