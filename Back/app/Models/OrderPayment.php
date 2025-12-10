<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderPayment extends Model
{
    use HasFactory;

    protected $fillable = [
        "id",
        'order_id',
        'paymentAmount',
        'totalPercentage',
        'paymentMethod',
        'Paymentstatus',
        'nationality',
        'expectedPaymentDate',
    ];

    public function order()
    {
        return $this->belongsTo(Orders::class);
    }

}
