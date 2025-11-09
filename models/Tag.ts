import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * Tag attributes interface
 */
export interface TagAttributes {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: Date;
  updated_at: Date;
}

/**
 * Tag creation attributes
 */
export interface TagCreationAttributes
  extends Optional<TagAttributes, 'id' | 'color' | 'created_at' | 'updated_at'> {}

/**
 * Tag model class
 */
export class Tag extends Model<TagAttributes, TagCreationAttributes> implements TagAttributes {
  declare id: string;
  declare user_id: string;
  declare name: string;
  declare color: string;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize Tag model
 * @param sequelize - Sequelize instance
 * @returns Tag model
 */
export default function (sequelize: Sequelize): typeof Tag {
  Tag.init(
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
      name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      color: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: '#3B82F6',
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
      tableName: 'tags',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return Tag;
}
