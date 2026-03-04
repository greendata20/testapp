const express = require('express');
const jobSeekerController = require('../controllers/jobSeekerController');

const router = express.Router();

// 구직자 목록 조회 (검색, 필터링 포함)
router.get('/', jobSeekerController.getJobSeekers);

// 구직자 상세 조회
router.get('/:id', jobSeekerController.getJobSeekerById);

// 구직자 생성
router.post('/', jobSeekerController.createJobSeeker);

// 구직자 정보 수정
router.put('/:id', jobSeekerController.updateJobSeeker);

// 구직자 삭제
router.delete('/:id', jobSeekerController.deleteJobSeeker);

// 구직자 일괄 생성 (CSV/Excel 업로드)
router.post('/bulk', jobSeekerController.bulkCreateJobSeekers);

// 통계 정보
router.get('/stats/summary', jobSeekerController.getStatistics);

module.exports = router;