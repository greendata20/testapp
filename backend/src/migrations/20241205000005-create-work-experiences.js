'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('work_experiences', {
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
      company_name: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '회사명'
      },
      position: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '직책/직위'
      },
      industry: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: '업종'
      },
      employment_type: {
        type: Sequelize.ENUM('정규직', '계약직', '파트타임', '인턴', '프리랜서', '기타'),
        allowNull: true,
        comment: '고용형태'
      },
      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '시작일'
      },
      end_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '종료일 (null인 경우 현재 재직중)'
      },
      is_current: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        comment: '현재 재직중 여부'
      },
      job_description: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '담당업무'
      },
      achievements: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '주요 성과'
      },
      leaving_reason: {
        type: Sequelize.STRING(200),
        allowNull: true,
        comment: '퇴사 사유'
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
    await queryInterface.addIndex('work_experiences', ['job_seeker_id']);
    await queryInterface.addIndex('work_experiences', ['industry']);
    await queryInterface.addIndex('work_experiences', ['employment_type']);
    await queryInterface.addIndex('work_experiences', ['is_current']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('work_experiences');
  }
};