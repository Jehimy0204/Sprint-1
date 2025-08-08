module.exports = (sequelize, DataTypes) => {
  const Comment = sequelize.define('Comment', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    project_id: { type: DataTypes.UUID },
    author_id: { type: DataTypes.UUID },
    content: { type: DataTypes.TEXT, allowNull: false }
  }, { tableName: 'comments', underscored: true });
  return Comment;
};
