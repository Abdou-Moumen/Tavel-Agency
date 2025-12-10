<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PassportImage extends Model
{
    use HasFactory;

    protected $fillable = [
        "order_id",
        "FrontImage",
        "BackImage",
    ];

    public function order(){
        return $this->belongsTo(Orders::class);
    }
}
