import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * Vision attributes interface
 */
export interface VisionAttributes {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  ai_image_url: string | null;
  ai_image_prompt: string | null;
  image_style: 'photorealistic' | 'anime' | 'cyberpunk' | 'watercolor' | 'digital_painting' | 'minimalist' | 'blueprint';
  is_archived: boolean;
  sort_order: number;
  created_at: Date;
  updated_at: Date;
}

/**
 * Vision creation attributes
 */
export interface VisionCreationAttributes
  extends Optional<
    VisionAttributes,
    | 'id'
    | 'description'
    | 'ai_image_url'
    | 'ai_image_prompt'
    | 'image_style'
    | 'is_archived'
    | 'sort_order'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * Vision model class
 */
export class Vision extends Model<VisionAttributes, VisionCreationAttributes> implements VisionAttributes {
  declare id: string;
  declare user_id: string;
  declare title: string;
  declare description: string | null;
  declare ai_image_url: string | null;
  declare ai_image_prompt: string | null;
  declare image_style: 'photorealistic' | 'anime' | 'cyberpunk' | 'watercolor' | 'digital_painting' | 'minimalist' | 'blueprint';
  declare is_archived: boolean;
  declare sort_order: number;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize Vision model
 * @param sequelize - Sequelize instance
 * @returns Vision model
 */
export default function (sequelize: Sequelize): typeof Vision {
  Vision.init(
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
      title: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ai_image_url: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      ai_image_prompt: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      image_style: {
        type: DataTypes.ENUM('photorealistic', 'anime', 'cyberpunk', 'watercolor', 'digital_painting', 'minimalist', 'blueprint'),
        allowNull: false,
        defaultValue: 'photorealistic',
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
      tableName: 'visions',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['user_id', 'is_archived'],
        },
      ],
    }
  );

  return Vision;
}
