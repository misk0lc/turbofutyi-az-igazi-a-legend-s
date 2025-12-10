<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Kepesseg;

class KepessegController extends Controller
{
    // GET /api/abilities - összes képesség
    public function index()
    {
        $kepessegek = Kepesseg::all();
        
        return response()->json([
            'data' => $kepessegek
        ], 200);
    }

    // POST /api/abilities - új képesség (védett)
    public function store(Request $request)
    {
        $request->validate([
            'nev' => 'required|string|max:255',
            'leiras' => 'nullable|string'
        ]);

        $kepesseg = Kepesseg::create($request->all());

        return response()->json([
            'message' => 'Képesség sikeresen létrehozva',
            'data' => $kepesseg
        ], 201);
    }
}
