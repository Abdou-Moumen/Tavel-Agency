<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;


    public $timestamps = true;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone_1',
        'phone_2',
        'nationality',
        'gender',
        'birthDate',
    ];

    public function address(){
        return $this->hasOne(Address::class);
    }

    public function orders(){
        return $this->hasMany(Orders::class);
    }
}
