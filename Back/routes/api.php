<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\Auth\AdminLoginController;
use App\Http\Controllers\AuthenteficationController;
use Illuminate\Support\Facades\Route;


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/


// Authentification
Route::post('register', [AuthenteficationController::class, 'register']);
Route::post('/admin/login', [AdminLoginController::class, 'login']);


Route::middleware('auth:sanctum')->group(function () {

    // logout
    Route::post('admin/logout', [AdminLoginController::class, 'logout']);

    // CRUD Employee
    Route::post('admin/createEmployee', [AdminController::class, 'createEmployee']);
    Route::patch('admin/EmployeesUpdate', [AdminController::class, 'EmployeesUpdate']);
    Route::delete('admin/deleteEmployee/{id}', [AdminController::class, 'deleteEmployee']);

    // Appear the orders
    Route::get('admin/orderList', [AdminController::class, 'orderList']);
    Route::get('admin/Clients', [AdminController::class, 'Clients']);
    Route::get('admin/clientAndorders', [AdminController::class, 'clientAndorders']);

    // Confirmed orders
    Route::get('admin/ConfirmedclientAndorders', [AdminController::class, 'ConfirmedclientAndorders']);

    // get a spesific order
    Route::get('admin/AllClientInformation/{id}', [AdminController::class, 'AllClientInformation']);

    // get the status payment of order
    Route::get('admin/ClientsAndOrdersAndPayments/{id}', [AdminController::class, 'ClientsAndOrdersAndPayments']);

    // Handel the orders
    Route::patch('admin/handle', [AdminController::class, 'handle']);

    // Get users
    Route::get('admin/employees', [AdminController::class, 'employees']);
    Route::get('admin/user', [AdminController::class, 'admin']);

    // Get all the Agencies
    Route::get('admin/agencies', [AdminController::class, 'agencies']);

    // Get a specific agency

    Route::get('admin/agency/{id}', [AdminController::class, 'agency']);

    // get order
    Route::get('admin/order/{id}', [AdminController::class, 'order']);

    //  Orders and Client Crud
    Route::post('admin/PleaseCreateOrder', [AdminController::class, 'createUser']);
    Route::patch('admin/ClientesUpdate', [AdminController::class, 'ClientesUpdate']);
    Route::delete('admin/deleteClient/{id}', [AdminController::class, 'deleteClient']);

    // Orders Crud
    Route::post('admin/OrdersUpdate', [AdminController::class, 'OrdersUpdate']);
    Route::post('admin/updateImage', [AdminController::class, 'updateImage']);
    Route::delete('admin/deleteOrder/{id}', [AdminController::class, 'deleteOrder']);

     // Get passport images

     Route::get('admin/PassportImages/{orderId}/', [AdminController::class, 'getPassportImages']);


    // Admin Profile
    Route::patch('admin/UpdateProfile', [AdminController::class, 'UpdateProfile']);
    Route::patch('admin/UpdateProfilePassword', [AdminController::class, 'UpdateProfilePassword']);

    // Payment Crud
    Route::patch('admin/UpdatePayment', [AdminController::class, 'UpdatePayment']);
    Route::delete('admin/deletePayment/{id}', [AdminController::class, 'deletePayment']);

    //create more order
    Route::post('admin/createMoreOrders', [AdminController::class, 'createMoreOrders']);

    // Get data for dashboard
    Route::get('admin/dashboard', [AdminController::class, 'dashboardData']);

    // CRUD Email for Agencyies and Adminf

    Route::post('admin/CreateEmailAndPassword', [AdminController::class, 'CreateEmailAndPassword']);
    Route::delete('admin/DeleteEmailAndPassword/{id}', [AdminController::class, 'DeleteEmailAndPassword']);
    Route::patch('admin/UpdateEmailAndPassword', [AdminController::class, 'UpdateEmailAndPassword']);

    // validations

    Route::post('admin/validateEmailAndPassword/{id}', [AdminController::class, 'validateEmailAndPassword']);
    Route::post('admin/validPayment/{id}', [AdminController::class, 'validPayment']);

    // Get All the email and Password

    Route::get('admin/AllEmailAndPassword', [AdminController::class, 'AllEmailAndPassword']);

    // Get specific the email and Password

    Route::get('admin/emailandpassword/{id}', [AdminController::class, 'emailandpassword']);

    // Searchs

    // search for the agencies for admin only

    Route::get('/admin/searchAgencies', [AdminController::class, 'searchAgencies']);

    // Search for email and passwords for admin and agencies

    Route::get('/admin/searchEmails', [AdminController::class, 'searchEmails']);


    // It gives you the data where the expectedPaymentDate is passed

    Route::get('admin/Reminder', [AdminController::class, 'Reminder']);

});


// Notes :


// 1 I deleted the password returning in the user endpoint

// 2 I made the next endpoints order by desc : { Agencies , clientAndorders , ConfirmedclientAndorders }

// 3 I have handeled the AllEmailAndPassword so it'll give you all the agencies

// 4 I have handeled the agency/{id} so it'll give you a speciifc agency

// 5 i removed all the paginations

// 6 Agency/{id} it works just fine

// 7 AllEmailAndPassword and Agency/{id} are returning the same object

// 8 I handeled the Admin emailandpassword creation and so with the agency
// the admin all what you need to give him is only the agency_id ( i named the variable like this)

// 9 ( make the content in french)


// 10  the pagination is done with :

// { Clients , clientAndorders , ConfirmedclientAndorders , employees , agencies , agency , AllEmailAndPassword }

// Best luck


// I changed the method to delete
