<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kepesseg extends Model
{
    protected $table = 'kepessegek';
    
    protected $fillable = [
        'nev',
        'leiras'
    ];

    // Több lényhez is tartozhat (N:N kapcsolat)
    public function lenyek()
    {
        return $this->belongsToMany(Leny::class, 'leny_kepesseg', 'kepesseg_id', 'leny_id')
                    ->withTimestamps();
    }
}
