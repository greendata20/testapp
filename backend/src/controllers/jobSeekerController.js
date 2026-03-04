const { Op } = require('sequelize');
const { JobSeeker, Address, Disability, Education, WorkExperience, JobPreference, Skill } = require('../models');

const jobSeekerController = {
  // 구직자 목록 조회 (검색, 필터링, 페이징)
  async getJobSeekers(req, res) {
    try {
      const {
        page = 1,
        limit = 20,
        search,
        gender,
        ageMin,
        ageMax,
        province,
        city,
        disabilityType,
        disabilityLevel,
        educationLevel,
        workType,
        sortBy = 'created_at',
        sortOrder = 'DESC'
      } = req.query;

      const offset = (page - 1) * limit;
      const whereClause = { isActive: true };
      const includeClause = [
        { model: Address, as: 'address' },
        { model: Disability, as: 'disability' },
        { model: Education, as: 'educations' },
        { model: WorkExperience, as: 'workExperiences' },
        { model: JobPreference, as: 'jobPreference' },
        { model: Skill, as: 'skills' }
      ];

      // 이름 검색
      if (search) {
        whereClause.name = { [Op.iLike]: `%${search}%` };
      }

      // 성별 필터
      if (gender) {
        whereClause.gender = gender;
      }

      // 나이 필터 (생년월일 기준)
      if (ageMin || ageMax) {
        const currentYear = new Date().getFullYear();
        if (ageMin) {
          const maxBirthYear = currentYear - parseInt(ageMin);
          whereClause.birthDate = { [Op.lte]: `${maxBirthYear}-12-31` };
        }
        if (ageMax) {
          const minBirthYear = currentYear - parseInt(ageMax);
          whereClause.birthDate = {
            ...whereClause.birthDate,
            [Op.gte]: `${minBirthYear}-01-01`
          };
        }
      }

      // 지역 필터
      if (province || city) {
        const addressWhere = {};
        if (province) addressWhere.province = province;
        if (city) addressWhere.city = city;
        
        includeClause[0].where = addressWhere;
        includeClause[0].required = true;
      }

      // 장애 정보 필터
      if (disabilityType || disabilityLevel) {
        const disabilityWhere = {};
        if (disabilityType) disabilityWhere.disabilityType = disabilityType;
        if (disabilityLevel) disabilityWhere.disabilityLevel = disabilityLevel;
        
        includeClause[1].where = disabilityWhere;
        includeClause[1].required = true;
      }

      // 학력 필터
      if (educationLevel) {
        includeClause[2].where = { educationLevel };
        includeClause[2].required = true;
      }

      // 희망 근무형태 필터
      if (workType) {
        includeClause[4].where = { workType };
        includeClause[4].required = true;
      }

      const { count, rows } = await JobSeeker.findAndCountAll({
        where: whereClause,
        include: includeClause,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [[sortBy, sortOrder.toUpperCase()]],
        distinct: true
      });

      // 나이 정보 추가
      const jobSeekersWithAge = rows.map(jobSeeker => {
        const data = jobSeeker.toJSON();
        data.age = jobSeeker.getAge();
        data.ageGroup = jobSeeker.getAgeGroup();
        return data;
      });

      res.json({
        success: true,
        data: {
          jobSeekers: jobSeekersWithAge,
          pagination: {
            total: count,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(count / limit)
          }
        }
      });
    } catch (error) {
      console.error('구직자 목록 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '구직자 목록을 조회하는 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 구직자 상세 조회
  async getJobSeekerById(req, res) {
    try {
      const { id } = req.params;

      const jobSeeker = await JobSeeker.findByPk(id, {
        include: [
          { model: Address, as: 'address' },
          { model: Disability, as: 'disability' },
          { model: Education, as: 'educations' },
          { model: WorkExperience, as: 'workExperiences' },
          { model: JobPreference, as: 'jobPreference' },
          { model: Skill, as: 'skills' }
        ]
      });

      if (!jobSeeker) {
        return res.status(404).json({
          success: false,
          message: '해당 구직자를 찾을 수 없습니다.'
        });
      }

      const data = jobSeeker.toJSON();
      data.age = jobSeeker.getAge();
      data.ageGroup = jobSeeker.getAgeGroup();

      res.json({
        success: true,
        data: data
      });
    } catch (error) {
      console.error('구직자 상세 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '구직자 정보를 조회하는 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 구직자 생성
  async createJobSeeker(req, res) {
    try {
      const { 
        jobSeeker, 
        address, 
        disability, 
        educations = [], 
        workExperiences = [], 
        jobPreference, 
        skills = [] 
      } = req.body;

      // 트랜잭션 사용하여 일관성 보장
      const result = await JobSeeker.sequelize.transaction(async (t) => {
        // 구직자 기본 정보 생성
        const newJobSeeker = await JobSeeker.create(jobSeeker, { transaction: t });

        // 관련 정보들 생성
        if (address) {
          await Address.create({ ...address, jobSeekerId: newJobSeeker.id }, { transaction: t });
        }

        if (disability) {
          await Disability.create({ ...disability, jobSeekerId: newJobSeeker.id }, { transaction: t });
        }

        if (educations.length > 0) {
          await Education.bulkCreate(
            educations.map(edu => ({ ...edu, jobSeekerId: newJobSeeker.id })),
            { transaction: t }
          );
        }

        if (workExperiences.length > 0) {
          await WorkExperience.bulkCreate(
            workExperiences.map(exp => ({ ...exp, jobSeekerId: newJobSeeker.id })),
            { transaction: t }
          );
        }

        if (jobPreference) {
          await JobPreference.create({ ...jobPreference, jobSeekerId: newJobSeeker.id }, { transaction: t });
        }

        if (skills.length > 0) {
          await Skill.bulkCreate(
            skills.map(skill => ({ ...skill, jobSeekerId: newJobSeeker.id })),
            { transaction: t }
          );
        }

        return newJobSeeker;
      });

      res.status(201).json({
        success: true,
        message: '구직자가 성공적으로 등록되었습니다.',
        data: { id: result.id }
      });
    } catch (error) {
      console.error('구직자 생성 오류:', error);
      res.status(400).json({
        success: false,
        message: '구직자 등록 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 구직자 정보 수정
  async updateJobSeeker(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const jobSeeker = await JobSeeker.findByPk(id);
      
      if (!jobSeeker) {
        return res.status(404).json({
          success: false,
          message: '해당 구직자를 찾을 수 없습니다.'
        });
      }

      await jobSeeker.update(updateData);

      res.json({
        success: true,
        message: '구직자 정보가 성공적으로 수정되었습니다.'
      });
    } catch (error) {
      console.error('구직자 수정 오류:', error);
      res.status(400).json({
        success: false,
        message: '구직자 정보 수정 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 구직자 삭제 (소프트 삭제)
  async deleteJobSeeker(req, res) {
    try {
      const { id } = req.params;

      const jobSeeker = await JobSeeker.findByPk(id);
      
      if (!jobSeeker) {
        return res.status(404).json({
          success: false,
          message: '해당 구직자를 찾을 수 없습니다.'
        });
      }

      await jobSeeker.update({ isActive: false });

      res.json({
        success: true,
        message: '구직자가 성공적으로 삭제되었습니다.'
      });
    } catch (error) {
      console.error('구직자 삭제 오류:', error);
      res.status(500).json({
        success: false,
        message: '구직자 삭제 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 통계 정보 조회
  async getStatistics(req, res) {
    try {
      const totalCount = await JobSeeker.count({ where: { isActive: true } });
      
      const genderStats = await JobSeeker.findAll({
        attributes: [
          'gender',
          [JobSeeker.sequelize.fn('COUNT', JobSeeker.sequelize.col('gender')), 'count']
        ],
        where: { isActive: true },
        group: ['gender'],
        raw: true
      });

      const disabilityStats = await Disability.findAll({
        attributes: [
          'disabilityLevel',
          [JobSeeker.sequelize.fn('COUNT', JobSeeker.sequelize.col('disabilityLevel')), 'count']
        ],
        include: [{
          model: JobSeeker,
          as: 'jobSeeker',
          where: { isActive: true },
          attributes: []
        }],
        group: ['disabilityLevel'],
        raw: true
      });

      const locationStats = await Address.findAll({
        attributes: [
          'province',
          [JobSeeker.sequelize.fn('COUNT', JobSeeker.sequelize.col('province')), 'count']
        ],
        include: [{
          model: JobSeeker,
          as: 'jobSeeker',
          where: { isActive: true },
          attributes: []
        }],
        group: ['province'],
        raw: true
      });

      res.json({
        success: true,
        data: {
          total: totalCount,
          genderDistribution: genderStats,
          disabilityLevelDistribution: disabilityStats,
          locationDistribution: locationStats
        }
      });
    } catch (error) {
      console.error('통계 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '통계 정보를 조회하는 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 일괄 생성 (CSV/Excel 업로드)
  async bulkCreateJobSeekers(req, res) {
    try {
      const { jobSeekers } = req.body;

      if (!Array.isArray(jobSeekers) || jobSeekers.length === 0) {
        return res.status(400).json({
          success: false,
          message: '유효한 구직자 데이터가 필요합니다.'
        });
      }

      const results = await JobSeeker.sequelize.transaction(async (t) => {
        const createdJobSeekers = [];
        const errors = [];

        for (let i = 0; i < jobSeekers.length; i++) {
          try {
            const jobSeeker = await JobSeeker.create(jobSeekers[i], { transaction: t });
            createdJobSeekers.push(jobSeeker);
          } catch (error) {
            errors.push({
              row: i + 1,
              data: jobSeekers[i],
              error: error.message
            });
          }
        }

        return { createdJobSeekers, errors };
      });

      res.json({
        success: true,
        message: `${results.createdJobSeekers.length}명의 구직자가 성공적으로 등록되었습니다.`,
        data: {
          successCount: results.createdJobSeekers.length,
          errorCount: results.errors.length,
          errors: results.errors
        }
      });
    } catch (error) {
      console.error('일괄 생성 오류:', error);
      res.status(500).json({
        success: false,
        message: '일괄 등록 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  }
};

module.exports = jobSeekerController;