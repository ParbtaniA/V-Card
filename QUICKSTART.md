📋 CONTACT CARD APP - QUICK SETUP

✅ WHAT YOU GET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ Full-stack contact card with QR code
✓ Editable admin panel (password protected)
✓ Category counters (e.g., Projects: 5, Businesses: 2)
✓ vCard download & QR code download
✓ JSON-based storage (no database)
✓ Works on any phone/device
✓ WhatsApp name filling fixed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 STEP 1: LOCAL SETUP (Test Locally)

1. Copy entire folder to your machine
2. Open terminal in the folder
3. Run:
   npm install
   npm start
4. Open http://localhost:3000
5. Click "Admin" → enter "changeme"
6. Edit your contact info & categories
7. Save and view the QR code

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🌐 STEP 2: DEPLOY (Choose One)

EASIEST - Render.com (Free)
├─ Push to GitHub
├─ Create new Web Service on render.com
├─ Connect repo
├─ Add env var: ADMIN_TOKEN=your_token
└─ Deploy (auto-scales)

BEST VALUE - Railway.app ($5/month)
├─ Similar to Render
├─ Better free tier
└─ Faster deploys

VPS/SELF-HOSTED
├─ Full control
├─ Use Ubuntu/Debian + systemd
└─ See DEPLOY.md for details

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔐 STEP 3: SECURITY

1. Change admin token IMMEDIATELY:
   ADMIN_TOKEN=YourSecureToken123 npm start

2. In production, set env vars:
   - ADMIN_TOKEN (your strong password)
   - PORT (usually auto-detected)

3. Use HTTPS (all cloud providers support this)

4. Backup data.json to Git

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📁 FILE STRUCTURE

contact-card-app/
├── server.js           ← Express backend
├── public/index.html   ← Frontend (React + CSS)
├── package.json        ← Dependencies
├── data.json           ← Auto-created, your data
├── README.md           ← Overview
├── DEPLOY.md           ← Detailed deployment guide
└── .gitignore          ← Git config

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 YOUR URL AFTER DEPLOYMENT

Render:    https://your-app-name.onrender.com
Railway:   https://your-app-name-prod.up.railway.app
Your VPS:  https://your-domain.com

Share this URL → people scan QR → auto-add your contact!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ QUICK COMMANDS

Local testing:
  npm install       # First time only
  npm start         # Run server
  Ctrl+C           # Stop server

Deploy to Git:
  git init
  git add .
  git commit -m "Initial contact card"
  git push origin main

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

❓ TROUBLESHOOTING

"Port 3000 in use?"
  Use different port: PORT=3001 npm start

"Admin token not working?"
  Check ADMIN_TOKEN env var is set correctly
  Default is "changeme"

"QR code not scanning?"
  Try different phone/app
  Test with phone camera first

"data.json missing?"
  It auto-creates on first run
  Stop server, restart if needed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📚 NEXT STEPS

1. Edit data.json or use Admin panel to add your real info
2. Customize categories (Projects, Businesses, etc)
3. Push to GitHub for backup
4. Deploy to Render/Railway/VPS
5. Share the URL or QR code
6. Test by scanning with your phone

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Need help? See DEPLOY.md for detailed instructions!
