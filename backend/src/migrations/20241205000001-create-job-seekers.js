'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_seekers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        comment: '이름'
      },
      birth_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '생년월일'
      },
      gender: {
        type: Sequelize.ENUM('남성', '여성', '기타'),
        allowNull: true,
        comment: '성별'
      },
      phone: {
        type: Sequelize.STRING(20),
        allowNull: true,
        comment: '연락처'
      },
      email: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '이메일'
      },
      profile_image: {
        type: Sequelize.STRING(255),
        allowNull: true,
        comment: '프로필 사진 URL'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '기타 특이사항'
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        comment: '활성 상태'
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
    await queryInterface.addIndex('job_seekers', ['name']);
    await queryInterface.addIndex('job_seekers', ['gender']);
    await queryInterface.addIndex('job_seekers', ['birth_date']);
    await queryInterface.addIndex('job_seekers', ['is_active']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('job_seekers');
  }
};