module.exports = (sequelize, DataTypes) => {
  const JobPreference = sequelize.define('JobPreference', {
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
    preferredIndustry: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'preferred_industry'
    },
    preferredPosition: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'preferred_position'
    },
    employmentType: {
      type: DataTypes.ENUM('정규직', '계약직', '파트타임', '인턴', '프리랜서', '재택근무', '하이브리드'),
      allowNull: true,
      field: 'employment_type'
    },
    workType: {
      type: DataTypes.ENUM('출근', '재택', '하이브리드', '상관없음'),
      allowNull: true,
      field: 'work_type'
    },
    preferredSalaryMin: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'preferred_salary_min'
    },
    preferredSalaryMax: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'preferred_salary_max'
    },
    preferredLocation: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'preferred_location'
    },
    workingHours: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'working_hours'
    },
    remoteWorkPossible: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'remote_work_possible'
    },
    specialRequirements: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'special_requirements'
    }
  }, {
    tableName: 'job_preferences',
    timestamps: true,
    underscored: true
  });

  return JobPreference;
};