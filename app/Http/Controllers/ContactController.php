<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'required|string|max:20',
            'message' => 'required|string|max:2000',
        ]);

        // Simulasikan penyimpanan atau pengiriman email
        Log::info('Kontak baru diterima: ' . json_encode($validated));

        // Jika ingin menyimpan ke DB, bisa buat model dan migrasi Contact
        // \App\Models\Contact::create($validated);

        return back()->with('success', 'Pesan Anda telah berhasil dikirim! Tim kami akan segera menghubungi Anda.');
    }
}
