'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_preferences', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      job_seeker_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'job_seekers',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        comment: '구직자 ID'
      },
      preferred_industry: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '희망 업종'
      },
      preferred_position: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '희망 직무'
      },
      employment_type: {
        type: Sequelize.ENUM('정규직', '계약직', '파트타임', '인턴', '프리랜서', '재택근무', '하이브리드'),
        allowNull: true,
        comment: '희망 고용형태'
      },
      work_type: {
        type: Sequelize.ENUM('출근', '재택', '하이브리드', '상관없음'),
        allowNull: true,
        comment: '근무형태'
      },
      preferred_salary_min: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: '최소 희망급여 (만원 단위)'
      },
      preferred_salary_max: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: '최대 희망급여 (만원 단위)'
      },
      preferred_location: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '희망 근무지역'
      },
      working_hours: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: '희망 근무시간 (예: 9-18시, 시간조정가능 등)'
      },
      remote_work_possible: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        comment: '재택근무 가능 여부'
      },
      special_requirements: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '특별 요구사항 (장애인 편의시설, 근무환경 등)'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 인덱스 생성
    await queryInterface.addIndex('job_preferences', ['job_seeker_id']);
    await queryInterface.addIndex('job_preferences', ['preferred_industry']);
    await queryInterface.addIndex('job_preferences', ['employment_type']);
    await queryInterface.addIndex('job_preferences', ['work_type']);
    await queryInterface.addIndex('job_preferences', ['remote_work_possible']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('job_preferences');
  }
};