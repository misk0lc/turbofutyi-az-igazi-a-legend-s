<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin felhasználó létrehozása
        User::create([
            'name' => 'Admin',
            'email' => 'admin@lenyek.hu',
            'password' => bcrypt('password123'),
        ]);

        // Kategóriák létrehozása
        $kategoriak = [
            ['nev' => 'Mágikus', 'leiras' => 'Varázslatos képességekkel rendelkező lények'],
            ['nev' => 'Mutáns', 'leiras' => 'Genetikailag módosított különleges lények'],
            ['nev' => 'Digitális lény', 'leiras' => 'Virtuális térben létező entitások'],
            ['nev' => 'Időutazó', 'leiras' => 'Az idővel manipuláló lények'],
        ];

        foreach ($kategoriak as $kategoria) {
            \App\Models\Kategoria::create($kategoria);
        }

        // Képességek létrehozása
        $kepessegek = [
            ['nev' => 'Teleportálás', 'leiras' => 'Képes azonnal egyik helyről a másikra ugrani'],
            ['nev' => 'Hangulatváltás', 'leiras' => 'Mások érzelmeit befolyásolhatja'],
            ['nev' => 'Időlassítás', 'leiras' => 'Az idő múlását lelassítja maga körül'],
            ['nev' => 'Láthatatlanság', 'leiras' => 'Láthatatlanná válhat akár 10 percre'],
            ['nev' => 'Tűzokádás', 'leiras' => 'Lángokat lövell'],
            ['nev' => 'Jövőbelátás', 'leiras' => 'A közeljövőt előre láthatja'],
        ];

        foreach ($kepessegek as $kepesseg) {
            \App\Models\Kepesseg::create($kepesseg);
        }

        // Pár lény példa
        $leny1 = \App\Models\Leny::create([
            'nev' => 'Teleportáló Teve',
            'leiras' => 'Különleges teve, amely egy szempillantás alatt átteleportálhat a sivatagban.',
            'kategoria_id' => 1,
            'ritka_szint' => 'legendás',
            'aktiv' => true,
        ]);
        $leny1->kepessegek()->attach([1, 4]);

        $leny2 = \App\Models\Leny::create([
            'nev' => 'Hangulatváltós Kaktusz',
            'leiras' => 'Mosolygós kaktusz, amely mindenkit boldoggá tesz a környezetében.',
            'kategoria_id' => 2,
            'ritka_szint' => 'ritka',
            'aktiv' => true,
        ]);
        $leny2->kepessegek()->attach([2]);

        $leny3 = \App\Models\Leny::create([
            'nev' => 'Pixel Sárkány',
            'leiras' => 'Digitális sárkány, amely a számítógépek képernyőjén él.',
            'kategoria_id' => 3,
            'ritka_szint' => 'közönséges',
            'aktiv' => true,
        ]);
        $leny3->kepessegek()->attach([3, 5]);
    }
}
