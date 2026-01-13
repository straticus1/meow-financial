#!/bin/bash

# Meow Financial Deployment Script for Oracle Cloud Infrastructure
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Meow Financial Deployment Script${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo -e "${RED}Error: .env.local file not found!${NC}"
    echo "Please create .env.local with required environment variables:"
    echo "  - FAL_KEY"
    echo "  - NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID"
    exit 1
fi

# Load environment variables
export $(cat .env.local | grep -v '^#' | xargs)

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Error: Docker is not installed${NC}"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo -e "${RED}Error: Docker Compose is not installed${NC}"
    exit 1
fi

echo -e "${YELLOW}Step 1: Building Docker image...${NC}"
docker-compose build --no-cache

echo -e "${YELLOW}Step 2: Stopping existing containers...${NC}"
docker-compose down

echo -e "${YELLOW}Step 3: Starting containers...${NC}"
docker-compose up -d

echo -e "${YELLOW}Step 4: Waiting for services to be healthy...${NC}"
sleep 10

# Check if containers are running
if docker ps | grep -q meow-financial; then
    echo -e "${GREEN}✓ Meow Financial container is running${NC}"
else
    echo -e "${RED}✗ Meow Financial container failed to start${NC}"
    docker-compose logs meow-financial
    exit 1
fi

if docker ps | grep -q meow-nginx; then
    echo -e "${GREEN}✓ Nginx container is running${NC}"
else
    echo -e "${RED}✗ Nginx container failed to start${NC}"
    docker-compose logs nginx
    exit 1
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Deployment Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "Application is running at:"
echo -e "  ${GREEN}http://localhost${NC}"
echo -e "  ${GREEN}https://localhost${NC} (after SSL setup)"
echo ""
echo -e "View logs with: ${YELLOW}docker-compose logs -f${NC}"
echo -e "Stop services with: ${YELLOW}docker-compose down${NC}"
echo ""
