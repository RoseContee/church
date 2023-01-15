<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = [
        'meta_key', 'meta_value',
    ];

    public static function getSetting($key = null, $value = null)
    {
        if (is_array($key)) {
            $setting = self::whereIn('meta_key', $key)->pluck('meta_value', 'meta_key');
            foreach ($key as $k) {
                $setting[$k] = $setting[$k] ?? null;
            }
        } else if (gettype($key) == 'string') {
            $setting = self::where('meta_key', $key)->first();
            return $setting['meta_value'] ?? $value;
        } else {
            $setting = self::pluck('meta_value', 'meta_key');
        }
        return $setting;
    }

    public static function saveSetting($setting, $value = null)
    {
        if (is_array($setting)) {
            foreach ($setting as $key => $value) {
                self::updateOrCreate([
                    'meta_key' => $key,
                ], [
                    'meta_value' => $value,
                ]);
            }
        } else if (gettype($setting) == 'string') {
            self::updateOrCreate([
                'meta_key' => $setting,
            ], [
                'meta_value' => $value,
            ]);
        }
    }
}
