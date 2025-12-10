<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('lenyek', function (Blueprint $table) {
            $table->id();
            $table->string('nev'); // pl. "Teleportáló Teve"
            $table->text('leiras')->nullable();
            $table->foreignId('kategoria_id')->constrained('kategoriak')->onDelete('cascade');
            $table->string('ritka_szint')->default('közönséges'); // közönséges, ritka, legendás
            $table->boolean('aktiv')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lenyek');
    }
};
