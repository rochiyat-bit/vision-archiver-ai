import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * TaskTag attributes interface (junction table for many-to-many relationship)
 */
export interface TaskTagAttributes {
  task_id: string;
  tag_id: string;
  created_at: Date;
}

/**
 * TaskTag creation attributes
 */
export interface TaskTagCreationAttributes
  extends Optional<TaskTagAttributes, 'created_at'> {}

/**
 * TaskTag model class
 */
export class TaskTag extends Model<TaskTagAttributes, TaskTagCreationAttributes> implements TaskTagAttributes {
  declare task_id: string;
  declare tag_id: string;
  declare readonly created_at: Date;
}

/**
 * Initialize TaskTag model
 * @param sequelize - Sequelize instance
 * @returns TaskTag model
 */
export default function (sequelize: Sequelize): typeof TaskTag {
  TaskTag.init(
    {
      task_id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'tasks',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      tag_id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'tags',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'task_tags',
      underscored: true,
      timestamps: false,
    }
  );

  return TaskTag;
}
