import { defineRelations } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

const relations = defineRelations(schema);

export const db = drizzle(process.env.DATABASE_URL!, { relations });
