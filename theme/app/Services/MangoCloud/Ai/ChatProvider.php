<?php
 namespace Pterodactyl\Services\MangoCloud\Ai; interface ChatProvider { public function converse(string $system, array $history, ToolBox $tools): AiReply; } 