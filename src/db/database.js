const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conexão com o banco de dados SQLite
const db = new sqlite3.Database(path.join(__dirname, '../database.sqlite'), (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite');
    }
});

// Criar tabela de usuários, se não existir
db.serialize(() => {
    db.run(`
           CREATE TABLE IF NOT EXISTS user (
               id INTEGER PRIMARY KEY AUTOINCREMENT,
               name TEXT NOT NULL,
               email TEXT UNIQUE NOT NULL,
               password TEXT NOT NULL
           )
       `, (err) => {
        if (err) {
            console.error('Erro ao criar tabela users:', err.message);
        } else {
            console.log('Tabela users criada ou já existe');
        }
    });

    db.run(`CREATE TABLE IF NOT EXISTS profile (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        education TEXT,
        bio TEXT,
        location TEXT,
        email TEXT,
        githubUrl TEXT,
        websiteUrl TEXT,
        whatsappUrl TEXT,
        avatarUrl TEXT
    )`, (err) => {
        if (err) {
            console.error('Erro ao criar tabela profiles:', err.message);
        } else {
            console.log('Tabela profiles criada ou já existe');
        }
    });

    db.run(`CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        subtitle TEXT,
        description TEXT,
        imageUrl TEXT,
        productionUrl TEXT,
        repositoryUrl TEXT,
        status TEXT,
        technologies json
    )`, (err) => {
        if (err) {
            console.error('Erro ao criar tabela projects:', err.message);
        } else {
            console.log('Tabela projects criada ou já existe');
        }
    });

    db.run(`CREATE TABLE IF NOT EXISTS technologies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        category TEXT,
        rangeValue INTEGER,
        rangeColor TEXT,
        imageUrl TEXT
    )`, (err) => {
        if (err) {
            console.error('Erro ao criar tabela technologies:', err.message);
        } else {
            console.log('Tabela technologies criada ou já existe');
        }
    });

    db.run(`CREATE TABLE IF NOT EXISTS tools(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        category TEXT,
        imageUrl TEXT,
        websiteUrl TEXT
    )`, (err) => {
        if (err) {
            console.error('Erro ao criar tabela tools:', err.message);
        } else {
            console.log('Tabela tools criada ou já existe');
        }
    });

    db.run(`CREATE TABLE IF NOT EXISTS category (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE   
    )`, (err) => {
        if (err) {
            console.error('Erro ao criar tabela category:', err.message);
        } else {
            console.log('Tabela category criada ou já existe');
        }
    });

    // Criar tabela de posts, se não existir
    db.run(`
           CREATE TABLE IF NOT EXISTS posts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                categoryId INTEGER,
                title TEXT NOT NULL,
                slug TEXT NOT NULL UNIQUE,
                content TEXT NOT NULL,
                author TEXT,
                status TEXT,
                featuredImage TEXT, 
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                foreign key (categoryId) references category(id)
           )    
         `, (err) => {
        if (err) {
            console.error('Erro ao criar tabela posts:', err.message);
        } else {
            console.log('Tabela posts criada ou já existe');
        }
    });
});


// Fechar a conexão com o banco de dados ao encerrar a aplicação
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Erro ao fechar o banco de dados:', err.message);
        }
        console.log('Conexão com o banco de dados fechada');
        process.exit(0);
    });
});

module.exports = db;