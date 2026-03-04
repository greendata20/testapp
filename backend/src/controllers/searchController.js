const { Op } = require('sequelize');
const { JobSeeker, Address, Disability, Education, WorkExperience, JobPreference, Skill } = require('../models');

const searchController = {
  // 고급 검색
  async advancedSearch(req, res) {
    try {
      const {
        // 기본 검색
        name,
        email,
        phone,
        
        // 인구통계학적 정보
        gender,
        ageMin,
        ageMax,
        
        // 지역 정보
        province,
        city,
        district,
        
        // 장애 정보
        disabilityType,
        disabilityGrade,
        disabilityLevel,
        
        // 학력 정보
        educationLevel,
        major,
        
        // 경력 정보
        industry,
        employmentType,
        hasWorkExperience,
        
        // 희망 근무조건
        preferredIndustry,
        workType,
        remoteWorkPossible,
        salaryMin,
        salaryMax,
        
        // 보유 기술/자격증
        skillType,
        skillName,
        
        // 페이지네이션 및 정렬
        page = 1,
        limit = 20,
        sortBy = 'created_at',
        sortOrder = 'DESC'
      } = req.body;

      const offset = (page - 1) * limit;
      let whereClause = { isActive: true };
      const includeClause = [];

      // 기본 정보 검색
      if (name) {
        whereClause.name = { [Op.iLike]: `%${name}%` };
      }
      if (email) {
        whereClause.email = { [Op.iLike]: `%${email}%` };
      }
      if (phone) {
        whereClause.phone = { [Op.iLike]: `%${phone}%` };
      }
      if (gender) {
        whereClause.gender = gender;
      }

      // 나이 필터
      if (ageMin || ageMax) {
        const currentYear = new Date().getFullYear();
        const birthDateClause = {};
        
        if (ageMin) {
          const maxBirthYear = currentYear - parseInt(ageMin);
          birthDateClause[Op.lte] = `${maxBirthYear}-12-31`;
        }
        if (ageMax) {
          const minBirthYear = currentYear - parseInt(ageMax);
          birthDateClause[Op.gte] = `${minBirthYear}-01-01`;
        }
        
        whereClause.birthDate = birthDateClause;
      }

      // 주소 정보 필터
      if (province || city || district) {
        const addressInclude = {
          model: Address,
          as: 'address',
          where: {},
          required: true
        };

        if (province) addressInclude.where.province = province;
        if (city) addressInclude.where.city = city;
        if (district) addressInclude.where.district = district;

        includeClause.push(addressInclude);
      } else {
        includeClause.push({ model: Address, as: 'address' });
      }

      // 장애 정보 필터
      if (disabilityType || disabilityGrade || disabilityLevel) {
        const disabilityInclude = {
          model: Disability,
          as: 'disability',
          where: {},
          required: true
        };

        if (disabilityType) disabilityInclude.where.disabilityType = disabilityType;
        if (disabilityGrade) disabilityInclude.where.disabilityGrade = disabilityGrade;
        if (disabilityLevel) disabilityInclude.where.disabilityLevel = disabilityLevel;

        includeClause.push(disabilityInclude);
      } else {
        includeClause.push({ model: Disability, as: 'disability' });
      }

      // 학력 정보 필터
      if (educationLevel || major) {
        const educationInclude = {
          model: Education,
          as: 'educations',
          where: {},
          required: true
        };

        if (educationLevel) educationInclude.where.educationLevel = educationLevel;
        if (major) educationInclude.where.major = { [Op.iLike]: `%${major}%` };

        includeClause.push(educationInclude);
      } else {
        includeClause.push({ model: Education, as: 'educations' });
      }

      // 경력 정보 필터
      if (industry || employmentType || hasWorkExperience !== undefined) {
        const workExperienceInclude = {
          model: WorkExperience,
          as: 'workExperiences',
          where: {},
          required: hasWorkExperience === true || industry || employmentType
        };

        if (industry) workExperienceInclude.where.industry = { [Op.iLike]: `%${industry}%` };
        if (employmentType) workExperienceInclude.where.employmentType = employmentType;

        includeClause.push(workExperienceInclude);
      } else {
        includeClause.push({ model: WorkExperience, as: 'workExperiences' });
      }

      // 희망 근무조건 필터
      if (preferredIndustry || workType || remoteWorkPossible !== undefined || salaryMin || salaryMax) {
        const jobPreferenceInclude = {
          model: JobPreference,
          as: 'jobPreference',
          where: {},
          required: true
        };

        if (preferredIndustry) {
          jobPreferenceInclude.where.preferredIndustry = { [Op.iLike]: `%${preferredIndustry}%` };
        }
        if (workType) jobPreferenceInclude.where.workType = workType;
        if (remoteWorkPossible !== undefined) {
          jobPreferenceInclude.where.remoteWorkPossible = remoteWorkPossible;
        }
        
        if (salaryMin || salaryMax) {
          const salaryClause = {};
          if (salaryMin) salaryClause[Op.gte] = parseInt(salaryMin);
          if (salaryMax) salaryClause[Op.lte] = parseInt(salaryMax);
          
          jobPreferenceInclude.where[Op.or] = [
            { preferredSalaryMin: salaryClause },
            { preferredSalaryMax: salaryClause }
          ];
        }

        includeClause.push(jobPreferenceInclude);
      } else {
        includeClause.push({ model: JobPreference, as: 'jobPreference' });
      }

      // 보유 기술/자격증 필터
      if (skillType || skillName) {
        const skillInclude = {
          model: Skill,
          as: 'skills',
          where: {},
          required: true
        };

        if (skillType) skillInclude.where.skillType = skillType;
        if (skillName) skillInclude.where.skillName = { [Op.iLike]: `%${skillName}%` };

        includeClause.push(skillInclude);
      } else {
        includeClause.push({ model: Skill, as: 'skills' });
      }

      // 데이터 조회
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
          },
          searchCriteria: req.body
        }
      });
    } catch (error) {
      console.error('고급 검색 오류:', error);
      res.status(500).json({
        success: false,
        message: '검색 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 필터 옵션 조회
  async getFilterOptions(req, res) {
    try {
      // 지역 정보
      const provinces = await Address.findAll({
        attributes: [[Address.sequelize.fn('DISTINCT', Address.sequelize.col('province')), 'province']],
        where: { province: { [Op.ne]: null } },
        raw: true
      });

      const cities = await Address.findAll({
        attributes: [
          'province',
          [Address.sequelize.fn('DISTINCT', Address.sequelize.col('city')), 'city']
        ],
        where: { 
          city: { [Op.ne]: null },
          province: { [Op.ne]: null }
        },
        raw: true
      });

      // 장애 유형
      const disabilityTypes = await Disability.findAll({
        attributes: [[Disability.sequelize.fn('DISTINCT', Disability.sequelize.col('disability_type')), 'disabilityType']],
        where: { disabilityType: { [Op.ne]: null } },
        raw: true
      });

      // 학력
      const educationLevels = await Education.findAll({
        attributes: [[Education.sequelize.fn('DISTINCT', Education.sequelize.col('education_level')), 'educationLevel']],
        where: { educationLevel: { [Op.ne]: null } },
        raw: true
      });

      // 전공
      const majors = await Education.findAll({
        attributes: [[Education.sequelize.fn('DISTINCT', Education.sequelize.col('major')), 'major']],
        where: { major: { [Op.ne]: null } },
        raw: true
      });

      // 업종
      const industries = await WorkExperience.findAll({
        attributes: [[WorkExperience.sequelize.fn('DISTINCT', WorkExperience.sequelize.col('industry')), 'industry']],
        where: { industry: { [Op.ne]: null } },
        raw: true
      });

      // 보유 기술
      const skills = await Skill.findAll({
        attributes: [
          [Skill.sequelize.fn('DISTINCT', Skill.sequelize.col('skill_name')), 'skillName'],
          'skillType'
        ],
        where: { skillName: { [Op.ne]: null } },
        raw: true
      });

      res.json({
        success: true,
        data: {
          provinces: provinces.map(p => p.province).filter(Boolean),
          cities: cities.reduce((acc, curr) => {
            if (!acc[curr.province]) acc[curr.province] = [];
            if (curr.city && !acc[curr.province].includes(curr.city)) {
              acc[curr.province].push(curr.city);
            }
            return acc;
          }, {}),
          disabilityTypes: disabilityTypes.map(d => d.disabilityType).filter(Boolean),
          educationLevels: educationLevels.map(e => e.educationLevel).filter(Boolean),
          majors: majors.map(m => m.major).filter(Boolean),
          industries: industries.map(i => i.industry).filter(Boolean),
          skills: skills.filter(s => s.skillName)
        }
      });
    } catch (error) {
      console.error('필터 옵션 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '필터 옵션을 조회하는 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 자동완성
  async autocomplete(req, res) {
    try {
      const { field, query, limit = 10 } = req.query;

      if (!field || !query) {
        return res.status(400).json({
          success: false,
          message: 'field와 query 파라미터가 필요합니다.'
        });
      }

      let results = [];

      switch (field) {
        case 'name':
          results = await JobSeeker.findAll({
            attributes: ['name'],
            where: {
              name: { [Op.iLike]: `%${query}%` },
              isActive: true
            },
            limit: parseInt(limit),
            raw: true
          });
          results = [...new Set(results.map(r => r.name))];
          break;

        case 'company':
          results = await WorkExperience.findAll({
            attributes: ['companyName'],
            where: {
              companyName: { [Op.iLike]: `%${query}%` }
            },
            limit: parseInt(limit),
            raw: true
          });
          results = [...new Set(results.map(r => r.companyName).filter(Boolean))];
          break;

        case 'skill':
          results = await Skill.findAll({
            attributes: ['skillName'],
            where: {
              skillName: { [Op.iLike]: `%${query}%` }
            },
            limit: parseInt(limit),
            raw: true
          });
          results = [...new Set(results.map(r => r.skillName).filter(Boolean))];
          break;

        case 'school':
          results = await Education.findAll({
            attributes: ['schoolName'],
            where: {
              schoolName: { [Op.iLike]: `%${query}%` }
            },
            limit: parseInt(limit),
            raw: true
          });
          results = [...new Set(results.map(r => r.schoolName).filter(Boolean))];
          break;

        default:
          return res.status(400).json({
            success: false,
            message: '지원하지 않는 필드입니다.'
          });
      }

      res.json({
        success: true,
        data: results
      });
    } catch (error) {
      console.error('자동완성 오류:', error);
      res.status(500).json({
        success: false,
        message: '자동완성 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  }
};

module.exports = searchController;