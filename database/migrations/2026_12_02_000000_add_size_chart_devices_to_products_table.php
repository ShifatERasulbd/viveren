<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Stores which screen each size chart is shown on, keyed by image path:
     * {"/uploads/products/size-charts/a.webp": "desktop", ...}
     * Values are "all", "desktop" or "mobile". Missing paths mean "all".
     */
    public function up(): void
    {
        if (! Schema::hasTable('products')) {
            return;
        }

        Schema::table('products', function (Blueprint $table): void {
            if (! Schema::hasColumn('products', 'size_chart_devices')) {
                $table->json('size_chart_devices')->nullable()->after('size_chart_images');
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('products')) {
            return;
        }

        Schema::table('products', function (Blueprint $table): void {
            if (Schema::hasColumn('products', 'size_chart_devices')) {
                $table->dropColumn('size_chart_devices');
            }
        });
    }
};
