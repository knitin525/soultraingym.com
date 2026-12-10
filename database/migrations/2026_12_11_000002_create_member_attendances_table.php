<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('members', function (Blueprint $table) {
            $table->string('biometric_code', 60)->nullable()->unique()->after('member_code');
        });

        Schema::create('member_attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('member_id')->constrained('members')->cascadeOnDelete();
            $table->date('attendance_date')->index();
            $table->string('status', 20)->default('present')->index(); // present | absent | leave | holiday
            $table->timestamp('check_in_at')->nullable();
            $table->timestamp('check_out_at')->nullable();
            $table->string('source', 30)->default('manual')->index(); // manual | punch_machine | qr
            $table->string('device_id', 80)->nullable();
            $table->string('device_user_id', 80)->nullable();
            $table->json('raw_payload')->nullable();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('notes', 255)->nullable();
            $table->timestamps();

            $table->unique(['member_id', 'attendance_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('member_attendances');

        Schema::table('members', function (Blueprint $table) {
            $table->dropUnique(['biometric_code']);
            $table->dropColumn('biometric_code');
        });
    }
};
