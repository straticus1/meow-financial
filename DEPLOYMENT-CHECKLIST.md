# Meow Financial Deployment Checklist

Use this checklist to ensure a smooth deployment to Oracle Cloud Infrastructure.

## Pre-Deployment

### Domain & DNS
- [ ] Domain purchased: `meow.financial`
- [ ] Oracle DNS zone created in OCI
- [ ] A record created: `@` → `[OCI Instance IP]`
- [ ] A record created: `www` → `[OCI Instance IP]`
- [ ] Nameservers updated at domain registrar
- [ ] DNS propagation verified: `dig meow.financial +short`

### OCI Infrastructure
- [ ] Compute instance created (VM.Standard.E4.Flex recommended)
- [ ] Public IP address assigned to instance
- [ ] VCN Security List configured:
  - [ ] Port 80 (HTTP) ingress rule added
  - [ ] Port 443 (HTTPS) ingress rule added
- [ ] SSH access configured
- [ ] Instance firewall configured (if Oracle Linux):
  ```bash
  sudo firewall-cmd --permanent --add-service=http
  sudo firewall-cmd --permanent --add-service=https
  sudo firewall-cmd --reload
  ```

### Software Installation
- [ ] Docker installed on OCI instance
- [ ] Docker Compose installed
- [ ] Docker service started and enabled
- [ ] User added to docker group: `sudo usermod -aG docker $USER`

### API Keys & Credentials
- [ ] FAL AI API key obtained from https://fal.ai/
- [ ] WalletConnect Project ID obtained from https://cloud.walletconnect.com/
- [ ] Email address ready for Let's Encrypt notifications

## Deployment Steps

### 1. Transfer Files to Server
- [ ] Project files copied to `/opt/meow-financial/`
- [ ] Correct file permissions set
- [ ] Scripts made executable: `chmod +x deploy.sh setup-ssl.sh`

### 2. Configure Environment
- [ ] `.env.local` file created in project directory
- [ ] `FAL_KEY` added to `.env.local`
- [ ] `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` added to `.env.local`
- [ ] File permissions secured: `chmod 600 .env.local`

### 3. Initial Deployment
- [ ] Deployment script executed: `./deploy.sh`
- [ ] All containers started successfully:
  - [ ] meow-financial (application)
  - [ ] meow-nginx (reverse proxy)
  - [ ] meow-certbot (SSL management)
- [ ] Application accessible via HTTP: `curl http://[instance-ip]`
- [ ] Logs checked: `docker-compose logs -f`

### 4. SSL Certificate Setup
- [ ] DNS fully propagated (waited 24-48 hours if needed)
- [ ] Domain resolves to OCI instance: `nslookup meow.financial`
- [ ] SSL setup script executed: `./setup-ssl.sh meow.financial your@email.com`
- [ ] Certificate obtained successfully
- [ ] HTTPS accessible: `curl -I https://meow.financial`
- [ ] Certificate auto-renewal verified

## Post-Deployment Verification

### Functionality Tests
- [ ] Homepage loads: `https://meow.financial`
- [ ] Navigation works (all menu items)
- [ ] NFT Gallery page loads: `https://meow.financial/nfts`
- [ ] Token Prices page loads: `https://meow.financial/tokens`
- [ ] AI Generator page loads: `https://meow.financial/ai-generator`
- [ ] Ecosystem page loads: `https://meow.financial/ecosystem`
- [ ] News page loads: `https://meow.financial/news`
- [ ] Wallet connection button appears
- [ ] AI image generation works (test with sample prompt)
- [ ] Mobile responsive design verified

### Security Verification
- [ ] HTTP redirects to HTTPS
- [ ] SSL certificate valid (green padlock in browser)
- [ ] Security headers present (check with browser dev tools)
- [ ] `.env.local` not publicly accessible
- [ ] Docker containers running as non-root
- [ ] Only ports 80 and 443 accessible from internet

### Performance Checks
- [ ] Page load time acceptable (< 3 seconds)
- [ ] Images loading properly
- [ ] No console errors in browser
- [ ] Docker container resource usage reasonable: `docker stats`

## Monitoring Setup

### Health Monitoring
- [ ] Container health checks enabled (already in docker-compose.yml)
- [ ] Log rotation configured
- [ ] Monitoring cron job added (optional):
  ```bash
  */5 * * * * docker ps | grep -q meow-financial || cd /opt/meow-financial && ./deploy.sh
  ```

### Backup Plan
- [ ] Backup script created
- [ ] Regular backups scheduled (daily/weekly)
- [ ] Backup includes:
  - [ ] `.env.local`
  - [ ] `nginx/` directory
  - [ ] SSL certificates
  - [ ] Docker volumes

## Documentation

- [ ] Server IP address documented
- [ ] Admin credentials stored securely
- [ ] Deployment date recorded
- [ ] Team members notified of deployment
- [ ] Access instructions shared with stakeholders

## Rollback Plan

In case of issues:
- [ ] Previous version backed up
- [ ] Rollback procedure documented:
  ```bash
  cd /opt/meow-financial
  git checkout [previous-commit]
  ./deploy.sh
  ```

## Future Enhancements

### Optional Improvements
- [ ] Cloudflare CDN integration
- [ ] OCI Load Balancer setup (for high availability)
- [ ] Database server setup (PostgreSQL)
- [ ] Redis cache integration
- [ ] Monitoring dashboard (Grafana/Prometheus)
- [ ] Automated CI/CD pipeline
- [ ] Staging environment setup

### Analytics & SEO
- [ ] Google Analytics integrated
- [ ] Google Search Console configured
- [ ] Sitemap generated and submitted
- [ ] robots.txt configured
- [ ] Social media meta tags verified

## Troubleshooting Reference

### Common Issues

**Containers won't start:**
```bash
docker-compose logs
df -h  # Check disk space
sudo systemctl status docker
```

**Site not accessible:**
```bash
docker ps  # Verify containers running
sudo netstat -tlnp | grep -E '80|443'  # Check ports
sudo firewall-cmd --list-all  # Check firewall
```

**SSL certificate fails:**
```bash
dig meow.financial +short  # Verify DNS
docker-compose logs certbot  # Check cert logs
curl -I http://meow.financial  # Test HTTP access
```

**High resource usage:**
```bash
docker stats  # Monitor containers
docker-compose restart  # Restart if needed
```

## Contact Information

**Support Contacts:**
- Infrastructure: [Your DevOps contact]
- Application: [Your Dev team contact]
- OCI Support: Open ticket in OCI Console
- Domain/DNS: [Your domain registrar]

## Sign-off

Deployment completed by: ___________________

Date: ___________________

Verified by: ___________________

Date: ___________________

---

## Quick Command Reference

```bash
# View logs
docker-compose logs -f

# Restart application
docker-compose restart meow-financial

# Update application
cd /opt/meow-financial && git pull && ./deploy.sh

# Stop all services
docker-compose down

# Start all services
docker-compose up -d

# Check container status
docker ps

# Monitor resources
docker stats
```

---

**Deployment Status**: ✅ Complete / ⏳ In Progress / ❌ Issues

**Live URL**: https://meow.financial

**Last Updated**: [Date]
