const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const facilityRoutes = require('./routes/facilities');
const reportRoutes = require('./routes/reports');
const qualityMetricRoutes = require('./routes/quality');

require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/facilities', facilityRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/quality-metrics', qualityMetricRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Health Report System is running' });
});

const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
    
    // Sync models with database (remove force: true in production)
    await sequelize.sync({ force: false });
    console.log('Database synced');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});