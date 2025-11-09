import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * Milestone attributes interface
 */
export interface MilestoneAttributes {
  id: string;
  goal_id: string;
  title: string;
  description: string | null;
  target_date: Date | null;
  status: 'not_started' | 'in_progress' | 'completed';
  completion_date: Date | null;
  sort_order: number;
  created_at: Date;
  updated_at: Date;
}

/**
 * Milestone creation attributes
 */
export interface MilestoneCreationAttributes
  extends Optional<
    MilestoneAttributes,
    | 'id'
    | 'description'
    | 'target_date'
    | 'status'
    | 'completion_date'
    | 'sort_order'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * Milestone model class
 */
export class Milestone extends Model<MilestoneAttributes, MilestoneCreationAttributes> implements MilestoneAttributes {
  declare id: string;
  declare goal_id: string;
  declare title: string;
  declare description: string | null;
  declare target_date: Date | null;
  declare status: 'not_started' | 'in_progress' | 'completed';
  declare completion_date: Date | null;
  declare sort_order: number;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize Milestone model
 * @param sequelize - Sequelize instance
 * @returns Milestone model
 */
export default function (sequelize: Sequelize): typeof Milestone {
  Milestone.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      goal_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'goals',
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
      target_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('not_started', 'in_progress', 'completed'),
        allowNull: false,
        defaultValue: 'not_started',
      },
      completion_date: {
        type: DataTypes.DATE,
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
      tableName: 'milestones',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['goal_id'],
        },
      ],
    }
  );

  return Milestone;
}
