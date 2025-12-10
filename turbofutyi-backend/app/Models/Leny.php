<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Leny extends Model
{
    protected $table = 'lenyek';
    
    protected $fillable = [
        'nev',
        'leiras',
        'kategoria_id',
        'ritka_szint',
        'aktiv'
    ];

    protected $casts = [
        'aktiv' => 'boolean'
    ];

    // Egy lény egy kategóriához tartozik
    public function kategoria()
    {
        return $this->belongsTo(Kategoria::class, 'kategoria_id');
    }

    // Egy lénynek több képessége lehet (N:N kapcsolat)
    public function kepessegek()
    {
        return $this->belongsToMany(Kepesseg::class, 'leny_kepesseg', 'leny_id', 'kepesseg_id')
                    ->withTimestamps();
    }

    // Egy lénynek több galéria képe lehet
    public function galeriakepek()
    {
        return $this->hasMany(Galeriakep::class, 'leny_id');
    }

    // Egy lénynek több eseménye lehet
    public function esemenyek()
    {
        return $this->hasMany(Esemeny::class, 'leny_id');
    }
}
