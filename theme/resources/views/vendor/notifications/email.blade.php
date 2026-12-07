
{!! \Pterodactyl\Services\MangoCloud\Emails::document([
    'key' => $mangocloudEmail ?? '',
    'values' => $mangocloudValues ?? [],
    'subject' => $subject ?? ($subjectLine ?? ''),
    'greeting' => $greeting ?? '',
    'introLines' => $introLines ?? [],
    'actionText' => $actionText ?? '',
    'actionUrl' => $actionUrl ?? '',
    'outroLines' => $outroLines ?? [],
]) !!}
