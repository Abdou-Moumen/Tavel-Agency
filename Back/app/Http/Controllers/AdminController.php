<?php

namespace App\Http\Controllers;

use App\Models\Address;
use App\Models\Client;
use App\Models\EmailAndPassword;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use App\Models\Orders;
use App\Models\OrderPayment;
use App\Models\PassportImage;
use App\Models\User;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function createEmployee(Request $request)
    {
        // Check if the user is an admin
        if (auth()->user()->role === 'admin') {
            $role = $request->role;

            if ($role === 'employee' || $role === 'agency') {
                // Create a new user with the provided data
                $user = User::create([
                    'first_name' => $request->first_name,
                    'last_name' => $request->last_name,
                    'role' => $role,
                    'email' => $request->email,
                    'contact' => $request->contact,
                    'password' => Hash::make($request->password),
                ]);

                if ($user) {
                    return response()->json([
                        'Message' => 'Data have been saved successfully',
                        'User' => $user
                    ]);
                } else {
                    return response()->json([
                        'Message' => 'Something went wrong'
                    ], 500);
                }
            } else {
                return response()->json([
                    'Message' => 'Invalid role provided. Role must be either "employee" or "agency".'
                ], 400);
            }
        } else {
            return response()->json([
                'Message' => 'You are not authorized to perform this action.'
            ], 403);
        }
    }


    public function updateImage(Request $request)
    {
        // Validate the request data

        $order = $request->input('order_id');
        // Find the Passport image by orderId
        $passportImage = PassportImage::where('order_id', $order)
            ->select("passport_images.*")
            ->first();

        // Check if the Passport image exists
        if (!$passportImage) {
            return response()->json(['error' => 'Passport image not found'], 404);
        }

        // Update FrontImage if provided
        if ($request->hasFile('front_image')) {
            $frontImage = $request->file('front_image')->store('front_images', 'public');
            $passportImage->FrontImage = $frontImage;
        }
        // elseif ($request->filled('front_image')) {
        //     $passportImage->FrontImage = $request->front_image;
        // }

        // Update BackImage if provided
        if ($request->hasFile('back_image')) {
            $backImage = $request->file('back_image')->store('back_images', 'public');
            $passportImage->BackImage = $backImage;
        }
        //  elseif ($request->filled('back_image')) {
        //     $passportImage->BackImage = $request->back_image;
        // }

        // Save the changes to the database
        $passportImage->save();

        return response()->json(['message' => 'Passport image updated successfully', 'data' => $passportImage], 200);
    }




    public function EmployeesUpdate(Request $request)
    {
        $user = User::find($request->id);

        if (!$user) {
            return response()->json([
                'Message' => 'User not found'
            ], 404);
        }

        // Check if the authenticated user is authorized to perform the action
        if (auth()->user()->role === 'admin' || auth()->user()->id === $user->id) {
            // Allow employees and agencies to update their own information
            if (auth()->user()->role === 'employee' || auth()->user()->role === 'agency') {
                // Check if the user is updating their own information
                if (auth()->user()->id == $user->id) {
                    return response()->json([
                        'Message' => 'You are not authorized to update this user'
                    ], 403);
                }
            }

            // Update user details
            $user->first_name = $request->first_name;
            $user->last_name = $request->last_name;
            $user->role = $request->role;  // Allow updating role to either 'employee' or 'agency'
            $user->save();

            return response()->json([
                'Message' => 'Data have been saved successfully'
            ]);
        } else {
            return response()->json([
                'Message' => 'You are not authorized to perform this action.'
            ], 403);
        }
    }



    public function ClientesUpdate(Request $request)
    {
        $client = Client::find($request->id);
        $addresse_id = $request->input('addresse_id');

        if (!$client) {
            return 'User not found';
        }

        $client->first_name = $request->first_name;
        $client->addresse_id = $addresse_id;
        $client->last_name = $request->last_name;
        $client->phone_1 = $request->phone_1;
        $client->birthDate = $request->birthDate;
        $client->gender = $request->gender;
        $client->nationality = $request->nationality;
        $client->save();

        return $client;
    }




    public function createUser(Request $request)
    {
        // Start the transaction
        DB::beginTransaction();

        try {
            $existingClient = Client::where('email', $request->email)->first();

            if ($existingClient) {
                return response()->json(['error' => 'Client with this email already exists'], 400);
            }

            // Create Address
            $createAddress = new Address;
            $createAddress->wilaya = $request->wilaya;
            $createAddress->common = $request->common;
            $createAddress->adress = $request->adress;
            $createAddress->save();

            if (!$createAddress->id) {
                throw new \Exception('Failed to create address');
            }

            $addressId = $createAddress->id;

            // Create Client
            $createClient = new Client;
            $createClient->first_name = $request->first_name;
            $createClient->last_name = $request->last_name;
            $createClient->email = $request->email;
            $createClient->phone_1 = $request->phone_1;
            $createClient->addresse_id = $addressId;
            $createClient->birthDate = $request->birthDate;
            $createClient->nationality = $request->nationality;
            $createClient->gender = $request->gender;
            $createClient->save();

            if (!$createClient->id) {
                throw new \Exception('Failed to create client');
            }

            $clientId = $createClient->id;

            // Create Order
            $createCommand = new Orders;
            $createCommand->client_id = $clientId;
            $createCommand->status = 'pending';
            $createCommand->total_Amount = $request->total_Amount;
            $createCommand->expirationDate = $request->expirationDate;
            $createCommand->save();

            if (!$createCommand->id) {
                throw new \Exception('Failed to create order');
            }

            // Create Order Payment
            $createOrders_payment = new OrderPayment();
            $createOrders_payment->order_id = $createCommand->id;
            $createOrders_payment->paymentAmount = 0;
            $createOrders_payment->totalPercentage = 0;
            $createOrders_payment->paymentMethod = 'cash';
            $createOrders_payment->remainingAmount = $createCommand->total_Amount;
            $createOrders_payment->expectedPaymentDate = $createCommand->expirationDate;
            $createOrders_payment->save();

            // Handle images upload
            $frontImage = $request->hasFile('front_image') ? $request->file('front_image')->store('front_images', 'public') : null;
            $backImage = $request->hasFile('back_image') ? $request->file('back_image')->store('back_images', 'public') : null;

            // Create PassportImage record
            $passportImage = new PassportImage;
            $passportImage->order_id = $createCommand->id;
            $passportImage->FrontImage = $frontImage;
            $passportImage->BackImage = $backImage;
            $passportImage->save();

            // Commit the transaction
            DB::commit();

            return response()->json(['message' => 'Order created successfully'], 200);
        } catch (\Exception $e) {
            // Rollback the transaction on failure
            DB::rollBack();

            return response()->json(['error' => $e->getMessage()], 500);
        }
    }



    public function OrdersUpdate(Request $request)
    {
        $order = Orders::find($request->id);

        if (!$order) {
            return response()->json(['error' => 'Order not found'], 404);
        }

        $Client = Client::find($order->client_id);

        if (!$Client) {
            return response()->json(['error' => 'Client not found'], 404);
        }

        $address = Address::find($Client->addresse_id);

        if (!$address) {
            return response()->json(['error' => 'Address not found'], 404);
        }

        $address->wilaya = $request->wilaya;
        $address->common = $request->common;
        $address->adress = $request->adress;
        $address->save();


        $Client->addresse_id = $address->id;
        $Client->first_name = $request->first_name;
        $Client->last_name = $request->last_name;
        $Client->phone_1 = $request->phone_1;
        $Client->birthDate = $request->birthDate;
        $Client->gender = $request->gender;
        $Client->nationality = $request->nationality;
        $Client->save();

        $order->client_id = $Client->id;
        $order->status = $request->status;
        $order->total_Amount = $request->total_Amount;
        $order->expirationDate = $request->expirationDate;
        $order->save();

        return response()->json([
            'order' => $order,
            'client' => $Client,
            'address' => $address,
        ]);
    }


    // Get passport images

    public function getPassportImages($orderId)
    {
        $passportImage = PassportImage::where('order_id', $orderId)->first();
        if ($passportImage) {
            $frontImageUrl = $passportImage->FrontImage ? asset('storage/' . $passportImage->FrontImage) : null;
            $backImageUrl = $passportImage->BackImage ? asset('storage/' . $passportImage->BackImage) : null;
            return response()->json([
                'front_image_url' => $frontImageUrl,
                'back_image_url' => $backImageUrl,
            ], 200);
        } else {
            return response()->json(['error' => 'Passport images not found for this order'], 404);
        }
    }



    public function createMoreOrders(Request $request)
    {

        $clientId = $request->input('client_id');
        $createCommand = new Orders;
        $createCommand->client_id = $clientId;
        $createCommand->status = 'pending';
        $createCommand->total_Amount = $request->total_Amount;
        $createCommand->expirationDate = $request->expirationDate;
        $createCommand->save();

        $request->validate([
            'images.*' => 'required|image|mimes:png,jpg,jpeg,webp'
        ]);

        if ($createCommand->id) {
            foreach ($request->file('images') as $image) {
                $imagePath = $image->store('images', 'public');

                $createProductImage = new PassportImage;
                $createProductImage->order_id = $createCommand->id; // Use the ID of the newly created product
                $createProductImage->image = $imagePath; // Save the image path or filename
                $createProductImage->save();
            }
        }

        return 'Data have been saved successfully';
    }





    public function OrdersAgencyUpdate(Request $request)
    {
        $order = Orders::find($request->id);

        if (!$order) {
            return response()->json(['error' => 'Order not found'], 404);
        }


        $User = User::find($request->UsertId);

        if (!$User) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $order->client_id = 0;
        $order->agency_id = $User->id;
        $order->status = $request->status;
        $order->total_Amount = $request->total_Amount;
        $order->expirationDate = $request->expirationDate;
        $order->save();

        return response()->json([
            'order' => $order,
        ]);
    }

    public function UpdatePayment(Request $request)
    {
        $OrderPayment = OrderPayment::find($request->id);
        $order_id = $request->input('order_id');

        if (!$OrderPayment) {
            return 'User not found';
        }

        $OrderPayment->order_id = $order_id;
        $OrderPayment->paymentAmount = $request->paymentAmount;
        $OrderPayment->paymentMethod = $request->paymentMethod;
        $OrderPayment->Paymentstatus = $request->Paymentstatus;
        $OrderPayment->expectedPaymentDate = $request->expectedPaymentDate;
        $OrderPayment->save();

        return $OrderPayment;
    }


    public function UpdateProfile(Request $request)
    {


        $user = Auth::user();

        // Update profile information
        $user->first_name = $request->input('first_name');
        $user->last_name = $request->input('last_name');
        $user->save();

        // Return success message
        return response()->json($user);
    }


    public function updateProfilePassword(Request $request)
    {
        // Validate the request data
        $request->validate([
            'new_password' => 'required|string|min:8', // Example validation rule for minimum 8 characters
        ]);

        $user = auth()->user();

        if (Hash::check($request->new_password, $user->password)) {

            return response()->json(['error' => 'New password must be different from the current password'], 400);
        }

        $hashedPassword = Hash::make($request->new_password);

        $user->password = $hashedPassword;
        $user->save();

        return response()->json(['message' => 'Password updated successfully'], 200);
    }



    public function deleteEmployee($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'Message' => 'User not found'
            ], 404);
        }

        // Check if the authenticated user is authorized to perform the action
        if (auth()->user()->role === 'admin') {
            if ($user->role == 'employee' && $user->role == 'agency') {
                return response()->json([
                    'Message' => 'You can only delete employees or agencies'
                ], 400);
            }

            $result = $user->delete();

            if ($result) {
                return response()->json([
                    'Message' => 'The user with ID ' . $id . ' has been deleted'
                ]);
            } else {
                return response()->json([
                    'Message' => 'Failed to delete the user with ID ' . $id
                ], 500);
            }
        } else {
            return response()->json([
                'Message' => 'You are not authorized to perform this action.'
            ], 403);
        }
    }



    public function deleteClient($id)
    {
        $client = Client::find($id);

        if (!$client) {
            return ['result' => 'Client not found'];
        }

        $result = $client->delete();

        if ($result) {
            return ['result' => 'The element with ID ' . $id . ' has been deleted'];
        } else {
            return ['result' => 'Failed to delete the element with ID ' . $id];
        }
    }


    public function deleteOrder($id)
    {
        $order = Orders::find($id);

        if (!$order) {
            return ['result' => 'Order not found'];
        }

        $result = $order->delete();

        if ($result) {
            return ['result' => 'The element with ID ' . $id . ' has been deleted'];
        } else {
            return ['result' => 'Failed to delete the element with ID ' . $id];
        }
    }



    public function deletePayment($id)
    {
        $order = OrderPayment::find($id);

        if (!$order) {
            return ['result' => 'Order not found'];
        }

        $result = $order->delete();

        if ($result) {
            return ['result' => 'The element with ID ' . $id . ' has been deleted'];
        } else {
            return ['result' => 'Failed to delete the element with ID ' . $id];
        }
    }



    public function orderList(Request $request)
    {
        // Fetch paginated orders
        $orders = Orders::all();

        // Return paginated orders as JSON response
        return response()->json($orders);
    }

    // public function clients(Request $request)
    // {
    //     $user = auth()->user();

    //     // Check if the user is authorized to access clients
    //     if ($user->role == 'admin' || $user->role == 'employee') {
    //         // Get the page number from the query parameter, default to 1 if not provided
    //         $page = $request->query('page', 1);

    //         // Calculate the offset based on the page number
    //         $offset = ($page - 1) * 10;

    //         // Check if a search query is provided
    //         if ($request->has('query')) {
    //             // If search query is provided, execute search
    //             $searchQuery = $request->input('query');

    //             $results = DB::table('clients')
    //                 ->where(function ($query) use ($searchQuery) {
    //                     $query->where('clients.first_name', 'like', '%' . $searchQuery . '%')
    //                         ->orWhere('clients.last_name', 'like', '%' . $searchQuery . '%');
    //                 })
    //                 ->select('clients.*')
    //                 ->orderBy('id', 'desc')
    //                 ->offset($offset) // Apply offset
    //                 ->limit(10) // Fetch 10 clients
    //                 ->get();

    //             $totalRows = DB::table('clients')
    //                 ->where(function ($query) use ($searchQuery) {
    //                     $query->where('clients.first_name', 'like', '%' . $searchQuery . '%')
    //                         ->orWhere('clients.last_name', 'like', '%' . $searchQuery . '%');
    //                 })
    //                 ->count();

    //             return response()->json([
    //                 'data' => $results,
    //                 'total_rows' => $totalRows,
    //             ]);
    //         } else {
    //             // If no search query is provided, return 10 clients per page
    //             $clients = DB::table('clients')
    //                 ->orderBy('id', 'desc')
    //                 ->offset($offset) // Apply offset
    //                 ->limit(10) // Fetch 10 clients
    //                 ->get();

    //             $totalRows = DB::table('clients')->count();

    //             return response()->json([
    //                 'data' => $clients,
    //                 'total_rows' => $totalRows,
    //             ]);
    //         }
    //     } else {
    //         return response()->json([
    //             'message' => 'Unauthorized',
    //         ]);
    //     }
    // }



    public function clients(Request $request)
    {
        try {
            $user = auth()->user();

            // Check if the user is authorized to access clients
            if ($user->role == 'admin' || $user->role == 'employee') {
                // Check if a search query is provided
                $searchQuery = $request->input('query');
                $all = $request->input('all', false);

                // Build the base query
                $query = DB::table('clients');

                $page = $request->query('page', 1);

                $offset = ($page - 1) * 10;

                // Apply the search query if provided
                if ($searchQuery) {
                    if (strtolower($searchQuery) === 'all' || strtolower($searchQuery) === 'tout') {
                        // Return all clients with pagination
                        $results = $query->orderBy('id', 'desc')
                            ->offset($offset)
                            ->limit(10)
                            ->get();
                    } else {
                        // Perform search based on the provided query
                        $query->where(function ($q) use ($searchQuery) {
                            $q->where('clients.first_name', 'like', '%' . $searchQuery . '%')
                                ->orWhere('clients.last_name', 'like', '%' . $searchQuery . '%');
                        });
                    }
                }

                // Get total rows for the search query
                $totalRows = $query->count();

                // Check if 'all' parameter is provided, return all matching clients
                if ($all) {
                    $results = $query->orderBy('id', 'desc')->get();
                } else {
                    // Get the page number from the query parameter, default to 1 if not provided
                    $page = $request->query('page', 1);
                    // Calculate the offset based on the page number
                    $offset = ($page - 1) * 10;
                    // Apply pagination
                    $results = $query->orderBy('id', 'desc')
                        ->offset($offset)
                        ->limit(10)
                        ->get();
                }

                return response()->json([
                    'data' => $results,
                    'total_rows' => $totalRows,
                ]);
            } else {
                return response()->json([
                    'message' => 'Unauthorized',
                ], 403);
            }
        } catch (Exception $e) {
            return response()->json([
                'message' => 'An error occurred while retrieving data',
                'error' => $e->getMessage(),
            ], 500);
        }
    }



    public function AllClientInformation($id)
    {
        $orderId = Orders::find($id);
        $orderInfo = DB::table('orders')
            ->join('clients', 'orders.client_id', '=', 'clients.id')
            ->join('addresses', 'clients.addresse_id', '=', 'addresses.id')
            ->select(
                'orders.id as id',
                'orders.client_id',
                'orders.status',
                'orders.total_Amount',
                'orders.expirationDate',

                'clients.addresse_id',
                'clients.first_name',
                'clients.last_name',
                'clients.email',
                'clients.phone_1',
                'clients.phone_2',
                'clients.birthDate',
                'clients.gender',
                'clients.nationality',

                'addresses.wilaya',
                'addresses.common',
                'addresses.adress',
            )
            ->where('orders.id', $orderId->id)
            ->first();

        return response()->json($orderInfo);
    }

    public function ClientsAndOrdersAndPayments($id)
    {

        $orderPaymentsExist = DB::table('order_payments')
            ->where('order_id', $id)
            ->exists();

        $query = DB::table('orders')
            ->join('clients', 'orders.client_id', '=', 'clients.id')
            ->where('orders.id', $id);

        if ($orderPaymentsExist) {
            $query->join('order_payments', 'order_payments.order_id', '=', 'orders.id')
                ->select('orders.*', 'clients.*', 'order_payments.*');
        } else {
            $query
                ->where('orders.status', 'confirmed')
                ->select('orders.*', 'clients.*');
        }

        $orderInfo = $query->get()->last();

        if (!$orderInfo) {
            return response()->json(['error' => 'Order not found'], 404);
        }

        return response()->json($orderInfo);
    }

    public function clientAndorders(Request $request)
    {
        try {
            $user = auth()->user();

            // Check if the user is authorized to access clients and orders
            if ($user->role == 'admin' || $user->role == 'employee') {
                // Get the page number from the query parameter, default to 1 if not provided
                $page = $request->query('page', 1);
                // Calculate the offset based on the page number
                $offset = ($page - 1) * 10;

                // Check if a search query is provided
                $searchQuery = $request->input('query');

                // Build the base query
                $query = DB::table('clients')
                    ->join('orders', 'clients.id', '=', 'orders.client_id')
                    ->join('order_payments', function ($join) {
                        $join->on('order_payments.order_id', '=', 'orders.id')
                            ->whereRaw('order_payments.id IN (
                            SELECT MAX(id) FROM order_payments GROUP BY order_id
                        )');
                    })
                    ->where('orders.status', '=', 'confirmed')
                    ->select('clients.*', 'orders.*', 'order_payments.totalPercentage');

                // Apply the search query if provided
                if ($searchQuery) {
                    if (strtolower($searchQuery) === 'all' || strtolower($searchQuery) === 'tout') {
                        // Return all client orders except those with status 'confirmed'
                        $results = $query->orderBy('orders.id', 'desc')
                            ->distinct()
                            ->offset($offset)
                            ->limit(10)
                            ->get();
                    } else {
                        // Perform search based on the provided query
                        $query->where(function ($q) use ($searchQuery) {
                            $q->where('clients.first_name', 'like', '%' . $searchQuery . '%')
                                ->orWhere('clients.last_name', 'like', '%' . $searchQuery . '%')
                                ->orWhere('clients.email', 'like', '%' . $searchQuery . '%')
                                ->orWhere('clients.phone_1', 'like', '%' . $searchQuery . '%')
                                ->orWhere('clients.phone_2', 'like', '%' . $searchQuery . '%')
                                ->orWhere('orders.status', 'like', '%' . $searchQuery . '%');
                        });

                        $results = $query->orderBy('orders.id', 'desc')
                            ->distinct()
                            ->offset($offset)
                            ->limit(10)
                            ->get();
                    }
                } else {
                    // If no search query is provided, return all client orders except those with status 'confirmed'
                    $results = $query->orderBy('orders.id', 'desc')
                        ->distinct()
                        ->offset($offset)
                        ->limit(10)
                        ->get();
                }

                // Get total rows for the search query
                $totalRows = $query->count();

                return response()->json([
                    'data' => $results,
                    'total_rows' => $totalRows,
                ]);
            } else {
                return response()->json([
                    'message' => 'Unauthorized',
                ], 403);
            }
        } catch (Exception $e) {
            return response()->json([
                'message' => 'An error occurred while retrieving data',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    public function confirmedClientAndOrders(Request $request)
    {
        $user = auth()->user();

        // Check if the user is authorized to access confirmed client orders
        if ($user->role == 'admin' || $user->role == 'employee') {
            // Get the page number from the query parameter, default to 1 if not provided
            $page = $request->query('page', 1);

            // Calculate the offset based on the page number
            $offset = ($page - 1) * 10;

            // Retrieve client orders with status 'confirmed'
            $clientOrders = DB::table('clients')
                ->join('orders', 'clients.id', '=', 'orders.client_id')
                ->join('order_payments', function ($join) {
                    $join->on('order_payments.order_id', '=', 'orders.id')
                        ->whereRaw('order_payments.id IN (
                            SELECT MAX(id) FROM order_payments GROUP BY order_id
                        )');
                })
                ->where('orders.status', 'confirmed')
                ->select('clients.*', 'orders.*', 'order_payments.totalPercentage')
                ->orderBy('orders.id', 'desc')
                ->distinct()
                ->offset($offset) // Apply offset
                ->limit(10) // Fetch 10 confirmed client orders
                ->get();

            $totalRows = DB::table('clients')
                ->join('orders', 'clients.id', '=', 'orders.client_id')
                ->join('order_payments', function ($join) {
                    $join->on('order_payments.order_id', '=', 'orders.id')
                        ->whereRaw('order_payments.id IN (
                            SELECT MAX(id) FROM order_payments GROUP BY order_id
                        )');
                })
                ->where('orders.status', 'confirmed')
                ->distinct()
                ->count();

            return response()->json([
                'data' => $clientOrders,
                'total_rows' => $totalRows,
            ]);
        } else {
            // Return unauthorized response if the user is not authorized
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }
    }




    public function handle(Request $request)
    {
        $order = Orders::find($request->id);

        if ($request->status == 'pending' && $request->status == 'confirmed') {

            $order->status = 'verse';
            $order->save();

            // Calculate total payment percentage made so far
            $totalPaymentStatus = OrderPayment::where('order_id', $order->id)->sum('Paymentstatus');

            // Calculate new Paymentstatus
            $newPaymentStatus = ($request->paymentAmount * 100) / $order->total_Amount;

            // Calculate total payment amount made so far
            $totalPaymentAmount = OrderPayment::where('order_id', $order->id)->sum('paymentAmount');

            $currectremaining = $request->paymentAmount;

            // Calculate remaining amount
            $remainingAmount = $order->total_Amount - $currectremaining - $totalPaymentAmount;

            // If the sum of existing and new Paymentstatus exceeds 100%, do not proceed
            if (($totalPaymentStatus + $newPaymentStatus) > 100) {
                return response()->json(['error' => 'The total payment percentage exceeds 100%.'], 400);
            }

            $createOrderPayment = new OrderPayment;
            $createOrderPayment->order_id = $order->id;
            $createOrderPayment->paymentAmount = $request->paymentAmount;
            $createOrderPayment->paymentMethod = $request->paymentMethod;
            $createOrderPayment->remainingAmount = $remainingAmount;
            $createOrderPayment->Paymentstatus = $newPaymentStatus . '%';
            $createOrderPayment->totalPercentage = $totalPaymentStatus + $newPaymentStatus . '%';
            $createOrderPayment->expectedPaymentDate = $order->expirationDate;

            $createOrderPayment->save();

            if ($createOrderPayment->totalPercentage == '100%') {
                $order->status = 'confirmed';
                $order->save();
            }

            return response()->json($createOrderPayment);
        }
    }

    public function employees(Request $request)
    {
        $user = auth()->user();

        // Check if the user is authorized to access employees and agencies
        if ($user->role === 'admin') {
            // Get the page number from the query parameter, default to 1 if not provided
            $page = $request->query('page', 1);
            // Calculate the offset based on the page number
            $offset = ($page - 1) * 10;

            // Check if a search query is provided
            if ($request->has('query')) {
                // If search query is provided, execute search
                $searchQuery = $request->input('query');
                $users = DB::table('users')
                    ->where(function ($query) {
                        $query->where('role', 'employee')
                            ->orWhere('role', 'agency');
                    })
                    ->where(function ($query) use ($searchQuery) {
                        $query->where('first_name', 'like', '%' . $searchQuery . '%')
                            ->orWhere('last_name', 'like', '%' . $searchQuery . '%');
                    })
                    ->orderBy('id', 'desc') // Order by ID in descending order
                    ->offset($offset) // Apply offset
                    ->limit(10) // Fetch 10 records
                    ->get();

                $totalRows = DB::table('users')
                    ->where(function ($query) {
                        $query->where('role', 'employee')
                            ->orWhere('role', 'agency');
                    })
                    ->where(function ($query) use ($searchQuery) {
                        $query->where('first_name', 'like', '%' . $searchQuery . '%')
                            ->orWhere('last_name', 'like', '%' . $searchQuery . '%');
                    })
                    ->count();

                return response()->json([
                    'data' => $users,
                    'total_rows' => $totalRows,
                ]);
            } else {
                // If no search query is provided, return all employees and agencies in reverse order with pagination
                $users = DB::table('users')
                    ->where(function ($query) {
                        $query->where('role', 'employee')
                            ->orWhere('role', 'agency');
                    })
                    ->orderBy('id', 'desc') // Order by ID in descending order
                    ->offset($offset) // Apply offset
                    ->limit(10) // Fetch 10 records
                    ->get();

                $totalRows = DB::table('users')
                    ->where(function ($query) {
                        $query->where('role', 'employee')
                            ->orWhere('role', 'agency');
                    })
                    ->count();

                return response()->json([
                    'data' => $users,
                    'total_rows' => $totalRows,
                ]);
            }
        } else {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }
    }

    public function agencies(Request $request)
    {
        $user = auth()->user();

        if ($user->role === 'admin') {
            // Get the page number from the query parameter, default to 1 if not provided
            $page = $request->query('page', 1);

            // Calculate the offset based on the page number
            $offset = ($page - 1) * 10;

            // Check if a search query is provided
            if ($request->has('query')) {
                // If search query is provided, execute search
                $searchQuery = $request->input('query');

                // Check if the search query is 'all' or 'tout'
                if (strtolower($searchQuery) === 'all' || strtolower($searchQuery) === 'tout') {
                    // Return all agencies with pagination
                    $users = DB::table('users')
                        ->where('role', 'agency')
                        ->offset($offset) // Apply offset
                        ->limit(10) // Fetch 10 records
                        ->get();
                } else {
                    // Perform search based on the provided query
                    $users = DB::table('users')
                        ->where('role', 'agency')
                        ->where(function ($query) use ($searchQuery) {
                            $query->where('first_name', 'like', '%' . $searchQuery . '%')
                                ->orWhere('last_name', 'like', '%' . $searchQuery . '%');
                        })
                        ->offset($offset) // Apply offset
                        ->limit(10) // Fetch 10 records
                        ->get();
                }

                return response()->json($users);
            } else {
                // If no search query is provided, return all agencies in reverse order with pagination
                $users = DB::table('users')
                    ->where('role', 'agency')
                    ->offset($offset) // Apply offset
                    ->limit(10) // Fetch 10 records
                    ->get();

                return response()->json($users);
            }
        } else {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }
    }







    public function agency(Request $request, $id)
    {
        try {
            // Get the page number from the query parameter, default to 1 if not provided
            $page = $request->query('page', 1);

            // Calculate the offset based on the page number
            $offset = ($page - 1) * 10;

            // Retrieve the search query if provided
            $searchQuery = $request->query('query');

            // Build the base query

            $query = DB::table('users')
                ->leftJoin('email_and_passwords', 'users.id', '=', 'email_and_passwords.user_id')
                ->where('users.role', 'agency')
                ->where('users.email','!==','null')
                ->where('users.id', $id);

            // Apply the search query if provided
            if ($searchQuery && strtolower($searchQuery) == 'all' && strtolower($searchQuery) == 'tout') {
                $query->where(function ($q) use ($searchQuery) {
                    $q->where('users.first_name', 'like', '%' . $searchQuery . '%')
                        ->orWhere('users.last_name', 'like', '%' . $searchQuery . '%')
                        ->orWhere('email_and_passwords.email', 'like', '%' . $searchQuery . '%')
                        ->orWhere('email_and_passwords.status', 'like', '%' . $searchQuery . '%')
                        ->orWhere('email_and_passwords.Paymentstatus', 'like', '%' . $searchQuery . '%');
                });
            }

            // Continue building the query with pagination and selection
            $agency = $query->orderBy('email_and_passwords.id', 'desc')
                // ->offset($offset) // Apply offset
                // ->limit(10) // Fetch 10 records
                ->get([
                    'users.id as user_id',
                    'users.first_name',
                    'users.last_name',
                    'users.email',
                    'users.role',
                    'users.contact',
                    'users.reciet',
                    'users.created_at',
                    'users.updated_at',
                    'email_and_passwords.id as email_password_id',
                    'email_and_passwords.email',
                    'email_and_passwords.IsValid',
                    'email_and_passwords.IsPayed',
                    'email_and_passwords.Paymentstatus',
                    'email_and_passwords.status',
                    'email_and_passwords.password',
                ]);

            if ($agency->isNotEmpty()) {
                return response()->json([
                    "Message" => 'Data retrieved successfully',
                    "result" => $agency,
                ]);
            } else {
                return response()->json([
                    "Message" => 'No data found',
                ]);
            }
        } catch (Exception $e) {
            return response()->json([
                "Message" => 'Cannot load data, something went wrong',
            ], 500);
        }
    }


    // Get order

    public function order($id)
    {
        $order = Orders::find($id);
        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }
        return response()->json($order);
    }

    public function admin(Request $request)
    {
        // $userId = $request->input('user_id');
        $userId = Auth::id();

        $user = DB::table('users')
            ->where('id', $userId)
            ->select('id', 'first_name', 'last_name', 'email', 'role', 'email_verified_at', 'contact', 'reciet', 'created_at', 'updated_at')
            ->first();

        if (!$user) {
            return response()->json(['message' => 'Admin not found'], 404);
        }

        return response()->json($user);
    }

    public function dashboardData()
    {

        // Clients count
        $clinet = DB::table('clients')
            ->count();

        // Pending count
        $nopayed = DB::table('orders')
            ->where('status', 'pending')
            ->count();

        // Amount count
        $revenue = DB::table('order_payments')
            ->sum('paymentAmount');

        // Orders count
        $orders = DB::table('orders')
            ->distinct()
            ->count();

        // Top 5 clints count
        $ClientOrders = DB::table('orders')
            ->select('client_id', DB::raw('COUNT(*) as order_count'))
            ->groupBy('client_id')
            ->orderByDesc('order_count')
            ->take(5)
            ->get();

        // Verse count
        $verse = DB::table('orders')
            ->where('status', 'verse')
            ->count();

        // Confirmed count
        $confirmed = DB::table('orders')
            ->where('status', 'confirmed')
            ->count();

        // dats days traking
        $ordersPerDay = DB::table('orders')
            ->select(DB::raw('DATE_FORMAT(created_at, "%Y-%m-%d") AS date'), DB::raw('COUNT(*) as orders_count'))
            ->groupBy('date')
            ->get();



        return response()->json([
            ['nbr of clients is : ', $clinet],
            ['the nbr of no payed orders is', $nopayed],
            [' The revenue is : ', $revenue],
            [' The nbr of orders is : ', $orders],
            [' The chart of orders and client  : ', $ClientOrders],
            ['the nbr of the verse orders is', $verse],
            ['the nbr of the confirmed orders is', $confirmed],
            ['the nbr of orders every day in the last month is', $ordersPerDay],
        ]);
    }


    public function CreateEmailAndPassword(Request $request)
    {
        $user = auth()->user();

        // Check if the user is an admin
        if ($user->role == 'admin') {
            $agencyId = $request->input('AgencyId');
            $agency = User::find($agencyId);

            if ($agency && $agency->role == 'agency') {
                $createEmailAndPassword = new EmailAndPassword;
                $createEmailAndPassword->user_id = $agency->id;
                $createEmailAndPassword->email = $request->input('email');

                $encryptedPassword = $request->input('password');
                $createEmailAndPassword->password = $encryptedPassword;

                try {
                    $createEmailAndPassword->save();
                } catch (\Illuminate\Database\QueryException $e) {
                    $errorCode = $e->errorInfo[1];
                    if ($errorCode == 1062) { // MySQL Duplicate entry error code
                        return response()->json([
                            'Message' => 'Email already exists'
                        ], 400);
                    }
                }

                return response()->json([
                    "Message" => 'The email created successfully',
                    "result" => $createEmailAndPassword,
                ]);
            } else {
                return response()->json([
                    'Message' => 'Invalid agency ID or the user is not an agency'
                ], 400);
            }
        }
        // Check if the user is an agency
        elseif ($user->role == 'agency') {
            $createEmailAndPassword = new EmailAndPassword;
            $createEmailAndPassword->user_id = $user->id;
            $createEmailAndPassword->email = $request->input('email');

            $encryptedPassword = $request->input('password');
            $createEmailAndPassword->password = $encryptedPassword;

            try {
                $createEmailAndPassword->save();
            } catch (\Illuminate\Database\QueryException $e) {
                $errorCode = $e->errorInfo[1];
                if ($errorCode == 1062) { // MySQL Duplicate entry error code
                    return response()->json([
                        'Message' => 'Email already exists'
                    ], 400);
                }
            }

            return response()->json([
                "Message" => 'The email created successfully',
                "result" => $createEmailAndPassword,
            ]);
        }
        // If the user is neither admin nor agency
        else {
            return response()->json([
                'Message' => 'This user is not authorized for such functionality'
            ], 403);
        }
    }






    // Delete Email And Password

    public function DeleteEmailAndPassword(Request $request, $id)
    {

        $EmailAndPassord = EmailAndPassword::find($id);

        if (!$EmailAndPassord) {
            return ['result' => 'Email And Passord not found'];
        }

        $agenct = auth()->user();

        if ($agenct->role == 'admin' or $agenct->role == 'agency') {

            $EmailAndPassord->delete();

            if ($EmailAndPassord) {
                return ['result' => 'The element with ID ' . $id . ' has been deleted'];
            } else {
                return ['result' => 'Failed to delete the element with ID ' . $id];
            }
        } else {
            return 'this user is not autherized to such functionality';
        }
    }

    // Update Email And Password

    public function UpdateEmailAndPassword(Request $request)
    {
        $EmailAndPassord = EmailAndPassword::find($request->id);

        if (!$EmailAndPassord) {
            return ['result' => 'Email And Passord not found'];
        }

        $agenct = auth()->user();

        if ($agenct->role == 'admin' or $agenct->role == 'agency') {

            $EmailAndPassord->email = $request->email;

            $encryptedPassword = $request->password;
            $EmailAndPassord->password = $encryptedPassword;

            $EmailAndPassord->save();

            if ($EmailAndPassord) {
                return ['result' => 'The element with ID ' . $EmailAndPassord->id . ' has been updated'];
            } else {
                return ['result' => 'Failed to update the element with ID ' . $EmailAndPassord->id];
            }
        } else {
            return 'This user is not authorized for such functionality';
        }
    }

    // validate Email And Password

    public function validateEmailAndPassword($id)
    {
        // Retrieve the EmailAndPassword entry by ID
        $EmailAndPassword = EmailAndPassword::find($id);

        // Check if the entry exists
        if (!$EmailAndPassword) {
            return response()->json(['result' => 'Email And Password not found'], 404);
        }

        $user = auth()->user();

        // Check if the authenticated user is authorized
        if ($user->role === 'admin') {
            // Toggle the status based on the current status
            if ($EmailAndPassword->status === 'pending') {
                $EmailAndPassword->status = 'checked';
            } else if ($EmailAndPassword->status === 'checked') {
                $EmailAndPassword->status = 'pending';
            }

            // Save the changes
            $EmailAndPassword->save();

            return response()->json(['result' => 'The status of the element with ID ' . $EmailAndPassword->id . ' has been updated to ' . $EmailAndPassword->status]);
        } else {
            return response()->json(['result' => 'This user is not authorized for such functionality'], 403);
        }
    }
    // validate Payments

    public function validPayment($id)
    {
        // Retrieve the EmailAndPassword entry by ID
        $EmailAndPassword = EmailAndPassword::find($id);

        // Check if the entry exists
        if (!$EmailAndPassword) {
            return response()->json(['result' => 'Email And Password not found'], 404);
        }

        $user = auth()->user();

        // Check if the authenticated user is authorized
        if ($user->role === 'admin') {
            // Toggle the status based on the current status
            if ($EmailAndPassword->Paymentstatus === 'unpayed') {
                $EmailAndPassword->Paymentstatus = 'payed';
            } else if ($EmailAndPassword->Paymentstatus === 'payed') {
                $EmailAndPassword->Paymentstatus = 'unpayed';
            }

            // Save the changes
            $EmailAndPassword->save();

            return response()->json(['result' => 'The Paymentstatus of the element with ID ' . $EmailAndPassword->id . ' has been updated to ' . $EmailAndPassword->Paymentstatus]);
        } else {
            return response()->json(['result' => 'This user is not authorized for such functionality'], 403);
        }
    }



    // All Emails And Passwords
    public function AllEmailAndPassword(Request $request)
    {
        $agenct = auth()->user();

        // Check if the user is authorized
        if ($agenct->role == 'admin' || $agenct->role == 'agency') {
            // Get the page number from the query parameter, default to 1 if not provided
            $page = $request->query('page', 1);

            // Calculate the offset based on the page number
            $offset = ($page - 1) * 10;

            if ($agenct->role == 'admin') {
                // Retrieve email and password data for admin role with pagination
                $email_and_password = DB::table('email_and_passwords')
                    ->join('users', 'email_and_passwords.user_id', '=', 'users.id')
                    ->select(
                        'users.id as user_id',
                        'users.first_name',
                        'users.last_name',
                        'users.email',
                        'users.role',
                        'users.contact',
                        'users.reciet',
                        'users.created_at',
                        'users.updated_at',
                        'email_and_passwords.id as email_password_id',
                        'email_and_passwords.email',
                        'email_and_passwords.IsValid',
                        'email_and_passwords.IsPayed',
                        'email_and_passwords.status',
                        'email_and_passwords.Paymentstatus',
                        'email_and_passwords.password',
                    )
                    ->offset($offset) // Apply offset
                    ->limit(10)
                    ->orderBy('email_and_passwords.id', 'desc') // Fetch 10 records
                    ->get();

                if ($email_and_password->isNotEmpty()) {
                    return response()->json([
                        "Message" => 'Data retrieved successfully',
                        "result" => $email_and_password,
                    ]);
                } else {
                    return response()->json([
                        "Message" => 'No data found',
                    ]);
                }
            } elseif ($agenct->role == 'agency') {
                // Retrieve email and password data for agency role with pagination
                $email_and_password = DB::table('email_and_passwords')
                    ->join('users', 'email_and_passwords.user_id', '=', 'users.id')
                    ->where('email_and_passwords.user_id', $agenct->id) // Filter by authenticated user's ID
                    ->select(
                        'users.id as user_id',
                        'users.first_name',
                        'users.last_name',
                        'users.email',
                        'users.role',
                        'users.contact',
                        'users.reciet',
                        'users.created_at',
                        'users.updated_at',
                        'email_and_passwords.id as email_password_id',
                        'email_and_passwords.email',
                        'email_and_passwords.IsValid',
                        'email_and_passwords.IsPayed',
                        'email_and_passwords.status',
                        'email_and_passwords.Paymentstatus',
                        'email_and_passwords.password',
                    )
                    ->offset($offset) // Apply offset
                    ->limit(10)
                    ->orderBy('email_and_passwords.id', 'desc') // Fetch 10 records
                    ->get();

                if ($email_and_password->isNotEmpty()) {
                    return response()->json([
                        "Message" => 'Data retrieved successfully',
                        "result" => $email_and_password,
                    ]);
                } else {
                    return response()->json([
                        "Message" => 'No data found',
                    ]);
                }
            }
        } else {
            return response()->json([
                "Message" => 'This user is not authorized for such functionality',
            ], 403);
        }
    }

    public function emailandpassword($id)
    {
        $agenct = auth()->user();

        if ($agenct->role == 'agency') {
            $email_and_password = DB::table('email_and_passwords')
                ->join('users', 'email_and_passwords.user_id', '=', 'users.id')
                ->where('email_and_passwords.user_id', $id) // Filter by specific user ID
                ->select(
                    'email_and_passwords.id',
                    'email_and_passwords.user_id',
                    'email_and_passwords.email',
                    'email_and_passwords.password',
                    'email_and_passwords.IsValid',
                    'email_and_passwords.status',
                    'users.first_name',
                    'users.last_name'
                )
                ->get();

            if ($email_and_password->isNotEmpty()) {
                return response()->json([
                    "Message" => 'Data retrieved successfully',
                    "result" => $email_and_password,
                ]);
            } else {
                return response()->json([
                    "Message" => 'No data found',
                ]);
            }
        } else {
            return response()->json([
                "Message" => 'This user is not authorized for such functionality',
            ], 403);
        }
    }



    // Search for Agencies

    public function searchAgencies(Request $request)
    {

        $admin = auth()->user();

        if ($admin->role == 'admin') {

            $searchQuery = $request->input('query');

            $results = DB::table('email_and_passwords')
                ->join('users', 'email_and_passwords.user_id', '=', 'users.id')
                ->where(function ($query) use ($searchQuery) {
                    $query->where('users.first_name', 'like', '%' . $searchQuery . '%')
                        ->orWhere('users.last_name', 'like', '%' . $searchQuery . '%');
                })
                ->select('email_and_passwords.*', 'users.first_name', 'users.last_name')
                ->get();

            return response()->json([
                'message' => 'Search results',
                'results' => $results
            ]);
        } else {
            return response()->json([
                'message' => 'Search results not allowed',
            ]);
        }
    }

    // Search for emails

    public function searchEmails(Request $request)
    {

        $user = auth()->user();

        if ($user->role == 'admin' or $user->role == 'agency') {

            $searchQuery = $request->input('query');

            $results = DB::table('email_and_passwords')
                ->join('users', 'email_and_passwords.user_id', '=', 'users.id')
                ->where(function ($query) use ($searchQuery) {
                    $query->where('email_and_passwords.email', 'like', '%' . $searchQuery . '%');
                })
                ->select('email_and_passwords.*', 'users.first_name', 'users.last_name')
                ->get();

            return response()->json([
                'message' => 'Search results',
                'results' => $results
            ]);
        } else {
            return response()->json([
                'message' => 'Search results not allowed',
            ]);
        }
    }


    // Reminder


    public function Reminder(Request $request)
    {
        $overduePayments = [];
        $reminderData = OrderPayment::all();
        foreach ($reminderData as $reminder) {

            $expectedPaymentDate = Carbon::parse($reminder->expectedPaymentDate);

            if ($expectedPaymentDate->isPast() and $reminder->totalPercentage = '100%') {
                $overduePayments[] = $reminder;
            }
        }


        if (!empty($overduePayments)) {
            return response()->json([
                'message' => 'Some payments are overdue',
                'overdue_payments' => $overduePayments
            ]);
        } else {
            return response()->json([
                'message' => 'All payments are up to date'
            ]);
        }
    }
}
