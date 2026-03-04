const fs = require('fs');
const csv = require('csv-parser');
const xlsx = require('xlsx');
const { JobSeeker, Address, Disability, Education, WorkExperience, JobPreference, Skill } = require('../models');

const uploadController = {
  // CSV 파일 업로드 및 파싱
  async uploadCsv(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'CSV 파일이 필요합니다.'
        });
      }

      const results = [];
      const errors = [];

      // CSV 파일 읽기
      fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', (row) => {
          try {
            // CSV 데이터를 구직자 객체로 변환
            const jobSeekerData = parseJobSeekerData(row);
            results.push(jobSeekerData);
          } catch (error) {
            errors.push({
              row: results.length + errors.length + 1,
              data: row,
              error: error.message
            });
          }
        })
        .on('end', async () => {
          try {
            // 파일 삭제
            fs.unlinkSync(req.file.path);

            // 데이터베이스에 저장
            const saveResults = await saveJobSeekersToDatabase(results);

            res.json({
              success: true,
              message: `CSV 파일 처리가 완료되었습니다.`,
              data: {
                totalRows: results.length + errors.length,
                successCount: saveResults.successCount,
                errorCount: saveResults.errorCount + errors.length,
                parseErrors: errors,
                saveErrors: saveResults.errors
              }
            });
          } catch (error) {
            console.error('CSV 처리 오류:', error);
            res.status(500).json({
              success: false,
              message: 'CSV 파일 처리 중 오류가 발생했습니다.',
              error: error.message
            });
          }
        })
        .on('error', (error) => {
          // 파일 삭제
          fs.unlinkSync(req.file.path);
          res.status(500).json({
            success: false,
            message: 'CSV 파일을 읽는 중 오류가 발생했습니다.',
            error: error.message
          });
        });
    } catch (error) {
      console.error('CSV 업로드 오류:', error);
      res.status(500).json({
        success: false,
        message: 'CSV 업로드 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // Excel 파일 업로드 및 파싱
  async uploadExcel(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Excel 파일이 필요합니다.'
        });
      }

      // Excel 파일 읽기
      const workbook = xlsx.readFile(req.file.path);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = xlsx.utils.sheet_to_json(worksheet);

      const results = [];
      const errors = [];

      // Excel 데이터 파싱
      jsonData.forEach((row, index) => {
        try {
          const jobSeekerData = parseJobSeekerData(row);
          results.push(jobSeekerData);
        } catch (error) {
          errors.push({
            row: index + 2, // Excel은 1행이 헤더이므로 +2
            data: row,
            error: error.message
          });
        }
      });

      // 파일 삭제
      fs.unlinkSync(req.file.path);

      // 데이터베이스에 저장
      const saveResults = await saveJobSeekersToDatabase(results);

      res.json({
        success: true,
        message: `Excel 파일 처리가 완료되었습니다.`,
        data: {
          totalRows: jsonData.length,
          successCount: saveResults.successCount,
          errorCount: saveResults.errorCount + errors.length,
          parseErrors: errors,
          saveErrors: saveResults.errors
        }
      });
    } catch (error) {
      // 파일이 존재하면 삭제
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      
      console.error('Excel 업로드 오류:', error);
      res.status(500).json({
        success: false,
        message: 'Excel 파일 처리 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  },

  // 구글 스프레드시트 연동
  async importFromGoogleSheet(req, res) {
    try {
      const { spreadsheetUrl, range } = req.body;

      if (!spreadsheetUrl) {
        return res.status(400).json({
          success: false,
          message: '구글 스프레드시트 URL이 필요합니다.'
        });
      }

      // 구글 스프레드시트 ID 추출
      const spreadsheetId = extractSpreadsheetId(spreadsheetUrl);
      
      if (!spreadsheetId) {
        return res.status(400).json({
          success: false,
          message: '유효한 구글 스프레드시트 URL이 아닙니다.'
        });
      }

      // TODO: Google Sheets API 연동 구현
      // 현재는 샘플 응답 반환
      res.json({
        success: true,
        message: '구글 스프레드시트 연동 기능은 개발 중입니다.',
        data: {
          spreadsheetId,
          range: range || 'A:Z',
          status: 'pending'
        }
      });
    } catch (error) {
      console.error('구글 시트 연동 오류:', error);
      res.status(500).json({
        success: false,
        message: '구글 스프레드시트 연동 중 오류가 발생했습니다.',
        error: error.message
      });
    }
  }
};

// 구직자 데이터 파싱 함수
function parseJobSeekerData(row) {
  // CSV/Excel 컬럼명을 데이터베이스 필드명으로 매핑
  const fieldMapping = {
    '이름': 'name',
    '성별': 'gender',
    '생년월일': 'birthDate',
    '전화번호': 'phone',
    '이메일': 'email',
    '시도': 'province',
    '시군구': 'city',
    '동읍면': 'district',
    '상세주소': 'detailAddress',
    '장애유형': 'disabilityType',
    '장애등급': 'disabilityGrade',
    '장애정도': 'disabilityLevel',
    '최종학력': 'educationLevel',
    '전공': 'major',
    '회사명': 'companyName',
    '직책': 'position',
    '업종': 'industry',
    '고용형태': 'employmentType',
    '희망업종': 'preferredIndustry',
    '희망근무형태': 'workType',
    '희망급여최소': 'preferredSalaryMin',
    '희망급여최대': 'preferredSalaryMax',
    '재택근무가능': 'remoteWorkPossible',
    '보유기술': 'skillName',
    '기술수준': 'skillLevel',
    '자격증명': 'certificationName'
  };

  // 기본 구직자 정보
  const jobSeeker = {
    name: row[fieldMapping['이름']] || row['이름'],
    gender: row[fieldMapping['성별']] || row['성별'],
    birthDate: parseDateField(row[fieldMapping['생년월일']] || row['생년월일']),
    phone: row[fieldMapping['전화번호']] || row['전화번호'],
    email: row[fieldMapping['이메일']] || row['이메일']
  };

  // 주소 정보
  const address = {
    province: row[fieldMapping['시도']] || row['시도'],
    city: row[fieldMapping['시군구']] || row['시군구'],
    district: row[fieldMapping['동읍면']] || row['동읍면'],
    detailAddress: row[fieldMapping['상세주소']] || row['상세주소']
  };

  // 장애 정보
  const disability = {
    disabilityType: row[fieldMapping['장애유형']] || row['장애유형'],
    disabilityGrade: row[fieldMapping['장애등급']] || row['장애등급'],
    disabilityLevel: row[fieldMapping['장애정도']] || row['장애정도']
  };

  // 학력 정보
  const education = {
    educationLevel: row[fieldMapping['최종학력']] || row['최종학력'],
    major: row[fieldMapping['전공']] || row['전공']
  };

  // 경력 정보
  const workExperience = {
    companyName: row[fieldMapping['회사명']] || row['회사명'],
    position: row[fieldMapping['직책']] || row['직책'],
    industry: row[fieldMapping['업종']] || row['업종'],
    employmentType: row[fieldMapping['고용형태']] || row['고용형태']
  };

  // 희망 근무조건
  const jobPreference = {
    preferredIndustry: row[fieldMapping['희망업종']] || row['희망업종'],
    workType: row[fieldMapping['희망근무형태']] || row['희망근무형태'],
    preferredSalaryMin: parseIntField(row[fieldMapping['희망급여최소']] || row['희망급여최소']),
    preferredSalaryMax: parseIntField(row[fieldMapping['희망급여최대']] || row['희망급여최대']),
    remoteWorkPossible: parseBooleanField(row[fieldMapping['재택근무가능']] || row['재택근무가능'])
  };

  // 보유 기술
  const skill = {
    skillName: row[fieldMapping['보유기술']] || row['보유기술'],
    skillLevel: row[fieldMapping['기술수준']] || row['기술수준'],
    skillType: '기술스킬',
    certificationName: row[fieldMapping['자격증명']] || row['자격증명']
  };

  return {
    jobSeeker: cleanObject(jobSeeker),
    address: cleanObject(address),
    disability: cleanObject(disability),
    education: cleanObject(education),
    workExperience: cleanObject(workExperience),
    jobPreference: cleanObject(jobPreference),
    skill: cleanObject(skill)
  };
}

// 데이터베이스에 구직자 데이터 저장
async function saveJobSeekersToDatabase(jobSeekersData) {
  const successResults = [];
  const errors = [];

  for (let i = 0; i < jobSeekersData.length; i++) {
    try {
      await JobSeeker.sequelize.transaction(async (t) => {
        const data = jobSeekersData[i];
        
        // 구직자 기본 정보 생성
        const jobSeeker = await JobSeeker.create(data.jobSeeker, { transaction: t });

        // 관련 정보들 생성 (데이터가 있는 경우에만)
        if (hasValidData(data.address)) {
          await Address.create({ ...data.address, jobSeekerId: jobSeeker.id }, { transaction: t });
        }

        if (hasValidData(data.disability)) {
          await Disability.create({ ...data.disability, jobSeekerId: jobSeeker.id }, { transaction: t });
        }

        if (hasValidData(data.education)) {
          await Education.create({ ...data.education, jobSeekerId: jobSeeker.id }, { transaction: t });
        }

        if (hasValidData(data.workExperience)) {
          await WorkExperience.create({ ...data.workExperience, jobSeekerId: jobSeeker.id }, { transaction: t });
        }

        if (hasValidData(data.jobPreference)) {
          await JobPreference.create({ ...data.jobPreference, jobSeekerId: jobSeeker.id }, { transaction: t });
        }

        if (hasValidData(data.skill)) {
          await Skill.create({ ...data.skill, jobSeekerId: jobSeeker.id }, { transaction: t });
        }

        successResults.push(jobSeeker.id);
      });
    } catch (error) {
      errors.push({
        row: i + 1,
        data: jobSeekersData[i],
        error: error.message
      });
    }
  }

  return {
    successCount: successResults.length,
    errorCount: errors.length,
    errors
  };
}

// 유틸리티 함수들
function parseDateField(value) {
  if (!value) return null;
  
  // 다양한 날짜 형식 처리
  const dateFormats = [
    /^\d{4}-\d{2}-\d{2}$/,  // YYYY-MM-DD
    /^\d{4}\/\d{2}\/\d{2}$/,  // YYYY/MM/DD
    /^\d{4}\.\d{2}\.\d{2}$/,  // YYYY.MM.DD
  ];

  const dateStr = String(value).trim();
  
  for (const format of dateFormats) {
    if (format.test(dateStr)) {
      const date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        return date.toISOString().split('T')[0]; // YYYY-MM-DD 형식으로 반환
      }
    }
  }

  return null;
}

function parseIntField(value) {
  if (!value) return null;
  const parsed = parseInt(String(value).replace(/[^\d]/g, ''));
  return isNaN(parsed) ? null : parsed;
}

function parseBooleanField(value) {
  if (!value) return null;
  const str = String(value).toLowerCase().trim();
  return ['true', 'yes', 'y', '예', '가능', 'o'].includes(str);
}

function cleanObject(obj) {
  const cleaned = {};
  Object.keys(obj).forEach(key => {
    if (obj[key] !== null && obj[key] !== undefined && obj[key] !== '') {
      cleaned[key] = obj[key];
    }
  });
  return Object.keys(cleaned).length > 0 ? cleaned : null;
}

function hasValidData(obj) {
  return obj && Object.keys(obj).length > 0;
}

function extractSpreadsheetId(url) {
  const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match ? match[1] : null;
}

module.exports = uploadController;