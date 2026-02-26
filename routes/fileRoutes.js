const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/file/:filename', (req, res) => {
  const { filename } = req.params;
  const filepath = path.join(__dirname, '../uploads', filename);
  
  if (!fs.existsSync(filepath)) {
    return res.status(404).json({ error: 'File not found' });
  }
  
  res.sendFile(filepath);
});

module.exports = router;
