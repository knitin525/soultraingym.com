<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('enquiries', function (Blueprint $table) {
            $table->string('goal', 120)->nullable()->after('program_interest')->index();
        });

        Schema::table('member_stories', function (Blueprint $table) {
            $table->string('before_image_path', 255)->nullable()->after('since_label');
            $table->string('after_image_path', 255)->nullable()->after('before_image_path');
            $table->date('before_date')->nullable()->after('after_image_path');
            $table->date('after_date')->nullable()->after('before_date');
            $table->string('milestone', 160)->nullable()->after('after_date');
            $table->boolean('consent_recorded')->default(false)->after('rating');
            $table->string('consent_note', 255)->nullable()->after('consent_recorded');
            $table->boolean('is_approved')->default(false)->after('consent_note')->index();
        });
    }

    public function down(): void
    {
        Schema::table('member_stories', function (Blueprint $table) {
            $table->dropIndex(['is_approved']);
            $table->dropColumn([
                'before_image_path',
                'after_image_path',
                'before_date',
                'after_date',
                'milestone',
                'consent_recorded',
                'consent_note',
                'is_approved',
            ]);
        });

        Schema::table('enquiries', function (Blueprint $table) {
            $table->dropIndex(['goal']);
            $table->dropColumn('goal');
        });
    }
};
