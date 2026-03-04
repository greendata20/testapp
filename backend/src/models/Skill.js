module.exports = (sequelize, DataTypes) => {
  const Skill = sequelize.define('Skill', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    jobSeekerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'job_seeker_id'
    },
    skillType: {
      type: DataTypes.ENUM('기술스킬', '자격증', '언어능력', '컴퓨터활용', '기타'),
      allowNull: false,
      field: 'skill_type'
    },
    skillName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'skill_name'
    },
    skillLevel: {
      type: DataTypes.ENUM('초급', '중급', '고급', '전문가'),
      allowNull: true,
      field: 'skill_level'
    },
    certificationName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'certification_name'
    },
    certificationNumber: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'certification_number'
    },
    certificationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'certification_date'
    },
    issuingAuthority: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'issuing_authority'
    },
    expiryDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'expiry_date'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'skills',
    timestamps: true,
    underscored: true
  });

  return Skill;
};