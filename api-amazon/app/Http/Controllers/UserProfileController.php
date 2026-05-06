<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use Illuminate\Http\Request;

class UserProfileController extends Controller
{
    /**
     * Get the authenticated user's profile including customer data.
     */
    public function show(Request $request)
    {
        $user = $request->user();
        $user->load('customer');

        return response()->json([
            'user' => $user,
            'customer' => $user->customer,
        ]);
    }

    /**
     * Update the authenticated user's profile.
     */
    public function update(Request $request)
    {
        $request->validate([
            'name'           => 'sometimes|string|max:255',
            'email'          => 'sometimes|email|max:255|unique:users,email,' . $request->user()->id,
            'first_name'     => 'sometimes|string|max:100',
            'last_name'      => 'sometimes|string|max:100',
            'phone'          => 'sometimes|string|max:20',
            'address'        => 'sometimes|string|max:500',
            'account_number' => 'sometimes|string|max:50',
        ]);

        $user = $request->user();

        // Update user fields
        if ($request->has('name')) $user->name = $request->name;
        if ($request->has('email')) $user->email = $request->email;
        $user->save();

        // Update or create customer profile
        $customerData = $request->only(['first_name', 'last_name', 'phone', 'address', 'account_number']);
        if (!empty($customerData)) {
            Customer::updateOrCreate(
                ['user_id' => $user->id],
                $customerData
            );
        }

        $user->load('customer');

        return response()->json([
            'message'  => 'Perfil actualizado correctamente',
            'user'     => $user,
            'customer' => $user->customer,
        ]);
    }

    /**
     * Get the authenticated user's order history.
     */
    public function orders(Request $request)
    {
        $user = $request->user();
        $customer = $user->customer;

        if (!$customer) {
            return response()->json(['orders' => []]);
        }

        $orders = Order::where('customer_id', $customer->id)
            ->with('items')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json(['orders' => $orders]);
    }
}
