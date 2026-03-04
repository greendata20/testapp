module.exports = (sequelize, DataTypes) => {
  const Education = sequelize.define('Education', {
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
    educationLevel: {
      type: DataTypes.ENUM(
        '초등학교졸업', '중학교졸업', '고등학교졸업',
        '전문대졸업', '대학교졸업', '대학원졸업',
        '박사졸업', '기타'
      ),
      allowNull: true,
      field: 'education_level'
    },
    schoolName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'school_name'
    },
    major: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    graduationStatus: {
      type: DataTypes.ENUM('졸업', '재학', '중퇴', '수료'),
      allowNull: true,
      field: 'graduation_status'
    },
    graduationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'graduation_date'
    },
    gpa: {
      type: DataTypes.DECIMAL(3, 2),
      allowNull: true
    },
    additionalInfo: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'additional_info'
    }
  }, {
    tableName: 'educations',
    timestamps: true,
    underscored: true
  });

  return Education;
};