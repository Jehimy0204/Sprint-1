module.exports = (sequelize, DataTypes) => {
  const Media = sequelize.define('ProjectMedia', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    project_id: { type: DataTypes.UUID },
    filename: { type: DataTypes.STRING },
    url: { type: DataTypes.TEXT },
    mime_type: { type: DataTypes.STRING },
    size_bytes: { type: DataTypes.BIGINT }
  }, { tableName: 'project_media', underscored: true });
  return Media;
};
