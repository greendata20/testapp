'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('addresses', {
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
      province: {
        type: Sequelize.STRING(20),
        allowNull: true,
        comment: '시/도 (서울특별시, 경기도 등)'
      },
      city: {
        type: Sequelize.STRING(20),
        allowNull: true,
        comment: '시/구/군 (강남구, 수원시 등)'
      },
      district: {
        type: Sequelize.STRING(20),
        allowNull: true,
        comment: '동/읍/면'
      },
      detail_address: {
        type: Sequelize.STRING(200),
        allowNull: true,
        comment: '상세주소'
      },
      postal_code: {
        type: Sequelize.STRING(10),
        allowNull: true,
        comment: '우편번호'
      },
      is_primary: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        comment: '주 거주지 여부'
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
    await queryInterface.addIndex('addresses', ['job_seeker_id']);
    await queryInterface.addIndex('addresses', ['province']);
    await queryInterface.addIndex('addresses', ['city']);
    await queryInterface.addIndex('addresses', ['province', 'city']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('addresses');
  }
};