<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    /**
     * Create a full order: upsert customer profile + create order + order items.
     */
    public function store(Request $request)
    {
        $request->validate([
            'first_name'     => 'required|string|max:100',
            'last_name'      => 'required|string|max:100',
            'address'        => 'required|string|max:500',
            'email'          => 'required|email',
            'account_number' => 'required|string|max:50',
            'items'          => 'required|array|min:1',
            'items.*.id'     => 'required',
            'items.*.nombre' => 'required|string',
            'items.*.precio' => 'required|numeric|min:0',
        ]);

        $user = $request->user();

        DB::beginTransaction();
        try {
            // Upsert customer profile linked to this user
            $customer = Customer::updateOrCreate(
                ['user_id' => $user->id],
                [
                    'first_name'     => $request->first_name,
                    'last_name'      => $request->last_name,
                    'address'        => $request->address,
                    'account_number' => $request->account_number,
                ]
            );

            // Calculate total
            $total = collect($request->items)->sum('precio');

            // Create order
            $order = Order::create([
                'customer_id'  => $customer->id,
                'total_amount' => $total,
                'status'       => 'pending',
            ]);

            // Create order items
            foreach ($request->items as $item) {
                OrderItem::create([
                    'order_id'   => $order->id,
                    'product_id' => $item['id'],
                    'quantity'   => 1,
                    'price'      => $item['precio'],
                ]);
            }

            DB::commit();

            return response()->json([
                'message'  => 'Pedido creado correctamente',
                'order_id' => $order->id,
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Error al procesar el pedido: ' . $e->getMessage()], 500);
        }
    }
}
