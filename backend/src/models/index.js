const { Sequelize, DataTypes } = require('sequelize');
const url = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/appdb';
const sequelize = new Sequelize(url, { logging: false });

const User = require('./user')(sequelize, DataTypes);
const Project = require('./project')(sequelize, DataTypes);
const ProjectMedia = require('./project_media')(sequelize, DataTypes);
const Comment = require('./comment')(sequelize, DataTypes);
const Reaction = require('./reaction')(sequelize, DataTypes);

User.hasMany(Project, { foreignKey: 'owner_id' });
Project.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });
Project.hasMany(ProjectMedia, { foreignKey: 'project_id' });
Project.hasMany(Comment, { foreignKey: 'project_id' });
Project.hasMany(Reaction, { foreignKey: 'project_id' });
Comment.belongsTo(User, { foreignKey: 'author_id', as: 'author' });

module.exports = { sequelize, User, Project, ProjectMedia, Comment, Reaction };
