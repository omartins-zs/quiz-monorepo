#!/usr/bin/env sh
set -eu

cd /var/www/html

mkdir -p \
    storage/framework/cache/data \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache

chmod -R 775 storage bootstrap/cache || true

if [ ! -f .env ] && [ -f .env.example ]; then
    cp .env.example .env
fi

if [ ! -f vendor/autoload.php ]; then
    lock_dir="/var/www/html/storage/framework/.vendor-install.lock"

    if mkdir "$lock_dir" 2>/dev/null; then
        composer install --no-interaction --prefer-dist
        rmdir "$lock_dir" || true
    else
        while [ ! -f vendor/autoload.php ]; do
            sleep 1
        done
    fi
fi

if [ -f artisan ] && [ -n "${DB_HOST:-}" ] && [ -n "${DB_PORT:-}" ] && [ -n "${DB_DATABASE:-}" ] && [ -n "${DB_USERNAME:-}" ]; then
    php -r '
        $host = getenv("DB_HOST");
        $port = getenv("DB_PORT") ?: "3306";
        $database = getenv("DB_DATABASE");
        $username = getenv("DB_USERNAME");
        $password = getenv("DB_PASSWORD") ?: "";
        $attempts = 30;

        while ($attempts-- > 0) {
            try {
                new PDO("mysql:host={$host};port={$port};dbname={$database}", $username, $password, [
                    PDO::ATTR_TIMEOUT => 2,
                ]);
                exit(0);
            } catch (Throwable $e) {
                usleep(500000);
            }
        }

        fwrite(STDERR, "Banco de dados indisponivel apos aguardar a inicializacao.\n");
        exit(1);
    '
fi

if [ -f .env ] && grep -q '^APP_KEY=$' .env; then
    php artisan key:generate --force >/dev/null 2>&1 || true
fi

if [ -f artisan ]; then
    if [ ! -f bootstrap/cache/config.php ]; then
        php artisan config:cache >/dev/null 2>&1 || true
    fi

    if [ ! -f bootstrap/cache/events.php ]; then
        php artisan event:cache >/dev/null 2>&1 || true
    fi
fi

exec "$@"
