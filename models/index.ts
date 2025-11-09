import { Sequelize } from 'sequelize';
import { sequelize } from '../config/database';

// Import models
import UserModel from './User';
import VisionModel from './Vision';
import GoalModel from './Goal';
import MilestoneModel from './Milestone';
import TaskModel from './Task';
import FocusSessionModel from './FocusSession';
import TagModel from './Tag';
import TaskTagModel from './TaskTag';
import AIRequestModel from './AIRequest';
import UserPreferenceModel from './UserPreference';

// Initialize models
const User = UserModel(sequelize);
const Vision = VisionModel(sequelize);
const Goal = GoalModel(sequelize);
const Milestone = MilestoneModel(sequelize);
const Task = TaskModel(sequelize);
const FocusSession = FocusSessionModel(sequelize);
const Tag = TagModel(sequelize);
const TaskTag = TaskTagModel(sequelize);
const AIRequest = AIRequestModel(sequelize);
const UserPreference = UserPreferenceModel(sequelize);

// Define relationships

// User relationships
User.hasMany(Vision, { foreignKey: 'user_id', as: 'visions' });
User.hasMany(Goal, { foreignKey: 'user_id', as: 'goals' });
User.hasMany(Task, { foreignKey: 'user_id', as: 'tasks' });
User.hasMany(FocusSession, { foreignKey: 'user_id', as: 'focus_sessions' });
User.hasMany(AIRequest, { foreignKey: 'user_id', as: 'ai_requests' });
User.hasOne(UserPreference, { foreignKey: 'user_id', as: 'preferences' });
User.hasMany(Tag, { foreignKey: 'user_id', as: 'tags' });

// Vision relationships
Vision.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Vision.hasMany(Goal, { foreignKey: 'vision_id', as: 'goals' });

// Goal relationships
Goal.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Goal.belongsTo(Vision, { foreignKey: 'vision_id', as: 'vision' });
Goal.hasMany(Milestone, { foreignKey: 'goal_id', as: 'milestones' });
Goal.hasMany(Task, { foreignKey: 'goal_id', as: 'tasks' });

// Milestone relationships
Milestone.belongsTo(Goal, { foreignKey: 'goal_id', as: 'goal' });
Milestone.hasMany(Task, { foreignKey: 'milestone_id', as: 'tasks' });

// Task relationships
Task.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Task.belongsTo(Goal, { foreignKey: 'goal_id', as: 'goal' });
Task.belongsTo(Milestone, { foreignKey: 'milestone_id', as: 'milestone' });
Task.hasMany(FocusSession, { foreignKey: 'task_id', as: 'focus_sessions' });
Task.belongsToMany(Tag, { through: TaskTag, foreignKey: 'task_id', as: 'tags' });

// Tag relationships
Tag.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Tag.belongsToMany(Task, { through: TaskTag, foreignKey: 'tag_id', as: 'tasks' });

// FocusSession relationships
FocusSession.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
FocusSession.belongsTo(Task, { foreignKey: 'task_id', as: 'task' });

// AIRequest relationships
AIRequest.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// UserPreference relationships
UserPreference.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

export {
  sequelize,
  User,
  Vision,
  Goal,
  Milestone,
  Task,
  FocusSession,
  Tag,
  TaskTag,
  AIRequest,
  UserPreference
};

export default {
  sequelize,
  User,
  Vision,
  Goal,
  Milestone,
  Task,
  FocusSession,
  Tag,
  TaskTag,
  AIRequest,
  UserPreference
};
