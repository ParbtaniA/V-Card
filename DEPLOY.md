# Contact Card App - Deployment Guide

A self-hosted, fully editable contact card with QR code, vCard download, and category counters.

## Quick Start (Local)

```bash
# Install dependencies
npm install

# Start server (uses default admin token: "changeme")
npm start

# Open browser to http://localhost:3000
```

The app creates a `data.json` file automatically on first run. Edit it directly or use the web admin panel.

---

## Features

- **Public View**: Clean contact display with QR code, categories/counters, and download buttons
- **Admin Panel**: Edit contact info and manage categories with counters
- **vCard Support**: Download as .vcf file or QR code (pre-filled with WhatsApp support)
- **JSON Storage**: Simple file-based data, easily backed up and version controlled
- **No Database**: Works without any external services

---

## Data Structure

`data.json` (auto-created):

```json
{
  "contact": {
    "fullName": "Ayaz",
    "title": "Founder & Builder",
    "phone": "+1 (555) 123-4567",
    "whatsapp": "+1 (555) 123-4567",
    "email1": "contact@example.com",
    "email2": "business@example.com",
    "website": "https://example.com",
    "notes": "Building digital solutions"
  },
  "categories": [
    { "id": 1, "name": "Projects", "count": 5, "color": "blue" },
    { "id": 2, "name": "Businesses", "count": 2, "color": "purple" }
  ]
}
```

Edit `data.json` directly or use the Admin panel (password protected).

---

## Authentication

Default admin token: **changeme**

To set a custom token, use the `ADMIN_TOKEN` environment variable:

```bash
ADMIN_TOKEN=your_secure_token npm start
```

The token is required to:
- Modify contact information
- Add/edit/delete categories

---

## Deployment Options

### Option 1: Render.com (Free Tier)

1. Push project to GitHub
2. Go to [render.com](https://render.com)
3. Create "New +" > "Web Service"
4. Connect GitHub repo
5. Set Build Command: `npm install`
6. Set Start Command: `npm start`
7. Add Environment Variable:
   - Key: `ADMIN_TOKEN`
   - Value: your_secure_token
8. Deploy

Your app runs at: `https://your-app-name.onrender.com`

**Free tier limits**: Auto-sleeps after 15 min of inactivity (cold start ~30s)

---

### Option 2: Railway.app

1. Push project to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project" > "Deploy from GitHub"
4. Select repo and branch
5. Railway auto-detects `package.json`
6. Add Variables:
   - `ADMIN_TOKEN`: your_secure_token
   - `PORT`: 3000
7. Deploy

Your app runs at: `https://your-railway-domain.railway.app`

**Free tier**: $5 credit/month, scales nicely

---

### Option 3: Heroku (Paid)

```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create your-app-name

# Set environment variables
heroku config:set ADMIN_TOKEN=your_secure_token

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

---

### Option 4: Self-Hosted (VPS/Dedicated Server)

On Ubuntu/Debian:

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone or upload project
git clone <your-repo> /home/app
cd /home/app
npm install

# Create systemd service
sudo nano /etc/systemd/system/contact-card.service
```

Paste:

```ini
[Unit]
Description=Contact Card App
After=network.target

[Service]
Type=simple
User=app
WorkingDirectory=/home/app
ExecStart=/usr/bin/node server.js
Restart=always
Environment="ADMIN_TOKEN=your_secure_token"
Environment="PORT=3000"

[Install]
WantedBy=multi-user.target
```

Enable & start:

```bash
sudo systemctl daemon-reload
sudo systemctl enable contact-card
sudo systemctl start contact-card
sudo systemctl status contact-card
```

**Reverse proxy with Nginx**:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable SSL with Let's Encrypt:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Accessing the App

**Public View** (anyone can scan/access):
- URL: `https://your-domain.com`
- Shows contact card, QR code, categories, and download buttons

**Admin Panel**:
- Click "Admin" button in top-right
- Enter `ADMIN_TOKEN` (default: "changeme")
- Edit contact info and categories

---

## Backup & Version Control

Store in Git:

```bash
git init
git add .
git commit -m "Initial contact card setup"
git remote add origin https://github.com/your-username/contact-card.git
git push -u origin main
```

The `data.json` file is automatically created. To version it:

```bash
git add data.json
git commit -m "Update contact data"
git push
```

---

## Customization

### Change Default Admin Token

Set environment variable before startup:

```bash
export ADMIN_TOKEN="MySecureToken123"
npm start
```

### Edit data.json Directly

Stop the server, edit `data.json`, restart:

```bash
# Stop server (Ctrl+C)
nano data.json
npm start
```

### Add More Fields

Edit `server.js` to add new contact fields in the `defaultData` object, then update `public/index.html` form to display them.

---

## API Endpoints

**GET /api/data**
- Returns full contact and categories data

**POST /api/contact**
- Update contact info (requires adminToken)
- Body: `{ "contact": {...}, "adminToken": "token" }`

**GET /api/categories**
- Returns all categories

**POST /api/categories**
- Add new category (requires adminToken)

**PUT /api/categories/:id**
- Update category (requires adminToken)

**DELETE /api/categories/:id**
- Delete category (requires adminToken)

---

## Troubleshooting

**Port already in use**:
```bash
lsof -i :3000
kill -9 <PID>
```

**CORS errors**: Already handled in `server.js` with `cors()` middleware

**data.json missing**: It's auto-created on first run. If issues, manually create:

```json
{
  "contact": { "fullName": "Your Name" },
  "categories": []
}
```

**Admin token not working**: Verify `ADMIN_TOKEN` env var is set and matches what you're entering

---

## Security Notes

- Change default `ADMIN_TOKEN` immediately
- Use HTTPS in production (Render, Railway, Heroku, and Nginx all support this)
- Keep `data.json` backed up to Git
- The public view is read-only—no auth needed to view
- Admin operations require the token

---

## Support

For issues:
1. Check server logs: `npm start` (local) or cloud provider logs
2. Verify `data.json` is valid JSON
3. Test API: `curl http://localhost:3000/api/data`
4. Check admin token is set
