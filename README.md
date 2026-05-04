# 📇 Contact Card App

A personal contact card with QR code, vCard export, and editable category counters. Deploy in minutes on any platform.

## 🚀 Quick Start

```bash
npm install
npm start
```

Visit `http://localhost:3000`

### Default Admin Token
`changeme`

Change it immediately:
```bash
ADMIN_TOKEN=your_secure_token npm start
```

---

## ✨ Features

### Public View
- Clean contact card display
- Scannable QR code (opens add contact flow)
- Category counters (editable)
- Download vCard (.vcf)
- Download QR code (PNG)
- Clickable phone, email, WhatsApp, website links

### Admin Panel
- Edit contact info (name, emails, phone, WhatsApp, website, title)
- Add/edit/delete categories with counters
- Password-protected with admin token
- Real-time QR regeneration

### Technical
- Zero dependencies for frontend (uses CDN)
- Express backend, ~50 lines of code per endpoint
- JSON file storage (no database needed)
- vCard format with WhatsApp support
- CORS enabled
- Stateless & scalable

---

## 📁 Project Structure

```
contact-card-app/
├── server.js           # Express backend
├── public/
│   └── index.html      # React frontend + styles
├── package.json        # Dependencies
├── data.json           # Auto-created on first run
├── DEPLOY.md           # Full deployment guide
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

---

## 🔧 Data Format

`data.json` is created automatically with this structure:

```json
{
  "contact": {
    "fullName": "Your Name",
    "title": "Your Title",
    "phone": "+1 (555) 123-4567",
    "whatsapp": "+1 (555) 123-4567",
    "email1": "primary@example.com",
    "email2": "work@example.com",
    "website": "https://yoursite.com",
    "notes": "Optional bio/notes"
  },
  "categories": [
    { "id": 1, "name": "Projects", "count": 5, "color": "blue" },
    { "id": 2, "name": "Businesses", "count": 2, "color": "purple" }
  ]
}
```

Edit directly or through the admin panel.

---

## 🌐 Deploy

### Render.com (Free)
[See DEPLOY.md](./DEPLOY.md#option-1-rendercom-free-tier)

### Railway.app
[See DEPLOY.md](./DEPLOY.md#option-2-railwayapp)

### Heroku, VPS, Self-hosted
[See DEPLOY.md](./DEPLOY.md#deployment-options)

---

## 🔐 Security

- Admin token required to edit (default: `changeme`)
- Public view is read-only
- Use HTTPS in production
- Change `ADMIN_TOKEN` env var before deploying
- Backup `data.json` to Git

---

## 📝 API

All modify operations require `adminToken` in request body.

| Method | Endpoint | Action |
|--------|----------|--------|
| GET | `/api/data` | Get all data |
| POST | `/api/contact` | Update contact (admin only) |
| GET | `/api/categories` | Get categories |
| POST | `/api/categories` | Add category (admin only) |
| PUT | `/api/categories/:id` | Update category (admin only) |
| DELETE | `/api/categories/:id` | Delete category (admin only) |

---

## 🛠️ Development

### Run locally with hot reload

Use `nodemon`:
```bash
npm install -g nodemon
nodemon server.js
```

### Edit contact/categories directly

Stop server → Edit `data.json` → Restart

### Customize

Add fields to `defaultData` in `server.js`, then update form in `public/index.html`.

---

## 🤔 FAQ

**Q: How do I change the admin token?**
A: Set `ADMIN_TOKEN` environment variable before starting the app.

**Q: Can I backup my data?**
A: Yes, `data.json` is all you need. Add it to Git.

**Q: Does this need a database?**
A: No, it uses a simple JSON file.

**Q: Can I self-host?**
A: Yes, see DEPLOY.md for VPS/server instructions.

**Q: Can I add custom fields?**
A: Yes, edit `server.js` and `public/index.html` to add more contact fields.

**Q: Why is WhatsApp special?**
A: The vCard includes both `TEL` and `X-WHATSAPP` fields so all apps (especially WhatsApp) recognize it and pre-fill your name correctly.

---

## 📄 License

MIT

---

## 💡 Ideas for Categories

- Projects (count)
- Businesses (count)
- Team Members (count)
- Portfolio Items (count)
- Clients Served (count)
- Social Media Followers (count)
- Articles Published (count)
- Events Hosted (count)
- Or anything custom!

---

Made with ❤️ by Ayaz
