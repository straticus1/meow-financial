# Deploy Meow Financial RIGHT NOW! 🚀

Everything is ready. Here's exactly what to do:

## Option 1: Deploy to Your n8n-amd-compute Server (RECOMMENDED)

This is the **fastest** way since you already have the server running.

###  Step 1: Deploy Application

```bash
cd /Users/ryan/development/meow.financial

# Deploy to n8n server
./deploy-to-n8n-server.sh 10.0.3.142 opc
```

This will:
- Package the entire application
- Upload to your n8n server
- Extract files to `/opt/meow-financial`
- Install Docker & Docker Compose (if needed)
- Start all containers
- Configure firewall

### Step 2: Get the Public IP

Your n8n server needs a public IP for the website. If it doesn't have one:

```bash
# Find the VNIC ID
oci compute instance list-vnics --instance-id "ocid1.instance.oc1.iad.anuwcljrkta7lgycmaevbw3isxw2q2dwatrtlnduvbltb46n5trobzjpceea" \
  --query 'data[0].id' --raw-output

# Assign public IP (replace <vnic-id> with output from above)
oci network public-ip create \
  --compartment-id "ocid1.compartment.oc1..aaaaaaaai6bnxkfo3qizo7kur3emh3ah7exosyvxsruniogiynsumb7rt4nq" \
  --lifetime "RESERVED" \
  --private-ip-id <vnic-id>
```

### Step 3: Configure DNS

1. **Go to Oracle DNS**:
   ```
   OCI Console → Networking → DNS Management → Zones
   ```

2. **Create Zone** (if not exists):
   - Name: `meow.financial`
   - Type: Primary

3. **Add DNS Records**:
   ```
   Name: @       Type: A    TTL: 300    Address: [Your server public IP]
   Name: www     Type: A    TTL: 300    Address: [Your server public IP]
   ```

4. **Update Nameservers** at your domain registrar with Oracle DNS nameservers

5. **Wait for DNS propagation** (check with: `dig meow.financial`)

### Step 4: Setup SSL

After DNS propagates (usually 1-2 hours):

```bash
# SSH to your server
ssh opc@10.0.3.142

# Navigate to project
cd /opt/meow-financial

# Setup SSL
./setup-ssl.sh meow.financial your-email@example.com
```

### Step 5: Done! 🎉

Visit: **https://meow.financial**

---

## Option 2: Use Docker on Your Local Machine for Testing

Test locally before deploying:

```bash
cd /Users/ryan/development/meow.financial

# Build and run
docker-compose up -d

# Access at http://localhost:80
```

---

## Quick Commands Reference

```bash
# View logs
ssh opc@10.0.3.142 'cd /opt/meow-financial && docker-compose logs -f'

# Restart application
ssh opc@10.0.3.142 'cd /opt/meow-financial && docker-compose restart meow-financial'

# Check containers
ssh opc@10.0.3.142 'docker ps'

# Update and redeploy
./deploy-to-n8n-server.sh 10.0.3.142 opc
```

---

## What if DNS takes too long?

You can access the site via IP while DNS propagates:

```bash
# On your server
ssh opc@10.0.3.142 'curl http://localhost'
```

Add this to your `/etc/hosts` for testing:
```
[server-public-ip]  meow.financial www.meow.financial
```

---

## Troubleshooting

### Can't SSH to server?

Use the bastion tunnel:

```bash
# Your n8ntunnel.py script
/Users/ryan/development/oci-n8n/scripts/n8ntunnel.py -s [session-id] -p 2222 -k ~/.ssh/id_ed25519

# Then SSH through tunnel
ssh -p 2222 opc@localhost
```

### Docker not installed?

The deploy script installs it automatically! But if you need manual installation:

```bash
ssh opc@10.0.3.142
sudo dnf install -y docker-ce docker-ce-cli containerd.io
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
```

### Containers won't start?

```bash
ssh opc@10.0.3.142
cd /opt/meow-financial
docker-compose logs
```

---

## Security Checklist

Before going live:

- [ ] Ports 80 and 443 open in OCI security lists
- [ ] Firewall configured on server
- [ ] SSL certificate installed
- [ ] `.env.local` has correct API keys
- [ ] DNS pointing to correct IP
- [ ] Backup plan in place

---

## Your Environment Variables

Already configured in `.env.local`:
```
FAL_KEY=123816ab-599b-4784-882c-6c14888d1788:03e39cce07aeca9e061017440a16a868
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=[GET FROM https://cloud.walletconnect.com/]
```

---

## DEPLOY RIGHT NOW!

**Run this one command:**

```bash
cd /Users/ryan/development/meow.financial && ./deploy-to-n8n-server.sh 10.0.3.142 opc
```

That's it! 🎉

---

Need help? Check:
- `DEPLOYMENT.md` - Full deployment guide
- `QUICK-START.md` - Quick reference
- `DEPLOYMENT-CHECKLIST.md` - Step-by-step checklist
