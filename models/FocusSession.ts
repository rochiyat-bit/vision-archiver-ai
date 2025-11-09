import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * FocusSession attributes interface
 */
export interface FocusSessionAttributes {
  id: string;
  task_id: string;
  user_id: string;
  duration_minutes: number;
  completed_minutes: number;
  started_at: Date;
  completed_at: Date | null;
  status: 'active' | 'paused' | 'completed' | 'abandoned';
  notes: string | null;
  created_at: Date;
  updated_at: Date;
}

/**
 * FocusSession creation attributes
 */
export interface FocusSessionCreationAttributes
  extends Optional<
    FocusSessionAttributes,
    | 'id'
    | 'duration_minutes'
    | 'completed_minutes'
    | 'completed_at'
    | 'status'
    | 'notes'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * FocusSession model class
 */
export class FocusSession extends Model<FocusSessionAttributes, FocusSessionCreationAttributes> implements FocusSessionAttributes {
  declare id: string;
  declare task_id: string;
  declare user_id: string;
  declare duration_minutes: number;
  declare completed_minutes: number;
  declare started_at: Date;
  declare completed_at: Date | null;
  declare status: 'active' | 'paused' | 'completed' | 'abandoned';
  declare notes: string | null;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize FocusSession model
 * @param sequelize - Sequelize instance
 * @returns FocusSession model
 */
export default function (sequelize: Sequelize): typeof FocusSession {
  FocusSession.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      task_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'tasks',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      duration_minutes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 25,
      },
      completed_minutes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      started_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      completed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('active', 'paused', 'completed', 'abandoned'),
        allowNull: false,
        defaultValue: 'active',
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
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
      tableName: 'focus_sessions',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['user_id', 'started_at'],
        },
        {
          fields: ['task_id'],
        },
      ],
    }
  );

  return FocusSession;
}
