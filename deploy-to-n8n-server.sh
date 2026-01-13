#!/bin/bash

# Meow Financial - Deploy to Existing n8n Server
# This script will deploy Meow Financial to your n8n-amd-compute server

set -e

COLORS_RED='\033[0;31m'
COLORS_GREEN='\033[0;32m'
COLORS_YELLOW='\033[1;33m'
COLORS_BLUE='\033[0;34m'
COLORS_NC='\033[0m'

echo -e "${COLORS_BLUE}"
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║                                                                  ║"
echo "║              MEOW FINANCIAL - N8N SERVER DEPLOYMENT              ║"
echo "║                                                                  ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo -e "${COLORS_NC}"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${COLORS_RED}Error: Must run from meow.financial project directory${COLORS_NC}"
    exit 1
fi

# Check environment variables
if [ ! -f ".env.local" ]; then
    echo -e "${COLORS_RED}Error: .env.local file not found!${COLORS_NC}"
    echo "Please create .env.local with:"
    echo "  FAL_KEY=your_fal_ai_key"
    echo "  NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id"
    exit 1
fi

TARGET_HOST="${1:-10.0.3.142}"
TARGET_USER="${2:-opc}"
TARGET_DIR="/opt/meow-financial"

echo -e "${COLORS_YELLOW}Deployment Configuration:${COLORS_NC}"
echo "  Target: $TARGET_USER@$TARGET_HOST"
echo "  Directory: $TARGET_DIR"
echo ""

# Create deployment archive
echo -e "${COLORS_YELLOW}Step 1: Creating deployment package...${COLORS_NC}"
tar -czf /tmp/meow-financial-deploy.tar.gz \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='.git' \
  --exclude='*.log' \
  .

# Copy to server
echo -e "${COLORS_YELLOW}Step 2: Uploading to server...${COLORS_NC}"
scp /tmp/meow-financial-deploy.tar.gz $TARGET_USER@$TARGET_HOST:/tmp/

# Deploy on server
echo -e "${COLORS_YELLOW}Step 3: Deploying on server...${COLORS_NC}"
ssh $TARGET_USER@$TARGET_HOST << 'ENDSSH'
set -e

echo "Creating project directory..."
sudo mkdir -p /opt/meow-financial
sudo chown $USER:$USER /opt/meow-financial

echo "Extracting files..."
cd /opt/meow-financial
tar -xzf /tmp/meow-financial-deploy.tar.gz
rm /tmp/meow-financial-deploy.tar.gz

echo "Setting permissions..."
chmod +x deploy.sh setup-ssl.sh

echo "Starting deployment..."
./deploy.sh

echo ""
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║                                                                  ║"
echo "║                  DEPLOYMENT COMPLETE!                            ║"
echo "║                                                                  ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo ""
echo "Next steps:"
echo "  1. Configure DNS to point to this server"
echo "  2. Run: cd /opt/meow-financial && ./setup-ssl.sh meow.financial your@email.com"
echo ""

ENDSSH

# Cleanup
rm /tmp/meow-financial-deploy.tar.gz

echo -e "${COLORS_GREEN}"
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║                                                                  ║"
echo "║              DEPLOYMENT SUCCESSFUL!                              ║"
echo "║                                                                  ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo -e "${COLORS_NC}"
echo ""
echo "Application deployed to: $TARGET_HOST"
echo "View logs: ssh $TARGET_USER@$TARGET_HOST 'cd /opt/meow-financial && docker-compose logs -f'"
echo ""
