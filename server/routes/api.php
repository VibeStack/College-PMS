<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix("v1")->group(function(){
    Route::get("/health",function(){
        return response()->json([
            "status"=>"ok",
            "timestamp"=>now()->toIso8601String(),
            "databases"=>DB::connection()->getPdo() ? "connected":"disconnected",
        ],200);
    });
});