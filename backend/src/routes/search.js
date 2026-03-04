const express = require('express');
const searchController = require('../controllers/searchController');

const router = express.Router();

// 고급 검색 API
router.post('/advanced', searchController.advancedSearch);

// 필터 옵션 조회
router.get('/filters', searchController.getFilterOptions);

// 검색 자동완성
router.get('/autocomplete', searchController.autocomplete);

module.exports = router;