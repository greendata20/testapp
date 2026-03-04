'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 샘플 구직자 데이터 생성
    const jobSeekers = await queryInterface.bulkInsert('job_seekers', [
      {
        name: '김철수',
        birth_date: '1985-05-15',
        gender: '남성',
        phone: '010-1234-5678',
        email: 'kim.cs@example.com',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: '이영희',
        birth_date: '1990-03-20',
        gender: '여성',
        phone: '010-2345-6789',
        email: 'lee.yh@example.com',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: '박민수',
        birth_date: '1988-11-08',
        gender: '남성',
        phone: '010-3456-7890',
        email: 'park.ms@example.com',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: '정수진',
        birth_date: '1992-07-12',
        gender: '여성',
        phone: '010-4567-8901',
        email: 'jung.sj@example.com',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: '최동호',
        birth_date: '1987-09-25',
        gender: '남성',
        phone: '010-5678-9012',
        email: 'choi.dh@example.com',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { returning: true });

    // 주소 정보
    await queryInterface.bulkInsert('addresses', [
      {
        job_seeker_id: 1,
        province: '서울특별시',
        city: '강남구',
        district: '역삼동',
        detail_address: '테헤란로 123',
        postal_code: '06234',
        is_primary: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 2,
        province: '경기도',
        city: '수원시',
        district: '영통구',
        detail_address: '광교로 456',
        postal_code: '16229',
        is_primary: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 3,
        province: '인천광역시',
        city: '남동구',
        district: '구월동',
        detail_address: '인하로 789',
        postal_code: '21999',
        is_primary: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 4,
        province: '서울특별시',
        city: '서초구',
        district: '서초동',
        detail_address: '강남대로 321',
        postal_code: '06542',
        is_primary: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 5,
        province: '부산광역시',
        city: '해운대구',
        district: '센텀시티',
        detail_address: '센텀중앙로 654',
        postal_code: '48058',
        is_primary: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // 장애 정보
    await queryInterface.bulkInsert('disabilities', [
      {
        job_seeker_id: 1,
        disability_type: '지체장애',
        disability_grade: '3급',
        disability_level: '경증',
        registration_date: '2020-01-15',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 2,
        disability_type: '시각장애',
        disability_grade: '2급',
        disability_level: '중증',
        registration_date: '2019-05-20',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 3,
        disability_type: '청각장애',
        disability_grade: '4급',
        disability_level: '경증',
        registration_date: '2021-03-10',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 4,
        disability_type: '지적장애',
        disability_grade: '2급',
        disability_level: '중증',
        registration_date: '2018-12-05',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 5,
        disability_type: '뇌병변장애',
        disability_grade: '3급',
        disability_level: '경증',
        registration_date: '2020-07-18',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // 학력 정보
    await queryInterface.bulkInsert('educations', [
      {
        job_seeker_id: 1,
        education_level: '대학교졸업',
        school_name: '서울대학교',
        major: '컴퓨터공학',
        graduation_status: '졸업',
        graduation_date: '2010-02-25',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 2,
        education_level: '전문대졸업',
        school_name: '수원과학대학교',
        major: '사회복지',
        graduation_status: '졸업',
        graduation_date: '2012-02-28',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 3,
        education_level: '고등학교졸업',
        school_name: '인천고등학교',
        graduation_status: '졸업',
        graduation_date: '2006-02-15',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 4,
        education_level: '대학교졸업',
        school_name: '연세대학교',
        major: '경영학',
        graduation_status: '졸업',
        graduation_date: '2015-02-20',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 5,
        education_level: '전문대졸업',
        school_name: '부산디지털대학교',
        major: '정보통신',
        graduation_status: '졸업',
        graduation_date: '2011-08-25',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // 희망 근무조건
    await queryInterface.bulkInsert('job_preferences', [
      {
        job_seeker_id: 1,
        preferred_industry: 'IT/소프트웨어',
        preferred_position: '웹개발자',
        employment_type: '정규직',
        work_type: '하이브리드',
        preferred_salary_min: 3000,
        preferred_salary_max: 4500,
        remote_work_possible: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 2,
        preferred_industry: '사회복지',
        preferred_position: '사회복지사',
        employment_type: '정규직',
        work_type: '출근',
        preferred_salary_min: 2500,
        preferred_salary_max: 3500,
        remote_work_possible: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 3,
        preferred_industry: '제조업',
        preferred_position: '품질관리',
        employment_type: '계약직',
        work_type: '출근',
        preferred_salary_min: 2800,
        preferred_salary_max: 3800,
        remote_work_possible: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 4,
        preferred_industry: '금융업',
        preferred_position: '사무직',
        employment_type: '정규직',
        work_type: '출근',
        preferred_salary_min: 3200,
        preferred_salary_max: 4200,
        remote_work_possible: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 5,
        preferred_industry: 'IT/소프트웨어',
        preferred_position: '데이터분석가',
        employment_type: '정규직',
        work_type: '재택',
        preferred_salary_min: 3500,
        preferred_salary_max: 5000,
        remote_work_possible: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // 보유 기술
    await queryInterface.bulkInsert('skills', [
      {
        job_seeker_id: 1,
        skill_type: '기술스킬',
        skill_name: 'JavaScript',
        skill_level: '고급',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 1,
        skill_type: '기술스킬',
        skill_name: 'React',
        skill_level: '중급',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 2,
        skill_type: '자격증',
        skill_name: '사회복지사 1급',
        certification_name: '사회복지사',
        certification_date: '2013-12-20',
        issuing_authority: '보건복지부',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 3,
        skill_type: '자격증',
        skill_name: '품질관리기사',
        certification_name: '품질관리기사',
        certification_date: '2015-11-15',
        issuing_authority: '한국산업인력공단',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 4,
        skill_type: '컴퓨터활용',
        skill_name: 'Excel',
        skill_level: '고급',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 5,
        skill_type: '기술스킬',
        skill_name: 'Python',
        skill_level: '고급',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        job_seeker_id: 5,
        skill_type: '기술스킬',
        skill_name: 'SQL',
        skill_level: '중급',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('skills', null, {});
    await queryInterface.bulkDelete('job_preferences', null, {});
    await queryInterface.bulkDelete('educations', null, {});
    await queryInterface.bulkDelete('disabilities', null, {});
    await queryInterface.bulkDelete('addresses', null, {});
    await queryInterface.bulkDelete('job_seekers', null, {});
  }
};