FROM php:8.3-fpm

RUN apt-get update \
    && apt-get install -y git curl unzip libzip-dev libpq-dev libicu-dev libonig-dev \
    && docker-php-ext-install pdo pdo_mysql bcmath intl zip \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /var/www

EXPOSE 8000 8080

CMD php artisan serve --host=0.0.0.0 --port=8000
