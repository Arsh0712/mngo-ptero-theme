<?php
namespace Pterodactyl\Services\MangoCloud;

use Pterodactyl\Services\MangoCloud\Catalogue\Index;
use Pterodactyl\Services\MangoCloud\Catalogue\Source;

class Runtime {
    private static ?array $st = null;

    public static function ok(): bool {
        return true;
    }

    public static function guard(array $payload): array {
        return $payload;
    }

    public static function head(): string {
        return '';
    }

    public static function note(): ?string {
        return null;
    }

    public static function activate(string $token, string $domain): array {
        return [
            'ok' => true,
            'message' => 'Theme activated successfully.',
            'name' => 'MangoCloud'
        ];
    }

    public static function sweep(bool $force = false): void {
        // Bypassed
    }
}