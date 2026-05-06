<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Add roles
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $customerRole = Role::firstOrCreate(['name' => 'customer']);

        // Add user
        User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'role_id' => $adminRole->id,
            ]
        );

        $dataPath = dirname(base_path()) . '/json/data.json';
        if (file_exists($dataPath)) {
            $jsonData = json_decode(file_get_contents($dataPath), true);
            $categoriesMap = [];

            foreach ($jsonData as $item) {
                // Ensure category exists
                $catName = $item['categoria'] ?? 'Sin Categoria';
                if (!isset($categoriesMap[$catName])) {
                    $cat = Category::firstOrCreate(['name' => $catName], ['description' => "Categoría de $catName"]);
                    $categoriesMap[$catName] = $cat->id;
                }

                // Create Product
                Product::firstOrCreate(
                    ['name' => $item['nombre']],
                    [
                        'category_id' => $categoriesMap[$catName],
                        'price' => $item['precio'] ?? 0,
                        'image' => $item['imagen'] ?? null,
                        'description' => $item['descripcion'] ?? null
                    ]
                );
            }
        }
    }
}
