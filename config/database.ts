import { Sequelize } from 'sequelize';

// Database configuration
const config = {
  development: {
    url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/vision_achiever_dev',
    dialect: 'postgres' as const,
    dialectOptions: {
      ssl: process.env.DATABASE_SSL === 'true' ? {
        require: true,
        rejectUnauthorized: false
      } : false
    },
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  },
  test: {
    url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/vision_achiever_test',
    dialect: 'postgres' as const,
    logging: false
  },
  production: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres' as const,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    logging: false,
    pool: {
      max: 20,
      min: 5,
      acquire: 30000,
      idle: 10000
    }
  }
};

const env = (process.env.NODE_ENV || 'development') as keyof typeof config;
const dbConfig = config[env];

// Create Sequelize instance
const sequelize = new Sequelize(dbConfig.url!, {
  dialect: dbConfig.dialect,
  dialectOptions: dbConfig.dialectOptions,
  logging: dbConfig.logging,
  pool: dbConfig.pool
});

export { sequelize, config };
export default sequelize;
