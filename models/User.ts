import { Sequelize, DataTypes, Model, Optional } from 'sequelize';

/**
 * User attributes interface
 */
export interface UserAttributes {
  id: string;
  email: string;
  password_hash: string;
  full_name: string | null;
  avatar_url: string | null;
  timezone: string;
  subscription_tier: 'free' | 'starter' | 'achiever' | 'visionary';
  subscription_status: 'active' | 'trialing' | 'past_due' | 'canceled';
  trial_ends_at: Date | null;
  subscription_ends_at: Date | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  email_verified: boolean;
  onboarding_completed: boolean;
  created_at: Date;
  updated_at: Date;
}

/**
 * User creation attributes (optional fields for creation)
 */
export interface UserCreationAttributes
  extends Optional<
    UserAttributes,
    | 'id'
    | 'full_name'
    | 'avatar_url'
    | 'timezone'
    | 'subscription_tier'
    | 'subscription_status'
    | 'trial_ends_at'
    | 'subscription_ends_at'
    | 'stripe_customer_id'
    | 'stripe_subscription_id'
    | 'email_verified'
    | 'onboarding_completed'
    | 'created_at'
    | 'updated_at'
  > {}

/**
 * User model class
 */
export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: string;
  declare email: string;
  declare password_hash: string;
  declare full_name: string | null;
  declare avatar_url: string | null;
  declare timezone: string;
  declare subscription_tier: 'free' | 'starter' | 'achiever' | 'visionary';
  declare subscription_status: 'active' | 'trialing' | 'past_due' | 'canceled';
  declare trial_ends_at: Date | null;
  declare subscription_ends_at: Date | null;
  declare stripe_customer_id: string | null;
  declare stripe_subscription_id: string | null;
  declare email_verified: boolean;
  declare onboarding_completed: boolean;
  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

/**
 * Initialize User model
 * @param sequelize - Sequelize instance
 * @returns User model
 */
export default function (sequelize: Sequelize): typeof User {
  User.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password_hash: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      full_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      avatar_url: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      timezone: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'UTC',
      },
      subscription_tier: {
        type: DataTypes.ENUM('free', 'starter', 'achiever', 'visionary'),
        allowNull: false,
        defaultValue: 'free',
      },
      subscription_status: {
        type: DataTypes.ENUM('active', 'trialing', 'past_due', 'canceled'),
        allowNull: false,
        defaultValue: 'active',
      },
      trial_ends_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      subscription_ends_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      stripe_customer_id: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      stripe_subscription_id: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      email_verified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      onboarding_completed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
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
      tableName: 'users',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          unique: true,
          fields: ['email'],
        },
        {
          unique: true,
          fields: ['stripe_customer_id'],
        },
      ],
    }
  );

  return User;
}
