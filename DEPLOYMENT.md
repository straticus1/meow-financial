# Meow Financial - Oracle Cloud Infrastructure Deployment Guide

Complete guide for deploying Meow Financial on Oracle Cloud Infrastructure (OCI) with Oracle DNS and SSL.

## Prerequisites

- Oracle Cloud Infrastructure account
- A compute instance (VM) running on OCI
- Domain name (meow.financial)
- Docker and Docker Compose installed on your OCI instance
- Ports 80 and 443 open in your security lists/firewall

## Part 1: Oracle Cloud Setup

### 1.1 Compute Instance Setup

Your OCI compute instance should have:
- **OS**: Oracle Linux 8 or Ubuntu 20.04+
- **Shape**: VM.Standard.E4.Flex (2 OCPUs, 8GB RAM minimum)
- **Storage**: 50GB boot volume minimum
- **Network**: Public IP address assigned

### 1.2 Security List Configuration

Add ingress rules to your VCN's security list:

```
Source CIDR: 0.0.0.0/0
IP Protocol: TCP
Destination Port: 80 (HTTP)

Source CIDR: 0.0.0.0/0
IP Protocol: TCP
Destination Port: 443 (HTTPS)
```

### 1.3 Firewall Configuration (if using Oracle Linux)

```bash
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

## Part 2: Oracle DNS Configuration

### 2.1 Access Oracle DNS

1. Go to OCI Console → Networking → DNS Management
2. Select "Zones" from the left menu
3. Click "Create Zone"

### 2.2 Create DNS Zone

```
Zone Name: meow.financial
Zone Type: Primary
Compartment: [Your compartment]
```

### 2.3 Add DNS Records

Create the following records in your zone:

**A Record for root domain:**
```
Name: @ (or leave blank)
Type: A
TTL: 300
Address: [Your OCI instance public IP]
```

**A Record for www subdomain:**
```
Name: www
Type: A
TTL: 300
Address: [Your OCI instance public IP]
```

**Optional - CNAME for ai-generator:**
```
Name: ai
Type: CNAME
TTL: 300
Target: meow.financial
```

### 2.4 Update Domain Nameservers

After creating the zone, Oracle DNS will provide nameservers:
```
ns1.p68.dns.oraclecloud.net
ns2.p68.dns.oraclecloud.net
ns3.p68.dns.oraclecloud.net
ns4.p68.dns.oraclecloud.net
```

Update these at your domain registrar to point to Oracle DNS nameservers.

**Note**: DNS propagation can take 24-48 hours.

### 2.5 Verify DNS Configuration

```bash
# Check if DNS is resolving
dig meow.financial +short
dig www.meow.financial +short

# Should return your OCI instance public IP
```

## Part 3: Server Deployment

### 3.1 Install Docker (if not installed)

**For Oracle Linux 8:**
```bash
sudo dnf config-manager --add-repo=https://download.docker.com/linux/centos/docker-ce.repo
sudo dnf install docker-ce docker-ce-cli containerd.io docker-compose-plugin -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
```

**For Ubuntu:**
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

### 3.2 Install Docker Compose

```bash
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
docker-compose --version
```

### 3.3 Clone and Setup Project

```bash
# SSH into your OCI instance
ssh opc@[your-instance-ip]

# Create project directory
mkdir -p /opt/meow-financial
cd /opt/meow-financial

# Copy your project files here (via git, scp, or rsync)
# For example, using git:
# git clone [your-repo] .

# Or using scp from your local machine:
# scp -r /Users/ryan/development/meow.financial/* opc@[instance-ip]:/opt/meow-financial/
```

### 3.4 Configure Environment Variables

```bash
cd /opt/meow-financial

# Create .env.local file
nano .env.local
```

Add your environment variables:
```env
FAL_KEY=your_fal_ai_key_here
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
```

Save and exit (Ctrl+X, Y, Enter).

### 3.5 Deploy Application

```bash
# Make scripts executable
chmod +x deploy.sh setup-ssl.sh

# Run deployment
./deploy.sh
```

This will:
- Build the Docker image
- Start the application container
- Start the Nginx reverse proxy
- Start the Certbot container for SSL renewal

### 3.6 Verify Deployment

```bash
# Check running containers
docker ps

# Should see:
# - meow-financial (Next.js app)
# - meow-nginx (Nginx reverse proxy)
# - meow-certbot (SSL certificate management)

# Check logs
docker-compose logs -f meow-financial

# Test HTTP access (before SSL)
curl http://localhost
```

## Part 4: SSL Certificate Setup

### 4.1 Wait for DNS Propagation

Before setting up SSL, ensure DNS is fully propagated:

```bash
# Test DNS resolution
nslookup meow.financial
nslookup www.meow.financial

# Should return your OCI instance IP
```

### 4.2 Setup Let's Encrypt SSL

```bash
cd /opt/meow-financial

# Run SSL setup script
./setup-ssl.sh meow.financial your-email@example.com
```

This will:
1. Configure Nginx for Let's Encrypt challenge
2. Request SSL certificates for meow.financial and www.meow.financial
3. Update Nginx configuration with SSL
4. Restart services with HTTPS enabled

### 4.3 Verify SSL

```bash
# Test HTTPS access
curl -I https://meow.financial

# Check SSL certificate
openssl s_client -connect meow.financial:443 -servername meow.financial
```

Visit in browser: https://meow.financial

## Part 5: Maintenance

### 5.1 View Logs

```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f meow-financial
docker-compose logs -f nginx
docker-compose logs -f certbot
```

### 5.2 Update Application

```bash
cd /opt/meow-financial

# Pull latest changes (if using git)
git pull

# Rebuild and redeploy
./deploy.sh
```

### 5.3 SSL Certificate Renewal

Certificates auto-renew via the certbot container. To manually renew:

```bash
docker-compose run --rm certbot renew
docker-compose restart nginx
```

### 5.4 Backup

```bash
# Backup important files
cd /opt/meow-financial
tar -czf backup-$(date +%Y%m%d).tar.gz \
    .env.local \
    nginx/ \
    /var/lib/docker/volumes/meow-financial_certbot-conf/
```

### 5.5 Monitoring

Add to crontab for health checks:

```bash
crontab -e
```

Add:
```
*/5 * * * * docker ps | grep -q meow-financial || cd /opt/meow-financial && ./deploy.sh
```

## Part 6: Troubleshooting

### Issue: Containers won't start

```bash
# Check logs
docker-compose logs

# Check disk space
df -h

# Check Docker status
sudo systemctl status docker
```

### Issue: SSL certificate fails

```bash
# Verify DNS is pointing to correct IP
dig meow.financial +short

# Check if ports are open
sudo netstat -tlnp | grep -E '80|443'

# Check firewall
sudo firewall-cmd --list-all  # Oracle Linux
sudo ufw status               # Ubuntu

# Verify certbot logs
docker-compose logs certbot
```

### Issue: Site not accessible

```bash
# Check if containers are running
docker ps

# Check Nginx configuration
docker-compose exec nginx nginx -t

# Check port bindings
sudo netstat -tlnp | grep -E '80|443'

# Check OCI security lists
# Go to OCI Console → Networking → Virtual Cloud Networks
# Verify ingress rules for ports 80 and 443
```

### Issue: High memory usage

```bash
# Check container stats
docker stats

# Restart services if needed
docker-compose restart
```

## Part 7: Performance Optimization

### 7.1 Enable OCI Load Balancer (Optional)

For high availability, consider adding an OCI Load Balancer:

1. Create Load Balancer in OCI Console
2. Add backend set with your compute instance
3. Configure health checks
4. Update DNS to point to Load Balancer IP

### 7.2 Add CDN (Optional)

Consider using Oracle Cloud CDN or Cloudflare for:
- Faster global content delivery
- DDoS protection
- Reduced bandwidth costs

### 7.3 Database Setup (Future)

If adding a database:

```yaml
# Add to docker-compose.yml
  postgres:
    image: postgres:15-alpine
    volumes:
      - postgres-data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
```

## Security Checklist

- [x] Firewall rules configured (ports 80, 443 only)
- [x] SSL/TLS enabled with Let's Encrypt
- [x] Environment variables in .env.local (not committed to git)
- [x] Docker containers run as non-root users
- [x] Security headers configured in Nginx
- [x] Regular backups scheduled
- [x] Container health checks enabled
- [ ] SSH key-based authentication only (disable password auth)
- [ ] Fail2ban installed for brute force protection
- [ ] Regular security updates applied

## Resources

- [Oracle Cloud Documentation](https://docs.oracle.com/en-us/iaas/Content/home.htm)
- [Oracle DNS Management](https://docs.oracle.com/en-us/iaas/Content/DNS/home.htm)
- [Let's Encrypt Documentation](https://letsencrypt.org/docs/)
- [Next.js Production Deployment](https://nextjs.org/docs/deployment)

## Support

For issues with:
- **Meow Financial App**: Contact development team
- **Oracle Cloud Infrastructure**: Open support ticket in OCI Console
- **SSL Certificates**: Check Let's Encrypt community forum

---

**Deployment completed successfully!** 🎉

Your Meow Financial website is now live at: https://meow.financial
