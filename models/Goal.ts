import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * Goal attributes interface
 */
export interface GoalAttributes {
  id: string;
  vision_id: string | null;
  user_id: string;
  title: string;
  description: string | null;
  emotional_outcome: string | null;
  target_date: Date | null;
  status: 'not_started' | 'in_progress' | 'completed' | 'on_hold' | 'abandoned';
  completion_date: Date | null;
  is_archived: boolean;
  sort_order: number;
  created_at: Date;
  updated_at: Date;
}

/**
 * Goal creation attributes
 */
export interface GoalCreationAttributes
  extends Optional<
    GoalAttributes,
    | 'id'
    | 'vision_id'
    | 'description'
    | 'emotional_outcome'
    | 'target_date'
    | 'status'
    | 'completion_date'
    | 'is_archived'
    | 'sort_order'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * Goal model class
 */
export class Goal extends Model<GoalAttributes, GoalCreationAttributes> implements GoalAttributes {
  declare id: string;
  declare vision_id: string | null;
  declare user_id: string;
  declare title: string;
  declare description: string | null;
  declare emotional_outcome: string | null;
  declare target_date: Date | null;
  declare status: 'not_started' | 'in_progress' | 'completed' | 'on_hold' | 'abandoned';
  declare completion_date: Date | null;
  declare is_archived: boolean;
  declare sort_order: number;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize Goal model
 * @param sequelize - Sequelize instance
 * @returns Goal model
 */
export default function (sequelize: Sequelize): typeof Goal {
  Goal.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      vision_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'visions',
          key: 'id',
        },
        onDelete: 'SET NULL',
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
      title: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      emotional_outcome: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      target_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('not_started', 'in_progress', 'completed', 'on_hold', 'abandoned'),
        allowNull: false,
        defaultValue: 'not_started',
      },
      completion_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      is_archived: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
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
      tableName: 'goals',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['user_id', 'status'],
        },
        {
          fields: ['vision_id'],
        },
      ],
    }
  );

  return Goal;
}
