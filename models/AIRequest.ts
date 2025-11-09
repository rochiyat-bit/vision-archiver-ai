import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * AIRequest attributes interface
 */
export interface AIRequestAttributes {
  id: string;
  user_id: string;
  request_type: 'voice_transcription' | 'task_classification' | 'image_generation' | 'goal_suggestion';
  model_used: string;
  input_tokens: number | null;
  output_tokens: number | null;
  estimated_cost: number | null;
  processing_time_ms: number | null;
  status: 'pending' | 'completed' | 'failed';
  error_message: string | null;
  metadata: any;
  created_at: Date;
}

/**
 * AIRequest creation attributes
 */
export interface AIRequestCreationAttributes
  extends Optional<
    AIRequestAttributes,
    | 'id'
    | 'input_tokens'
    | 'output_tokens'
    | 'estimated_cost'
    | 'processing_time_ms'
    | 'status'
    | 'error_message'
    | 'metadata'
    | 'created_at'
  > {}

/**
 * AIRequest model class
 */
export class AIRequest extends Model<AIRequestAttributes, AIRequestCreationAttributes> implements AIRequestAttributes {
  declare id: string;
  declare user_id: string;
  declare request_type: 'voice_transcription' | 'task_classification' | 'image_generation' | 'goal_suggestion';
  declare model_used: string;
  declare input_tokens: number | null;
  declare output_tokens: number | null;
  declare estimated_cost: number | null;
  declare processing_time_ms: number | null;
  declare status: 'pending' | 'completed' | 'failed';
  declare error_message: string | null;
  declare metadata: any;
  declare readonly created_at: Date;
}

/**
 * Initialize AIRequest model
 * @param sequelize - Sequelize instance
 * @returns AIRequest model
 */
export default function (sequelize: Sequelize): typeof AIRequest {
  AIRequest.init(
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
      request_type: {
        type: DataTypes.ENUM('voice_transcription', 'task_classification', 'image_generation', 'goal_suggestion'),
        allowNull: false,
      },
      model_used: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      input_tokens: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      output_tokens: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      estimated_cost: {
        type: DataTypes.DECIMAL(10, 6),
        allowNull: true,
      },
      processing_time_ms: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('pending', 'completed', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
      },
      error_message: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      metadata: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'ai_requests',
      underscored: true,
      timestamps: false,
      indexes: [
        {
          fields: ['user_id', 'created_at'],
        },
        {
          fields: ['user_id', 'request_type', 'created_at'],
        },
      ],
    }
  );

  return AIRequest;
}
