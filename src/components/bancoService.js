import { Database } from '@sqlitecloud/drivers';

const DATABASE_URL =
  'sqlitecloud://cuimtudrok.g4.sqlite.cloud:8860/asclerispo.sqlite?apikey=a5aa6cQEt8csexbp4Rpz98PYb1YMhauwPT5c3uaUYQk';

export async function withDatabase(operation) {
  const db = new Database(DATABASE_URL);

  try {
    return await operation(db);
  } finally {
    db.close();
  }
}
