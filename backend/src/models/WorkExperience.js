module.exports = (sequelize, DataTypes) => {
  const WorkExperience = sequelize.define('WorkExperience', {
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
    companyName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'company_name'
    },
    position: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    industry: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    employmentType: {
      type: DataTypes.ENUM('정규직', '계약직', '파트타임', '인턴', '프리랜서', '기타'),
      allowNull: true,
      field: 'employment_type'
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'start_date'
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'end_date'
    },
    isCurrent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_current'
    },
    jobDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'job_description'
    },
    achievements: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    leavingReason: {
      type: DataTypes.STRING(200),
      allowNull: true,
      field: 'leaving_reason'
    }
  }, {
    tableName: 'work_experiences',
    timestamps: true,
    underscored: true
  });

  return WorkExperience;
};