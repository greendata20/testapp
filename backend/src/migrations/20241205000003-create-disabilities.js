'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('disabilities', {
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
      disability_type: {
        type: Sequelize.ENUM(
          '지체장애', '뇌병변장애', '시각장애', '청각장애', '언어장애',
          '지적장애', '자폐성장애', '정신장애', '신장장애', '심장장애',
          '간장애', '호흡기장애', '장루·요루장애', '뇌전증장애', '안면장애'
        ),
        allowNull: true,
        comment: '장애유형'
      },
      disability_grade: {
        type: Sequelize.ENUM('1급', '2급', '3급', '4급', '5급', '6급'),
        allowNull: true,
        comment: '장애등급'
      },
      disability_level: {
        type: Sequelize.ENUM('중증', '경증'),
        allowNull: true,
        comment: '장애정도 (중증/경증)'
      },
      registration_number: {
        type: Sequelize.STRING(20),
        allowNull: true,
        comment: '장애인등록번호'
      },
      registration_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '등록일자'
      },
      additional_info: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '추가 정보 (중복장애, 특이사항 등)'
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
    await queryInterface.addIndex('disabilities', ['job_seeker_id']);
    await queryInterface.addIndex('disabilities', ['disability_type']);
    await queryInterface.addIndex('disabilities', ['disability_grade']);
    await queryInterface.addIndex('disabilities', ['disability_level']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('disabilities');
  }
};