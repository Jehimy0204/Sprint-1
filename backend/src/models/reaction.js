module.exports = (sequelize, DataTypes) => {
  const Reaction = sequelize.define('Reaction', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    project_id: { type: DataTypes.UUID },
    user_id: { type: DataTypes.UUID },
    type: { type: DataTypes.STRING }
  }, { tableName: 'reactions', underscored: true });
  return Reaction;
};
