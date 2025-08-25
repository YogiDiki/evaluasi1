const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Evaluation = sequelize.define('Evaluation', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    supervisorName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    employeeName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // Additional fields per extra requirements
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    yearsWithCompany: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    mgmtCapable: {
      type: DataTypes.ENUM('Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree'),
      allowNull: true,
    },
    mgmtExplains: {
      type: DataTypes.ENUM('Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree'),
      allowNull: true,
    },
    mgmtMotivates: {
      type: DataTypes.ENUM('Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree'),
      allowNull: true,
    },
  }, {
    tableName: 'Evaluations',
    timestamps: true,
  });

  return Evaluation;
};


