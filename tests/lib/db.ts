import { Client } from 'pg';

export async function getInviteTokenByEmail(email: string): Promise<string | null> {
  let connectionString = process.env.DATABASE_URL;
  
  const isCI = process.env.CI === 'true'; 

  if (!isCI && connectionString && connectionString.includes('Atmk-postgres')) {
     connectionString = connectionString.replace('Atmk-postgres', 'localhost');
  }
  const client = new Client({ connectionString });

  try {
    await client.connect();

    const res = await client.query(
      `SELECT token FROM "Invitation" WHERE email = $1`,
      [email]
    );

    if (res.rows.length > 0) {
      return res.rows[0].token;
    }
    return null;
  } catch (error) {
    console.error('DB Query Error:', error);
    return null;
  } finally {
    await client.end();
  }
}