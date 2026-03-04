'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('skills', {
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
      skill_type: {
        type: Sequelize.ENUM('기술스킬', '자격증', '언어능력', '컴퓨터활용', '기타'),
        allowNull: false,
        comment: '기술 유형'
      },
      skill_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        comment: '기술/자격증 명칭'
      },
      skill_level: {
        type: Sequelize.ENUM('초급', '중급', '고급', '전문가'),
        allowNull: true,
        comment: '숙련도'
      },
      certification_name: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '자격증명 (자격증인 경우)'
      },
      certification_number: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: '자격증번호'
      },
      certification_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '취득일자'
      },
      issuing_authority: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '발급기관'
      },
      expiry_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '유효기간 만료일'
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '상세 설명'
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
    await queryInterface.addIndex('skills', ['job_seeker_id']);
    await queryInterface.addIndex('skills', ['skill_type']);
    await queryInterface.addIndex('skills', ['skill_name']);
    await queryInterface.addIndex('skills', ['skill_level']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('skills');
  }
};