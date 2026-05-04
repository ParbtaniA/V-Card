const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const DATA_FILE = path.join(__dirname, 'data.json');

// Default data structure
const defaultData = {
  contact: {
    fullName: 'Ayaz',
    title: 'Founder & Builder',
    phone: '+1 (555) 123-4567',
    whatsapp: '+1 (555) 123-4567',
    email1: 'contact@example.com',
    email2: 'business@example.com',
    website: 'https://example.com',
    notes: 'Building digital solutions'
  },
  categories: [
    { id: 1, name: 'Projects', count: 5, color: 'blue' },
    { id: 2, name: 'Businesses', count: 2, color: 'purple' },
    { id: 3, name: 'Users', count: 150, color: 'green' }
  ]
};

// Initialize data file if it doesn't exist
function initializeDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
  }
}

// Read data
function readData() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return defaultData;
  }
}

// Write data
function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
}

// API endpoints

// Get all data
app.get('/api/data', (req, res) => {
  const data = readData();
  res.json(data);
});

// Update contact info
app.post('/api/contact', (req, res) => {
  const { adminToken } = req.body;
  if (!verifyToken(adminToken)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const data = readData();
  data.contact = { ...data.contact, ...req.body.contact };
  
  if (writeData(data)) {
    res.json({ success: true, contact: data.contact });
  } else {
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

// Get categories
app.get('/api/categories', (req, res) => {
  const data = readData();
  res.json(data.categories || []);
});

// Add category
app.post('/api/categories', (req, res) => {
  const { adminToken } = req.body;
  if (!verifyToken(adminToken)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const data = readData();
  const newCategory = {
    id: Math.max(...(data.categories?.map(c => c.id) || [0])) + 1,
    name: req.body.name || 'New Category',
    count: req.body.count || 0,
    color: req.body.color || 'blue'
  };
  
  data.categories = [...(data.categories || []), newCategory];
  
  if (writeData(data)) {
    res.json({ success: true, category: newCategory });
  } else {
    res.status(500).json({ error: 'Failed to add category' });
  }
});

// Update category
app.put('/api/categories/:id', (req, res) => {
  const { adminToken } = req.body;
  if (!verifyToken(adminToken)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const data = readData();
  const categoryIndex = data.categories.findIndex(c => c.id === parseInt(req.params.id));
  
  if (categoryIndex === -1) {
    return res.status(404).json({ error: 'Category not found' });
  }
  
  data.categories[categoryIndex] = {
    ...data.categories[categoryIndex],
    ...req.body,
    id: parseInt(req.params.id)
  };
  
  if (writeData(data)) {
    res.json({ success: true, category: data.categories[categoryIndex] });
  } else {
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// Delete category
app.delete('/api/categories/:id', (req, res) => {
  const { adminToken } = req.query;
  if (!verifyToken(adminToken)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const data = readData();
  data.categories = data.categories.filter(c => c.id !== parseInt(req.params.id));
  
  if (writeData(data)) {
    res.json({ success: true });
  } else {
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

// Simple token verification (set ADMIN_TOKEN env var)
function verifyToken(token) {
  const envToken = process.env.ADMIN_TOKEN || 'changeme';
  return token === envToken;
}

// Initialize and start server
initializeDataFile();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Contact card app running on port ${PORT}`);
  console.log(`Data file: ${DATA_FILE}`);
  console.log(`Set ADMIN_TOKEN environment variable for security`);
});
