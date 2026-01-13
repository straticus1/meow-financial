# Meow Financial - Quick Deployment Guide

Fast deployment reference for Oracle Cloud Infrastructure.

## Prerequisites Checklist

- [ ] OCI compute instance with public IP
- [ ] Domain: meow.financial (or your domain)
- [ ] Docker & Docker Compose installed
- [ ] Ports 80, 443 open in OCI security lists
- [ ] FAL_KEY from fal.ai
- [ ] NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID from walletconnect.com

## DNS Configuration (Oracle DNS)

1. **Create DNS Zone**:
   - OCI Console → Networking → DNS Management → Zones
   - Create zone: `meow.financial`

2. **Add DNS Records**:
   ```
   @ (root)    A    300    [Your OCI instance IP]
   www         A    300    [Your OCI instance IP]
   ```

3. **Update Nameservers** at your domain registrar with Oracle DNS nameservers

4. **Wait for propagation** (up to 48 hours)

## One-Time Server Setup

```bash
# SSH into OCI instance
ssh opc@[your-instance-ip]

# Install Docker (Oracle Linux 8)
sudo dnf config-manager --add-repo=https://download.docker.com/linux/centos/docker-ce.repo
sudo dnf install docker-ce docker-ce-cli containerd.io -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Open firewall ports (Oracle Linux)
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload

# Create project directory
sudo mkdir -p /opt/meow-financial
sudo chown $USER:$USER /opt/meow-financial
```

## Deploy Application

### From Your Local Machine:

```bash
# Navigate to project
cd /Users/ryan/development/meow.financial

# Copy files to server (replace with your IP)
rsync -avz --exclude 'node_modules' --exclude '.next' \
  ./ opc@[your-instance-ip]:/opt/meow-financial/
```

### On OCI Server:

```bash
# Navigate to project
cd /opt/meow-financial

# Create environment file
cat > .env.local << EOF
FAL_KEY=your_fal_ai_key_here
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
EOF

# Make scripts executable
chmod +x deploy.sh setup-ssl.sh

# Deploy application
./deploy.sh
```

## Setup SSL Certificate

**After DNS has propagated** (verify with `dig meow.financial`):

```bash
cd /opt/meow-financial
./setup-ssl.sh meow.financial your-email@example.com
```

## Verify Deployment

```bash
# Check containers
docker ps

# View logs
docker-compose logs -f

# Test site
curl https://meow.financial
```

## Quick Commands

```bash
# View logs
docker-compose logs -f meow-financial

# Restart application
docker-compose restart meow-financial

# Update and redeploy
git pull && ./deploy.sh

# Stop all services
docker-compose down

# Start all services
docker-compose up -d

# Check container health
docker ps
docker stats
```

## Troubleshooting

### DNS not resolving?
```bash
dig meow.financial +short
# Should return your OCI instance IP
# If not, wait for propagation or check Oracle DNS zone records
```

### Can't access site?
```bash
# Check if containers are running
docker ps

# Check firewall
sudo firewall-cmd --list-all

# Check OCI security lists
# OCI Console → Networking → Virtual Cloud Networks
```

### SSL setup fails?
```bash
# Verify DNS first
dig meow.financial +short

# Check certbot logs
docker-compose logs certbot

# Ensure ports 80/443 are accessible
curl -I http://meow.financial
```

## File Structure

```
/opt/meow-financial/
├── .env.local              # Environment variables (DO NOT COMMIT)
├── deploy.sh               # Main deployment script
├── setup-ssl.sh            # SSL certificate setup
├── docker-compose.yml      # Container orchestration
├── Dockerfile              # Application container image
├── nginx/                  # Nginx configuration
│   ├── nginx.conf
│   └── conf.d/
│       └── meow.financial.conf
└── [Next.js app files]
```

## Security Notes

- Never commit `.env.local` to git
- Keep Docker and system packages updated
- Monitor logs regularly
- Backup SSL certificates and configuration
- Use SSH keys only (disable password authentication)

## Need Help?

See full documentation: `DEPLOYMENT.md`

---

**Your site will be live at**: https://meow.financial ✨
