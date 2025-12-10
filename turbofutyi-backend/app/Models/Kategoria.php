<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kategoria extends Model
{
    protected $table = 'kategoriak';
    
    protected $fillable = [
        'nev',
        'leiras'
    ];

    // Egy kategóriának több lénye lehet
    public function lenyek()
    {
        return $this->hasMany(Leny::class, 'kategoria_id');
    }
}
