#!/bin/bash

# SSL Certificate Setup Script using Let's Encrypt
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  SSL Certificate Setup${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check if domain is provided
if [ -z "$1" ]; then
    echo -e "${RED}Error: Domain name required${NC}"
    echo "Usage: ./setup-ssl.sh meow.financial your@email.com"
    exit 1
fi

if [ -z "$2" ]; then
    echo -e "${RED}Error: Email address required${NC}"
    echo "Usage: ./setup-ssl.sh meow.financial your@email.com"
    exit 1
fi

DOMAIN=$1
EMAIL=$2

echo -e "${YELLOW}Setting up SSL certificate for: ${GREEN}${DOMAIN}${NC}"
echo -e "${YELLOW}Contact email: ${GREEN}${EMAIL}${NC}"
echo ""

# Check if nginx is running
if ! docker ps | grep -q meow-nginx; then
    echo -e "${RED}Error: Nginx container is not running${NC}"
    echo "Please run './deploy.sh' first"
    exit 1
fi

# Temporarily modify nginx config for certbot challenge
echo -e "${YELLOW}Step 1: Preparing nginx for certificate challenge...${NC}"

# Create temporary nginx config for certbot
cat > nginx/conf.d/certbot-temp.conf << 'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name DOMAIN_PLACEHOLDER www.DOMAIN_PLACEHOLDER;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 200 'Preparing SSL...';
        add_header Content-Type text/plain;
    }
}
EOF

sed -i "s/DOMAIN_PLACEHOLDER/${DOMAIN}/g" nginx/conf.d/certbot-temp.conf

# Reload nginx
docker-compose exec nginx nginx -s reload

echo -e "${YELLOW}Step 2: Obtaining SSL certificate...${NC}"

# Request certificate
docker-compose run --rm certbot certonly \
    --webroot \
    --webroot-path=/var/www/certbot \
    --email ${EMAIL} \
    --agree-tos \
    --no-eff-email \
    -d ${DOMAIN} \
    -d www.${DOMAIN}

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ SSL certificate obtained successfully${NC}"

    # Remove temporary config
    rm nginx/conf.d/certbot-temp.conf

    # Update main nginx config with domain
    sed -i "s/meow.financial/${DOMAIN}/g" nginx/conf.d/meow.financial.conf
    mv nginx/conf.d/meow.financial.conf nginx/conf.d/${DOMAIN}.conf

    # Reload nginx with SSL config
    docker-compose restart nginx

    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  SSL Setup Complete!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
    echo -e "Your site is now accessible at:"
    echo -e "  ${GREEN}https://${DOMAIN}${NC}"
    echo -e "  ${GREEN}https://www.${DOMAIN}${NC}"
    echo ""
    echo -e "${YELLOW}Note: Certificate will auto-renew via the certbot container${NC}"
else
    echo -e "${RED}✗ Failed to obtain SSL certificate${NC}"
    echo "Please check:"
    echo "  1. Domain DNS is correctly pointed to this server"
    echo "  2. Ports 80 and 443 are open in firewall"
    echo "  3. Domain is propagated (may take up to 48 hours)"
    exit 1
fi
