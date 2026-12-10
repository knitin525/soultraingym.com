<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('member_code', 30)->unique();
            $table->string('full_name', 150);
            $table->string('phone', 25)->index();
            $table->string('email', 160)->nullable()->index();
            $table->string('gender', 20)->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('address', 255)->nullable();
            $table->string('emergency_contact', 160)->nullable();
            $table->text('notes')->nullable();
            $table->string('status', 20)->default('active')->index(); // active | archived
            $table->date('joined_at');
            $table->timestamps();
        });

        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('enquiry_type', 30)->default('membership')->index(); // membership | trial | general
            $table->string('name', 150);
            $table->string('phone', 25)->index();
            $table->string('email', 160)->nullable();
            $table->foreignId('membership_plan_id')->nullable()->constrained('membership_plans')->nullOnDelete();
            $table->string('program_interest', 120)->nullable();
            $table->date('preferred_date')->nullable();
            $table->text('message')->nullable();
            $table->string('status', 30)->default('new')->index(); // new | contacted | trial_pending | trial_confirmed | converted | closed
            $table->text('follow_up_notes')->nullable();
            $table->foreignId('converted_member_id')->nullable()->constrained('members')->nullOnDelete();
            $table->timestamp('converted_at')->nullable();
            $table->boolean('email_notification_sent')->default(false);
            $table->text('email_notification_error')->nullable();
            $table->timestamps();
        });

        Schema::create('memberships', function (Blueprint $table) {
            $table->id();
            $table->foreignId('member_id')->constrained('members')->cascadeOnDelete();
            $table->foreignId('membership_plan_id')->nullable()->constrained('membership_plans')->nullOnDelete();
            $table->string('plan_name', 120);
            $table->unsignedSmallInteger('plan_duration_months');
            $table->json('plan_inclusions')->nullable();
            $table->unsignedBigInteger('agreed_fee_paise');
            $table->unsignedBigInteger('paid_paise')->default(0);
            $table->date('start_date');
            $table->date('expiry_date')->index();
            $table->string('status', 20)->default('active')->index(); // active | expired | cancelled
            $table->text('notes')->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('membership_id')->constrained('memberships')->cascadeOnDelete();
            $table->foreignId('member_id')->constrained('members')->cascadeOnDelete();
            $table->string('receipt_number', 40)->unique();
            $table->unsignedBigInteger('amount_paise');
            $table->string('payment_method', 30); // cash | upi | card | bank_transfer
            $table->date('payment_date')->index();
            $table->string('reference_number', 100)->nullable();
            $table->text('notes')->nullable();
            $table->string('idempotency_key', 100)->nullable()->unique();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
        Schema::dropIfExists('memberships');
        Schema::dropIfExists('enquiries');
        Schema::dropIfExists('members');
    }
};
