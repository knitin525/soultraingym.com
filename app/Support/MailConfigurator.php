<?php

namespace App\Support;

use App\Models\SiteSetting;
use Illuminate\Support\Facades\Config;

class MailConfigurator
{
    public static function applyFromSettings(): void
    {
        $settings = SiteSetting::allAsMap();
        $mailer = $settings['mail_mailer'] ?? config('mail.default');

        if ($mailer === 'smtp' && !empty($settings['mail_host'])) {
            Config::set('mail.default', 'smtp');
            Config::set('mail.mailers.smtp.host', $settings['mail_host']);
            Config::set('mail.mailers.smtp.port', (int) ($settings['mail_port'] ?? 587));
            Config::set('mail.mailers.smtp.username', $settings['mail_username'] ?? null);
            Config::set('mail.mailers.smtp.password', SiteSetting::getDecrypted('mail_password_encrypted'));
            $encryption = $settings['mail_encryption'] ?? 'tls';
            Config::set('mail.mailers.smtp.scheme', $encryption === 'ssl' ? 'smtps' : 'smtp');
        }

        if (!empty($settings['mail_from_address'])) {
            Config::set('mail.from.address', $settings['mail_from_address']);
        }
        if (!empty($settings['mail_from_name'])) {
            Config::set('mail.from.name', $settings['mail_from_name']);
        }
    }
}
