<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Kategoria;

class KategoriaController extends Controller
{
    // GET /api/categories - összes kategória
    public function index()
    {
        $kategoriak = Kategoria::all();
        
        return response()->json([
            'data' => $kategoriak
        ], 200);
    }

    // POST /api/categories - új kategória (védett)
    public function store(Request $request)
    {
        $request->validate([
            'nev' => 'required|string|max:255',
            'leiras' => 'nullable|string'
        ]);

        $kategoria = Kategoria::create($request->all());

        return response()->json([
            'message' => 'Kategória sikeresen létrehozva',
            'data' => $kategoria
        ], 201);
    }
}
