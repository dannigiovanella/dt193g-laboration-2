
//GAME MODEL
//Hanterar SQL-frågor för att hämta, lägga till, uppdatera och ta bort spel i databasen

//Importerar databasanslutningen 
import pool from '../config/database.js';


///// GET - Funktioner för att hämta data ///////

//Hämtar alla spel från databasen
export const getAllGames = async () => {
    //Hämtar alla rader från tabellen games
    const result = await pool.query('SELECT * FROM games');

    //Returnerar spelen
    return result.rows;
};


//Hämtar ett spel från databasen med hjälp av dess ID
export const getGameById = async (id) => {

    //Skickar sql-fråga till PostgreSQL för att hitta spel med rätt id
    //Hämtar spelet med angivet id med WHERE
    //$1 är placeholder som ersätts med värdet från parametern id
    //Skickar in id separat från sql frågan för att undvika injektion
    const result = await pool.query(
        'SELECT * FROM games WHERE id = $1', [id]
    );
    //Hämtar den första raden
    //Returnerar spelet om det hittades, eller null
    return result.rows[0] || null;
};


//POST - Funktion för att lägga till data

//Lägger till ett nytt spel i databasen
//Funktionen tar emot ett objekt med information om spelet
export const addGame = async (game) => {

    //Skickar en sql-fråga till Postgres för att spara det nya spelet
    //INSERT INTO används för att lägga till en ny rad i tabellen games
    //Anger vilka kolumner som ska få värden
    //VALUES anger vilka värden som ska sparas i respektive kolumn. $1 till $5 är placeholders
    //RETURNING  gör att postgre skickar tillbaka den nya raden
    //Skickar spelinformationen som värden till sql-frågan för att undvika injections
    //pg kopplar ihop varje värde med rätt placeholder i sql-frågan
    const result = await pool.query(
        `INSERT INTO games (title, platform, release_year, rating, completed)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`, [game.title, game.platform, game.release_year, game.rating, game.completed]
    );
    //Returner spelet från databasen
    //rows[0] hämtar första raden eftersom INSERT bara skapar ett spel
    return result.rows[0];
};


//PUT - Uppdatera data

//Uppdaterar informationen om ett spel i databasen
//Funktion tar emot spelets id och ett objekt med ny information
export const updateGame = async (id, game) => {
    //Skickar en sql-fråga till Postgre för att uppdatera spelet
    const result = await pool.query(
        //UPDATE anger vilken tabell som ska uppdateras
        //SET anger vilka kolumner som ska få nya värden (med placeholders)
        //WHERE är id't som avgör vilket spel som ska uppdateras
        `UPDATE games
        SET title = $1,
            platform = $2,
            release_year = $3,
            rating = $4,
            completed = $5
        WHERE id = $6
        RETURNING *`,
        //Skickar in de nya värdena i samma ordning som platshållarna
        //Det sista värdet är id´t som avgör vilket spel som ska uppdateras
        [game.title,
        game.platform,
        game.release_year,
        game.rating,
        game.completed,
            id
        ]
    );
    //Returnerar det uppdaterade spelet eller null om inget spel hittas
    return result.rows[0] || null;
};

//DELETE -Ta bort data

//Tar bort ett spel från databasen med hjälp av dess id
export const deleteGame = async (id) => {
    //Skickar en sql-fråga till Postgre för att ta bort spelet
    const result = await pool.query(
        //DELETE FROM används för att ta bort en rad från tabellen games
        //WHERE gör att spelet med rätt id tas bort
        //RETURNING * gör så databasen skickar tillbaka borttagen rad
        //Skickar in id separat från SQL-frågan för att skydda mot injection
        'DELETE FROM games WHERE id = $1 RETURNING *', [id]
    );
    //Returnerar den borttagna raden eller null om inget spel hittas
    return result.rows[0] || null;
};


