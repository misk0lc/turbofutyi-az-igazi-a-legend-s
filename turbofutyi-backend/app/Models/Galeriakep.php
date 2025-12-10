<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Galeriakep extends Model
{
    protected $table = 'galeriakepek';
    
    protected $fillable = [
        'leny_id',
        'fajlnev',
        'utvonal',
        'cim'
    ];

    // Egy kép egy lényhez tartozik
    public function leny()
    {
        return $this->belongsTo(Leny::class, 'leny_id');
    }
}
