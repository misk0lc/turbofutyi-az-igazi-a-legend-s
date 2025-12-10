<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Leny;
use App\Models\Galeriakep;

class LenyController extends Controller
{
    // GET /api/creatures - összes lény lekérése
    public function index()
    {
        $lenyek = Leny::with(['kategoria', 'kepessegek', 'galeriakepek'])->get();
        
        return response()->json([
            'data' => $lenyek
        ], 200);
    }

    // GET /api/creatures/{id} - egy lény lekérése
    public function show($id)
    {
        $leny = Leny::with(['kategoria', 'kepessegek', 'galeriakepek', 'esemenyek'])->find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        return response()->json([
            'data' => $leny
        ], 200);
    }

    // POST /api/creatures - új lény létrehozása
    public function store(Request $request)
    {
        $request->validate([
            'nev' => 'required|string|max:255',
            'leiras' => 'nullable|string',
            'kategoria_id' => 'required|exists:kategoriak,id',
            'ritka_szint' => 'nullable|string',
            'aktiv' => 'nullable|boolean'
        ]);

        $leny = Leny::create($request->all());

        return response()->json([
            'message' => 'Lény sikeresen létrehozva',
            'data' => $leny
        ], 201);
    }

    // PUT /api/creatures/{id} - lény módosítása
    public function update(Request $request, $id)
    {
        $leny = Leny::find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        $request->validate([
            'nev' => 'sometimes|required|string|max:255',
            'leiras' => 'nullable|string',
            'kategoria_id' => 'sometimes|required|exists:kategoriak,id',
            'ritka_szint' => 'nullable|string',
            'aktiv' => 'nullable|boolean'
        ]);

        $leny->update($request->all());

        return response()->json([
            'message' => 'Lény sikeresen frissítve',
            'data' => $leny
        ], 200);
    }

    // DELETE /api/creatures/{id} - lény törlése
    public function destroy($id)
    {
        $leny = Leny::find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        $leny->delete();

        return response()->json([
            'message' => 'Lény sikeresen törölve'
        ], 200);
    }

    // POST /api/creatures/{id}/abilities - képesség hozzáadása
    public function addAbility(Request $request, $id)
    {
        $leny = Leny::find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        $request->validate([
            'kepesseg_id' => 'required|exists:kepessegek,id'
        ]);

        // Ellenőrizzük, hogy már hozzá van-e adva
        if ($leny->kepessegek()->where('kepesseg_id', $request->kepesseg_id)->exists()) {
            return response()->json([
                'message' => 'Ez a képesség már hozzá van adva ehhez a lényhez'
            ], 400);
        }

        $leny->kepessegek()->attach($request->kepesseg_id);

        return response()->json([
            'message' => 'Képesség sikeresen hozzáadva',
            'data' => $leny->load('kepessegek')
        ], 200);
    }

    // DELETE /api/creatures/{id}/abilities/{abilityId} - képesség eltávolítása
    public function removeAbility($id, $abilityId)
    {
        $leny = Leny::find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        $leny->kepessegek()->detach($abilityId);

        return response()->json([
            'message' => 'Képesség sikeresen eltávolítva'
        ], 200);
    }

    // POST /api/creatures/{id}/gallery - kép feltöltése
    public function uploadGalleryImage(Request $request, $id)
    {
        $leny = Leny::find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            'cim' => 'nullable|string'
        ]);

        $image = $request->file('image');
        $filename = time() . '_' . $image->getClientOriginalName();
        $path = $image->storeAs('lenyek', $filename, 'public');

        $galeriakep = Galeriakep::create([
            'leny_id' => $id,
            'fajlnev' => $filename,
            'utvonal' => $path,
            'cim' => $request->cim
        ]);

        return response()->json([
            'message' => 'Kép sikeresen feltöltve',
            'data' => $galeriakep
        ], 201);
    }

    // GET /api/creatures/{id}/gallery - lény képeinek lekérése
    public function getGallery($id)
    {
        $leny = Leny::find($id);

        if (!$leny) {
            return response()->json([
                'message' => 'Lény nem található'
            ], 404);
        }

        $kepek = $leny->galeriakepek;

        return response()->json([
            'data' => $kepek
        ], 200);
    }
}
