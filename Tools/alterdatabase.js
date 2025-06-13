const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

async function alter() {
    async function alterTable(client, query) {
        try {
            await client.query(query);
        } catch (e) {
            console.error('Error when altering table:', e);
        }
    }

    client = new Client({
        connectionString: process.env.DB_URI + `/${process.env.DB_NAME}`,
        ssl: true,
    });

    await client.connect();
  
    await alterTable(
        client,
        `
        ALTER TABLE IF EXISTS users
        ADD COLUMN name VARCHAR(255);
        `
    );

    await client.end();
}

alter();