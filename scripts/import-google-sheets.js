#!/usr/bin/env node

/**
 * 구글 스프레드시트 데이터 마이그레이션 스크립트
 * 
 * 사용법:
 * 1. 구글 스프레드시트를 CSV로 다운로드
 * 2. node scripts/import-google-sheets.js [CSV파일경로]
 * 
 * 또는 공개 구글 시트 URL 직접 사용:
 * node scripts/import-google-sheets.js [구글시트URL]
 */

const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const https = require('https');

// 데이터베이스 연결
const { sequelize } = require('../backend/src/config/database');
const JobSeeker = require('../backend/src/models/JobSeeker');
const Address = require('../backend/src/models/Address');
const Disability = require('../backend/src/models/Disability');
const Education = require('../backend/src/models/Education');
const JobPreference = require('../backend/src/models/JobPreference');
const Skill = require('../backend/src/models/Skill');

// 한글 필드명 매핑
const FIELD_MAPPING = {
  '이름': 'name',
  '성명': 'name',
  '생년월일': 'birthDate',
  '출생일': 'birthDate',
  '성별': 'gender',
  '전화번호': 'phone',
  '연락처': 'phone',
  '핸드폰': 'phone',
  '이메일': 'email',
  'E-mail': 'email',
  '메일': 'email',
  '주소': 'fullAddress',
  '거주지': 'fullAddress',
  '시도': 'province',
  '시/도': 'province',
  '시군구': 'city',
  '시/군/구': 'city',
  '동': 'district',
  '동/읍/면': 'district',
  '상세주소': 'detailAddress',
  '우편번호': 'postalCode',
  '장애유형': 'disabilityType',
  '장애종류': 'disabilityType',
  '장애등급': 'disabilityGrade',
  '장애정도': 'disabilityLevel',
  '중증/경증': 'disabilityLevel',
  '등록일': 'registrationDate',
  '학력': 'educationLevel',
  '최종학력': 'educationLevel',
  '학교명': 'schoolName',
  '전공': 'major',
  '졸업상태': 'graduationStatus',
  '졸업일': 'graduationDate',
  '희망업종': 'preferredIndustry',
  '희망직종': 'preferredPosition',
  '고용형태': 'employmentType',
  '근무형태': 'workType',
  '희망급여': 'preferredSalary',
  '최소급여': 'preferredSalaryMin',
  '최대급여': 'preferredSalaryMax',
  '재택근무': 'remoteWorkPossible',
  '보유기술': 'skills',
  '자격증': 'certifications',
  '특기사항': 'notes',
  '비고': 'notes'
};

// 구글 시트 URL에서 CSV URL 생성
function getGoogleSheetsCsvUrl(url) {
  // 구글 시트 URL 패턴: https://docs.google.com/spreadsheets/d/[ID]/edit#gid=[GID]
  const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match) {
    const sheetId = match[1];
    return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;
  }
  return null;
}

// 구글 시트에서 CSV 다운로드
function downloadGoogleSheet(url) {
  return new Promise((resolve, reject) => {
    const csvUrl = getGoogleSheetsCsvUrl(url);
    if (!csvUrl) {
      reject(new Error('올바른 구글 스프레드시트 URL이 아닙니다.'));
      return;
    }

    console.log('📥 구글 스프레드시트에서 데이터를 다운로드 중...');
    console.log(`URL: ${csvUrl}`);

    https.get(csvUrl, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(\`다운로드 실패: \${response.statusCode}\`));
        return;
      }

      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => {
        const tempFile = path.join(__dirname, 'temp_sheets.csv');
        fs.writeFileSync(tempFile, data);
        resolve(tempFile);
      });
    }).on('error', reject);
  });
}

// 주소 파싱 (전체 주소에서 시/도, 시/군/구 추출)
function parseAddress(fullAddress) {
  if (!fullAddress) return {};

  const provinces = [
    '서울특별시', '서울시', '서울',
    '부산광역시', '부산시', '부산',
    '대구광역시', '대구시', '대구',
    '인천광역시', '인천시', '인천',
    '광주광역시', '광주시', '광주',
    '대전광역시', '대전시', '대전',
    '울산광역시', '울산시', '울산',
    '경기도', '경기',
    '강원도', '강원',
    '충청북도', '충북',
    '충청남도', '충남',
    '전라북도', '전북',
    '전라남도', '전남',
    '경상북도', '경북',
    '경상남도', '경남',
    '제주특별자치도', '제주도', '제주',
    '세종특별자치시', '세종시', '세종'
  ];

  let province = '';
  let city = '';
  let district = '';

  // 시/도 찾기
  for (const p of provinces) {
    if (fullAddress.includes(p)) {
      province = p.includes('특별시') || p.includes('광역시') || p.includes('도') ? p : p + '도';
      break;
    }
  }

  // 나머지 주소에서 시/군/구 추출
  const remaining = fullAddress.replace(province, '').trim();
  const addressParts = remaining.split(' ').filter(part => part.length > 0);
  
  if (addressParts.length > 0) {
    city = addressParts[0];
  }
  if (addressParts.length > 1) {
    district = addressParts[1];
  }

  return { province, city, district };
}

// 데이터 정규화
function normalizeData(row) {
  const normalized = {};
  
  // 필드명 매핑
  Object.keys(row).forEach(key => {
    const mappedKey = FIELD_MAPPING[key.trim()] || key.trim();
    normalized[mappedKey] = row[key]?.toString().trim() || null;
  });

  // 생년월일 정규화 (여러 형식 지원)
  if (normalized.birthDate) {
    const date = normalized.birthDate.replace(/[년월일]/g, '-').replace(/--+/g, '-').replace(/-$/, '');
    if (date.match(/^\d{4}-\d{1,2}-\d{1,2}$/)) {
      normalized.birthDate = date;
    } else if (date.match(/^\d{6}$/)) {
      // YYMMDD 형식
      const year = parseInt(date.substr(0, 2));
      const fullYear = year > 50 ? 1900 + year : 2000 + year;
      normalized.birthDate = \`\${fullYear}-\${date.substr(2, 2)}-\${date.substr(4, 2)}\`;
    }
  }

  // 성별 정규화
  if (normalized.gender) {
    if (normalized.gender.includes('남') || normalized.gender === 'M') {
      normalized.gender = '남성';
    } else if (normalized.gender.includes('여') || normalized.gender === 'F') {
      normalized.gender = '여성';
    }
  }

  // 전화번호 정규화
  if (normalized.phone) {
    normalized.phone = normalized.phone.replace(/[^0-9-]/g, '');
  }

  // 주소 파싱
  if (normalized.fullAddress && !normalized.province) {
    const addressInfo = parseAddress(normalized.fullAddress);
    normalized.province = addressInfo.province;
    normalized.city = addressInfo.city;
    normalized.district = addressInfo.district;
  }

  // 장애정도 정규화
  if (normalized.disabilityLevel) {
    if (normalized.disabilityLevel.includes('중증') || normalized.disabilityLevel === '1' || normalized.disabilityLevel === '2') {
      normalized.disabilityLevel = '중증';
    } else if (normalized.disabilityLevel.includes('경증') || ['3', '4', '5', '6'].includes(normalized.disabilityLevel)) {
      normalized.disabilityLevel = '경증';
    }
  }

  // 급여 정보 파싱
  if (normalized.preferredSalary) {
    const salaryMatch = normalized.preferredSalary.match(/(\d+).*?(?:~|-).*?(\d+)/);
    if (salaryMatch) {
      normalized.preferredSalaryMin = parseInt(salaryMatch[1]);
      normalized.preferredSalaryMax = parseInt(salaryMatch[2]);
    } else {
      const singleSalary = normalized.preferredSalary.match(/(\d+)/);
      if (singleSalary) {
        normalized.preferredSalaryMin = parseInt(singleSalary[1]);
      }
    }
  }

  return normalized;
}

// 데이터베이스에 저장
async function saveJobSeeker(data) {
  const transaction = await sequelize.transaction();

  try {
    // 1. 구직자 기본 정보 저장
    const jobSeeker = await JobSeeker.create({
      name: data.name,
      birthDate: data.birthDate,
      gender: data.gender,
      phone: data.phone,
      email: data.email,
      notes: data.notes,
      isActive: true
    }, { transaction });

    // 2. 주소 정보 저장
    if (data.province || data.city) {
      await Address.create({
        jobSeekerId: jobSeeker.id,
        province: data.province,
        city: data.city,
        district: data.district,
        detailAddress: data.detailAddress,
        postalCode: data.postalCode,
        isPrimary: true
      }, { transaction });
    }

    // 3. 장애 정보 저장
    if (data.disabilityType) {
      await Disability.create({
        jobSeekerId: jobSeeker.id,
        disabilityType: data.disabilityType,
        disabilityGrade: data.disabilityGrade,
        disabilityLevel: data.disabilityLevel,
        registrationDate: data.registrationDate
      }, { transaction });
    }

    // 4. 학력 정보 저장
    if (data.educationLevel) {
      await Education.create({
        jobSeekerId: jobSeeker.id,
        educationLevel: data.educationLevel,
        schoolName: data.schoolName,
        major: data.major,
        graduationStatus: data.graduationStatus || '졸업',
        graduationDate: data.graduationDate
      }, { transaction });
    }

    // 5. 희망근무조건 저장
    if (data.preferredIndustry || data.preferredPosition) {
      await JobPreference.create({
        jobSeekerId: jobSeeker.id,
        preferredIndustry: data.preferredIndustry,
        preferredPosition: data.preferredPosition,
        employmentType: data.employmentType || '정규직',
        workType: data.workType || '출근',
        preferredSalaryMin: data.preferredSalaryMin,
        preferredSalaryMax: data.preferredSalaryMax,
        remoteWorkPossible: data.remoteWorkPossible === 'Y' || data.remoteWorkPossible === '가능'
      }, { transaction });
    }

    // 6. 보유기술/자격증 저장
    if (data.skills) {
      const skillList = data.skills.split(/[,;|\/]/).map(s => s.trim()).filter(s => s.length > 0);
      for (const skillName of skillList) {
        await Skill.create({
          jobSeekerId: jobSeeker.id,
          skillType: '기술스킬',
          skillName: skillName,
          skillLevel: '중급'
        }, { transaction });
      }
    }

    await transaction.commit();
    return jobSeeker;

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

// 메인 함수
async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error('❌ 사용법: node scripts/import-google-sheets.js [CSV파일경로 또는 구글시트URL]');
    process.exit(1);
  }

  const input = args[0];
  let csvFile = input;

  try {
    // 구글 시트 URL인지 확인
    if (input.includes('docs.google.com')) {
      csvFile = await downloadGoogleSheet(input);
    } else if (!fs.existsSync(input)) {
      throw new Error(\`파일을 찾을 수 없습니다: \${input}\`);
    }

    console.log(\`📊 CSV 파일 처리 중: \${csvFile}\`);

    // 기존 샘플 데이터 제거 확인
    const existingCount = await JobSeeker.count();
    if (existingCount > 0) {
      console.log(\`⚠️  기존 데이터 \${existingCount}개가 있습니다. 계속하시겠습니까? (y/N)\`);
      // 운영 환경에서는 사용자 입력을 받도록 구현
    }

    const results = [];
    let successCount = 0;
    let errorCount = 0;

    // CSV 파일 읽기 및 처리
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFile)
        .pipe(csv())
        .on('data', (row) => {
          const normalized = normalizeData(row);
          if (normalized.name) {
            results.push(normalized);
          }
        })
        .on('end', resolve)
        .on('error', reject);
    });

    console.log(\`📋 총 \${results.length}개의 레코드를 발견했습니다.\`);

    // 데이터베이스 연결
    await sequelize.authenticate();
    console.log('✅ 데이터베이스 연결 성공');

    // 각 레코드 처리
    for (let i = 0; i < results.length; i++) {
      try {
        const jobSeeker = await saveJobSeeker(results[i]);
        successCount++;
        console.log(\`✅ [\${i + 1}/\${results.length}] \${jobSeeker.name} 저장 완료\`);
      } catch (error) {
        errorCount++;
        console.error(\`❌ [\${i + 1}/\${results.length}] \${results[i].name || '이름없음'} 저장 실패: \${error.message}\`);
      }
    }

    // 임시 파일 정리
    if (input.includes('docs.google.com') && csvFile.includes('temp_')) {
      fs.unlinkSync(csvFile);
    }

    console.log('\\n📊 처리 완료!');
    console.log(\`✅ 성공: \${successCount}개\`);
    console.log(\`❌ 실패: \${errorCount}개\`);
    console.log(\`📍 총 처리: \${results.length}개\`);

  } catch (error) {
    console.error('❌ 오류:', error.message);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

// 스크립트 실행
if (require.main === module) {
  main();
}

module.exports = { normalizeData, parseAddress };