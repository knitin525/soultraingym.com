<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 100)->unique();
            $table->longText('value')->nullable();
            $table->string('group', 50)->default('general')->index();
            $table->timestamps();
        });

        Schema::create('membership_plans', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('slug', 140)->unique();
            $table->unsignedSmallInteger('duration_months');
            $table->string('duration_label', 60);
            $table->unsignedBigInteger('price_paise');
            $table->text('description')->nullable();
            $table->json('inclusions')->nullable();
            $table->string('support_note', 255)->nullable();
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('slug', 140)->unique();
            $table->string('category', 40)->default('fitness')->index();
            $table->text('summary');
            $table->string('schedule_note', 180)->nullable();
            $table->string('icon', 60)->default('dumbbell');
            $table->string('image_path', 255)->nullable();
            $table->boolean('is_published')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('trainers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('specialty', 160);
            $table->text('bio')->nullable();
            $table->string('photo_path', 255)->nullable();
            $table->boolean('is_published')->default(false)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('title', 160)->nullable();
            $table->string('caption', 255)->nullable();
            $table->string('alt_text', 255)->nullable();
            $table->string('media_type', 20)->default('image'); // image | instagram
            $table->string('image_path', 255)->nullable();
            $table->string('instagram_url', 500)->nullable();
            $table->boolean('is_published')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('member_stories', function (Blueprint $table) {
            $table->id();
            $table->string('member_name', 120);
            $table->string('since_label', 80)->nullable();
            $table->text('quote');
            $table->unsignedTinyInteger('rating')->default(5);
            $table->boolean('is_published')->default(false)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('member_stories');
        Schema::dropIfExists('gallery_items');
        Schema::dropIfExists('trainers');
        Schema::dropIfExists('programs');
        Schema::dropIfExists('membership_plans');
        Schema::dropIfExists('site_settings');
    }
};
