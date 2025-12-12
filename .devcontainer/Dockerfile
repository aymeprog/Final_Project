FROM mcr.microsoft.com/devcontainers/php:8.2

# Install Symfony CLI
RUN wget https://get.symfony.com/cli/installer -O - | bash \
    && mv /root/.symfony5/bin/symfony /usr/local/bin/symfony

# Install composer dependencies if composer.json exists
RUN if [ -f "/workspaces/${LOCAL_WORKSPACE_FOLDER}/composer.json" ]; then composer install; fi

# Install Node + npm
RUN apt-get update && apt-get install -y nodejs npm
