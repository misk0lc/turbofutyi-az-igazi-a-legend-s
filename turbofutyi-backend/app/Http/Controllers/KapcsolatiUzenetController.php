<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\KapcsolatiUzenet;

class KapcsolatiUzenetController extends Controller
{
    // POST /api/contact - kapcsolati üzenet mentése
    public function store(Request $request)
    {
        $request->validate([
            'nev' => 'required|string|max:255',
            'email' => 'required|email',
            'targy' => 'nullable|string|max:255',
            'uzenet' => 'required|string'
        ]);

        $uzenet = KapcsolatiUzenet::create($request->all());

        return response()->json([
            'message' => 'Üzenet sikeresen elküldve',
            'data' => $uzenet
        ], 201);
    }

    // GET /api/contact - összes üzenet (adminoknak)
    public function index()
    {
        $uzenetek = KapcsolatiUzenet::orderBy('created_at', 'desc')->get();

        return response()->json([
            'data' => $uzenetek
        ], 200);
    }
}
