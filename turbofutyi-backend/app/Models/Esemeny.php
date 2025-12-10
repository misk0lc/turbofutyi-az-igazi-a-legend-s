<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Esemeny extends Model
{
    protected $table = 'esemenyek';
    
    protected $fillable = [
        'leny_id',
        'cim',
        'leiras',
        'datum'
    ];

    protected $casts = [
        'datum' => 'date'
    ];

    // Egy esemény egy lényhez tartozik
    public function leny()
    {
        return $this->belongsTo(Leny::class, 'leny_id');
    }
}
