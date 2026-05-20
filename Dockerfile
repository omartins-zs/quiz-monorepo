FROM php:8.4-fpm

RUN apt-get update && apt-get install -y \
    git \
    unzip \
    curl \
    libfcgi-bin \
    libzip-dev \
    libicu-dev \
    libonig-dev \
    libxml2-dev \
    && docker-php-ext-install \
    bcmath \
    intl \
    pcntl \
    pdo_mysql \
    sockets \
    zip \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

COPY composer.json composer.lock ./

RUN composer install --no-interaction --prefer-dist --no-scripts

COPY docker/php/local.ini /usr/local/etc/php/conf.d/99-local.ini
COPY docker/php/fpm-performance.conf /usr/local/etc/php-fpm.d/zz-performance.conf
COPY docker/scripts/start-app.sh /usr/local/bin/quiz-entrypoint

RUN chmod +x /usr/local/bin/quiz-entrypoint

ENTRYPOINT ["quiz-entrypoint"]
CMD ["php-fpm"]
