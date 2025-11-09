import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * Task attributes interface
 */
export interface TaskAttributes {
  id: string;
  user_id: string;
  goal_id: string | null;
  milestone_id: string | null;
  title: string;
  description: string | null;
  due_date: Date | null;
  due_time: string | null;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'backlog' | 'todo' | 'in_progress' | 'completed' | 'cancelled';
  is_frog: boolean;
  is_recurring: boolean;
  recurrence_rule: any;
  estimated_duration: number | null;
  actual_duration: number | null;
  completed_at: Date | null;
  scheduled_date: Date | null;
  sort_order: number;
  created_at: Date;
  updated_at: Date;
}

/**
 * Task creation attributes
 */
export interface TaskCreationAttributes
  extends Optional<
    TaskAttributes,
    | 'id'
    | 'goal_id'
    | 'milestone_id'
    | 'description'
    | 'due_date'
    | 'due_time'
    | 'priority'
    | 'status'
    | 'is_frog'
    | 'is_recurring'
    | 'recurrence_rule'
    | 'estimated_duration'
    | 'actual_duration'
    | 'completed_at'
    | 'scheduled_date'
    | 'sort_order'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * Task model class
 */
export class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
  declare id: string;
  declare user_id: string;
  declare goal_id: string | null;
  declare milestone_id: string | null;
  declare title: string;
  declare description: string | null;
  declare due_date: Date | null;
  declare due_time: string | null;
  declare priority: 'low' | 'medium' | 'high' | 'urgent';
  declare status: 'backlog' | 'todo' | 'in_progress' | 'completed' | 'cancelled';
  declare is_frog: boolean;
  declare is_recurring: boolean;
  declare recurrence_rule: any;
  declare estimated_duration: number | null;
  declare actual_duration: number | null;
  declare completed_at: Date | null;
  declare scheduled_date: Date | null;
  declare sort_order: number;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize Task model
 * @param sequelize - Sequelize instance
 * @returns Task model
 */
export default function (sequelize: Sequelize): typeof Task {
  Task.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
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
      goal_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'goals',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },
      milestone_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'milestones',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },
      title: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      due_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      due_time: {
        type: DataTypes.TIME,
        allowNull: true,
      },
      priority: {
        type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
        allowNull: false,
        defaultValue: 'medium',
      },
      status: {
        type: DataTypes.ENUM('backlog', 'todo', 'in_progress', 'completed', 'cancelled'),
        allowNull: false,
        defaultValue: 'backlog',
      },
      is_frog: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      is_recurring: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      recurrence_rule: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      estimated_duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Estimated duration in minutes',
      },
      actual_duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Actual duration in minutes',
      },
      completed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      scheduled_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      sort_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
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
      tableName: 'tasks',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['user_id', 'status'],
        },
        {
          fields: ['scheduled_date'],
        },
        {
          fields: ['user_id', 'is_frog'],
          where: {
            is_frog: true,
          },
        },
        {
          fields: ['due_date'],
          where: {
            due_date: {
              [sequelize.Sequelize.Op.ne]: null,
            },
          },
        },
      ],
    }
  );

  return Task;
}
