require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sequelize } = require('./models');

// Routes
const jobSeekerRoutes = require('./routes/jobSeekers');
const searchRoutes = require('./routes/search');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static('uploads'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: '브이드림 장애인 취업 지원 플랫폼 API',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/job-seekers', jobSeekerRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/upload', uploadRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      message: err.message,
      details: err.errors
    });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      error: 'Duplicate Entry',
      message: '이미 존재하는 데이터입니다.'
    });
  }

  res.status(500).json({
    error: 'Internal Server Error',
    message: '서버 오류가 발생했습니다.'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: '요청한 리소스를 찾을 수 없습니다.'
  });
});

// Database connection and server start
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ 데이터베이스 연결이 성공했습니다.');

    // Sync database (in development only)
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync();
      console.log('✅ 데이터베이스 동기화가 완료되었습니다.');
    }

    app.listen(PORT, () => {
      console.log(`🚀 서버가 포트 ${PORT}에서 실행중입니다.`);
      console.log(`📋 API 문서: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('❌ 서버 시작 중 오류 발생:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🔄 서버를 종료중입니다...');
  try {
    await sequelize.close();
    console.log('✅ 데이터베이스 연결이 종료되었습니다.');
    process.exit(0);
  } catch (error) {
    console.error('❌ 종료 중 오류 발생:', error);
    process.exit(1);
  }
});

startServer();