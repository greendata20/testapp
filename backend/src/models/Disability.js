module.exports = (sequelize, DataTypes) => {
  const Disability = sequelize.define('Disability', {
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
    disabilityType: {
      type: DataTypes.ENUM(
        '지체장애', '뇌병변장애', '시각장애', '청각장애', '언어장애',
        '지적장애', '자폐성장애', '정신장애', '신장장애', '심장장애',
        '간장애', '호흡기장애', '장루·요루장애', '뇌전증장애', '안면장애'
      ),
      allowNull: true,
      field: 'disability_type'
    },
    disabilityGrade: {
      type: DataTypes.ENUM('1급', '2급', '3급', '4급', '5급', '6급'),
      allowNull: true,
      field: 'disability_grade'
    },
    disabilityLevel: {
      type: DataTypes.ENUM('중증', '경증'),
      allowNull: true,
      field: 'disability_level'
    },
    registrationNumber: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'registration_number'
    },
    registrationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'registration_date'
    },
    additionalInfo: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'additional_info'
    }
  }, {
    tableName: 'disabilities',
    timestamps: true,
    underscored: true
  });

  return Disability;
};