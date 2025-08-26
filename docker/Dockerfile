FROM nginx:alpine

# Remove config padrão
RUN rm /etc/nginx/conf.d/default.conf

# Copia config customizada
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

# Copia arquivos estáticos
COPY public /usr/share/nginx/html
