<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;

class EmailAndPassword extends Model
{
    use HasFactory;

    public $timestamps = true;

    protected $fillable = [
        'email',
        'password',
        'status'
    ];


    public function user(){
        return $this->belongsTo(User::class);
    }

}
