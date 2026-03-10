<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('quiz-ranking', fn () => true);
