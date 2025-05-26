const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

console.log('process.env.DB_URI ', process.env.DB_URI, process.env.DB_NAME);

async function create() {
    let client = new Client({
        connectionString: process.env.DB_URI + '/postgres',
        // ssl: true
    });

    await client.connect()
    try {
        await client.query(`CREATE DATABASE "${process.env.DB_NAME}"`);
    } catch (e) {
        // Error will be thrown when database is existing
    }
    await client.end();

    async function createTable(client, query) {
        try {
            await client.query(query);
        } catch (e) {
            console.error('Error when creating table:', e);
        }
    }

    async function createIndex(client, query) {
        try {
            await client.query(query);
        } catch (e) {
            console.error('Index is created already', query);
        }
    }

    client = new Client({
        connectionString: process.env.DB_URI + `/${process.env.DB_NAME}`,
        // ssl: true,
    });

    await client.connect();


    await createTable(
        client,
        `
        CREATE TABLE IF NOT EXISTS countries (
            code VARCHAR(255) NOT NULL,
            PRIMARY KEY (code),
            name VARCHAR(255),
            total_clicks int NOT NULL,
            created_at timestamp with time zone,
            updated_at timestamp with time zone
        );
    `
    );

    await createIndex(client, `CREATE UNIQUE INDEX countries_code_idx ON countries (code);`);

    
    await createTable(
        client,
        `
        CREATE TABLE IF NOT EXISTS users (
            id serial,
            PRIMARY KEY (id),
            user_name VARCHAR(255),
            password VARCHAR(255) NOT NULL,
            email VARCHAR(255),
            twitter_id VARCHAR(255),
            country_code VARCHAR(255) NOT NULL,
            avatar VARCHAR(255),
            clicks int NOT NULL,
            CONSTRAINT fk_country_code FOREIGN KEY (country_code) REFERENCES countries (code),
            created_at timestamp with time zone,
            updated_at timestamp with time zone,
            deleted_at timestamp with time zone
        );
    `
    );

    await createIndex(client, `CREATE UNIQUE INDEX users_email_idx ON users (email);`);
    await createIndex(client, `CREATE UNIQUE INDEX users_twitter_id_idx ON users (twitter_id);`);
    await createIndex(client, `CREATE INDEX users_country_code_idx ON users (country_code);`);

    await createTable(
        client,
        `
        CREATE TABLE IF NOT EXISTS clicks (
            id serial,
            PRIMARY KEY (id),
            user_id int,
            country_code VARCHAR(255) NOT NULL,
            CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL,
            CONSTRAINT fk_country_code FOREIGN KEY (country_code) REFERENCES countries (code),
            clicks int NOT NULL,
            created_at timestamp with time zone,
            updated_at timestamp with time zone
        );
    `
    );

    await createIndex(client, `CREATE INDEX clicks_user_id_idx ON clicks (user_id);`);
    await createIndex(client, `CREATE INDEX clicks_country_code_idx ON clicks (country_code);`);


    await createTable(
        client,
        `
        CREATE TABLE IF NOT EXISTS refresh_tokens (
            id serial,
            PRIMARY KEY (id),
            user_id int NOT NULL,
            refresh_token VARCHAR(255) NOT NULL,
            user_agent VARCHAR(255) NOT NULL,
            created_at timestamp with time zone,
            updated_at timestamp with time zone,
            CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users (id)
        );
    `
    );

    await createIndex(client, `CREATE UNIQUE INDEX refresh_tokens_refresh_token_idx ON refresh_tokens (refresh_token);`);


    await client.end();
}

create();