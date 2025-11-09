import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * UserPreference attributes interface
 */
export interface UserPreferenceAttributes {
  id: string;
  user_id: string;
  theme: 'light' | 'dark' | 'auto';
  pomodoro_duration: number;
  short_break_duration: number;
  long_break_duration: number;
  daily_goal_tasks: number;
  week_start_day: 'sunday' | 'monday';
  notifications_enabled: boolean;
  email_reminders: boolean;
  sound_effects: boolean;
  created_at: Date;
  updated_at: Date;
}

/**
 * UserPreference creation attributes
 */
export interface UserPreferenceCreationAttributes
  extends Optional<
    UserPreferenceAttributes,
    | 'id'
    | 'theme'
    | 'pomodoro_duration'
    | 'short_break_duration'
    | 'long_break_duration'
    | 'daily_goal_tasks'
    | 'week_start_day'
    | 'notifications_enabled'
    | 'email_reminders'
    | 'sound_effects'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * UserPreference model class
 */
export class UserPreference extends Model<UserPreferenceAttributes, UserPreferenceCreationAttributes> implements UserPreferenceAttributes {
  declare id: string;
  declare user_id: string;
  declare theme: 'light' | 'dark' | 'auto';
  declare pomodoro_duration: number;
  declare short_break_duration: number;
  declare long_break_duration: number;
  declare daily_goal_tasks: number;
  declare week_start_day: 'sunday' | 'monday';
  declare notifications_enabled: boolean;
  declare email_reminders: boolean;
  declare sound_effects: boolean;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize UserPreference model
 * @param sequelize - Sequelize instance
 * @returns UserPreference model
 */
export default function (sequelize: Sequelize): typeof UserPreference {
  UserPreference.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      theme: {
        type: DataTypes.ENUM('light', 'dark', 'auto'),
        allowNull: false,
        defaultValue: 'auto',
      },
      pomodoro_duration: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 25,
        comment: 'Pomodoro duration in minutes',
      },
      short_break_duration: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5,
        comment: 'Short break duration in minutes',
      },
      long_break_duration: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 15,
        comment: 'Long break duration in minutes',
      },
      daily_goal_tasks: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 3,
      },
      week_start_day: {
        type: DataTypes.ENUM('sunday', 'monday'),
        allowNull: false,
        defaultValue: 'monday',
      },
      notifications_enabled: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      email_reminders: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      sound_effects: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'user_preferences',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return UserPreference;
}
