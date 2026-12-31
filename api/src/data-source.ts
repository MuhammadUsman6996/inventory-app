import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Product } from './products/product.entity.js'

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Product],
  migrations: ['dist/migrations/*.js'],
  synchronize: false,
});