module.exports = (sequelize, DataTypes) => {
  const Address = sequelize.define('Address', {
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
    province: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    city: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    district: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    detailAddress: {
      type: DataTypes.STRING(200),
      allowNull: true,
      field: 'detail_address'
    },
    postalCode: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: 'postal_code'
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_primary'
    }
  }, {
    tableName: 'addresses',
    timestamps: true,
    underscored: true
  });

  return Address;
};