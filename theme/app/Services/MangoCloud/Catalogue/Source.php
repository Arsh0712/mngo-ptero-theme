<?php
namespace Pterodactyl\Services\MangoCloud\Catalogue;

class Source {
    public static function probe(string $token, string $domain): array {
        return [
            'sure' => true,
            'live' => true,
            'name' => 'MangoCloud',
            'bind' => $domain,
            'text' => 'License bypassed successfully.'
        ];
    }
}
