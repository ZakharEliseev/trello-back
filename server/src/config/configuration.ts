export default () => ({
  port: parseInt(process.env.PORT, 10) || 3001,
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    username: process.env.DB_USERNAME || 'trello',
    password: process.env.DB_PASSWORD || 'trello_secret',
    database: process.env.DB_DATABASE || 'trello_db',
    synchronize: process.env.NODE_ENV !== 'production',
    logging: process.env.NODE_ENV === 'development',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback-secret',
    expiresIn: '7d',
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || '',
  },
});
