'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('educations', {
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
      education_level: {
        type: Sequelize.ENUM(
          '초등학교졸업', '중학교졸업', '고등학교졸업',
          '전문대졸업', '대학교졸업', '대학원졸업',
          '박사졸업', '기타'
        ),
        allowNull: true,
        comment: '학력'
      },
      school_name: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '학교명'
      },
      major: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: '전공'
      },
      graduation_status: {
        type: Sequelize.ENUM('졸업', '재학', '중퇴', '수료'),
        allowNull: true,
        comment: '졸업상태'
      },
      graduation_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
        comment: '졸업일자'
      },
      gpa: {
        type: Sequelize.DECIMAL(3, 2),
        allowNull: true,
        comment: '학점 (4.5 만점)'
      },
      additional_info: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: '추가 정보 (특별활동, 수상내역 등)'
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
    await queryInterface.addIndex('educations', ['job_seeker_id']);
    await queryInterface.addIndex('educations', ['education_level']);
    await queryInterface.addIndex('educations', ['major']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('educations');
  }
};