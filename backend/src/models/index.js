const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, dbConfig);

// Import models
const JobSeeker = require('./JobSeeker')(sequelize, Sequelize.DataTypes);
const Address = require('./Address')(sequelize, Sequelize.DataTypes);
const Disability = require('./Disability')(sequelize, Sequelize.DataTypes);
const Education = require('./Education')(sequelize, Sequelize.DataTypes);
const WorkExperience = require('./WorkExperience')(sequelize, Sequelize.DataTypes);
const JobPreference = require('./JobPreference')(sequelize, Sequelize.DataTypes);
const Skill = require('./Skill')(sequelize, Sequelize.DataTypes);

// Define associations
const setupAssociations = () => {
  // JobSeeker associations
  JobSeeker.hasOne(Address, {
    foreignKey: 'job_seeker_id',
    as: 'address'
  });

  JobSeeker.hasOne(Disability, {
    foreignKey: 'job_seeker_id',
    as: 'disability'
  });

  JobSeeker.hasMany(Education, {
    foreignKey: 'job_seeker_id',
    as: 'educations'
  });

  JobSeeker.hasMany(WorkExperience, {
    foreignKey: 'job_seeker_id',
    as: 'workExperiences'
  });

  JobSeeker.hasOne(JobPreference, {
    foreignKey: 'job_seeker_id',
    as: 'jobPreference'
  });

  JobSeeker.hasMany(Skill, {
    foreignKey: 'job_seeker_id',
    as: 'skills'
  });

  // Reverse associations
  Address.belongsTo(JobSeeker, {
    foreignKey: 'job_seeker_id',
    as: 'jobSeeker'
  });

  Disability.belongsTo(JobSeeker, {
    foreignKey: 'job_seeker_id',
    as: 'jobSeeker'
  });

  Education.belongsTo(JobSeeker, {
    foreignKey: 'job_seeker_id',
    as: 'jobSeeker'
  });

  WorkExperience.belongsTo(JobSeeker, {
    foreignKey: 'job_seeker_id',
    as: 'jobSeeker'
  });

  JobPreference.belongsTo(JobSeeker, {
    foreignKey: 'job_seeker_id',
    as: 'jobSeeker'
  });

  Skill.belongsTo(JobSeeker, {
    foreignKey: 'job_seeker_id',
    as: 'jobSeeker'
  });
};

setupAssociations();

const db = {
  sequelize,
  Sequelize,
  JobSeeker,
  Address,
  Disability,
  Education,
  WorkExperience,
  JobPreference,
  Skill
};

module.exports = db;