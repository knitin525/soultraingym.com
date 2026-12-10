<?php

namespace App\Support;

class Money
{
    public static function formatInr(int $paise, bool $showDecimals = false): string
    {
        $negative = $paise < 0;
        $absPaise = abs($paise);
        $rupees = intdiv($absPaise, 100);
        $remPaise = $absPaise % 100;

        $formatted = self::formatIndianNumber($rupees);

        if ($showDecimals || $remPaise > 0) {
            $formatted .= '.' . str_pad((string) $remPaise, 2, '0', STR_PAD_LEFT);
        }

        return ($negative ? '-' : '') . '₹' . $formatted;
    }

    public static function formatIndianNumber(int $num): string
    {
        $str = (string) $num;
        $len = strlen($str);
        if ($len <= 3) {
            return $str;
        }

        $lastThree = substr($str, -3);
        $rest = substr($str, 0, -3);
        $rest = preg_replace('/\B(?=(\d{2})+(?!\d))/', ',', $rest);

        return $rest . ',' . $lastThree;
    }

    public static function rupeesToPaise(string|int|float $rupees): int
    {
        return (int) round(((float) $rupees) * 100);
    }
}
