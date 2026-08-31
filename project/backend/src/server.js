require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const statsRoutes = require('./routes/statsRoutes');
const insightRoutes = require('./routes/insightRoutes');
const healthScoreRoutes = require('./routes/healthScoreRoutes');

// --- 7-page platform suite (added on top of the original app, same style) ---
const dashboardRoutes = require('./routes/dashboardRoutes');
const deepDiveRoutes = require('./routes/deepDiveRoutes');
const leetcodeDiagnosticsRoutes = require('./routes/leetcodeDiagnosticsRoutes');
const linkedinAuditRoutes = require('./routes/linkedinAuditRoutes');
const jobsRoutes = require('./routes/jobsRoutes');
const integrationsRoutes = require('./routes/integrationsRoutes');
const syncRoutes = require('./routes/syncRoutes');

const app = express();

app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'DevInsight AI API' }));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/insights', insightRoutes);
app.use('/api/health-score', healthScoreRoutes);

app.use('/api/dashboard', dashboardRoutes);
app.use('/api/deep-dive', deepDiveRoutes);
app.use('/api/leetcode-diagnostics', leetcodeDiagnosticsRoutes);
app.use('/api/linkedin-audit', linkedinAuditRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/integrations', integrationsRoutes);
app.use('/api/sync', syncRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`DevInsight AI API running on port ${PORT}`));
});

module.exports = app;
