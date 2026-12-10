<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Crypt;

class SiteSetting extends Model
{
    protected $fillable = ['key', 'value', 'group'];

    public static function allAsMap(): array
    {
        return static::query()->pluck('value', 'key')->all();
    }

    public static function getValue(string $key, mixed $default = null): mixed
    {
        $row = static::query()->where('key', $key)->first();
        return $row ? $row->value : $default;
    }

    public static function setMany(array $pairs, string $group = 'general'): void
    {
        foreach ($pairs as $key => $value) {
            if ($key === 'mail_password_encrypted') {
                continue;
            }
            static::query()->updateOrCreate(
                ['key' => $key],
                [
                    'value' => is_array($value) ? json_encode($value) : ($value === null ? null : (string) $value),
                    'group' => $group,
                ]
            );
        }
    }

    public static function setEncrypted(string $key, ?string $plainValue, string $group = 'mail'): void
    {
        if ($plainValue === null || $plainValue === '') {
            return;
        }
        static::query()->updateOrCreate(
            ['key' => $key],
            [
                'value' => Crypt::encryptString($plainValue),
                'group' => $group,
            ]
        );
    }

    public static function getDecrypted(string $key): ?string
    {
        $val = static::getValue($key);
        if (!$val) {
            return null;
        }
        try {
            return Crypt::decryptString($val);
        } catch (\Throwable) {
            return null;
        }
    }
}
