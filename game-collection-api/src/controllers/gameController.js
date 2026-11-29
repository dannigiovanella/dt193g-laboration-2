
//Controller för spelhantering.
//Hanterar förfrågningar från routes, anropar funktioner i modellen och skickar tillbaka svar till klienten.

//Importer
//Importerar funktionen som hämtar alla spel från modellen
import { getAllGames, getGameById, addGame, updateGame as updateGameInDatabase, deleteGame as deleteGameFromDatabase } from '../models/gameModel.js';

//GET - Hämtar data

//Hämtar och returnerar alla spel
//Fastify använder request och reply för att hantera förfrågningar och svar
export const getGames = async (request, reply) => {
    try {
        //Hämtar alla spel från databasen
        const games = await getAllGames();

        //Skickar tillbaka spelen som JSON
        return reply.send(games);

    } catch (error) {
        //Skriver ut felet i Fastifys logg
        request.log.error(error);

        //Skickar ett felmeddelande om nåt går fel
        return reply.code(500).send({
            error: 'Det gick inte att hämta spelen.'
        });
    }
};


//Hämtar ett specifikt spel med dess id
export const getGame = async (request, reply) => {
    try {
        //Hämtar id från url parameter
        const id = request.params.id;

        //Hämtar spelet från databasen med hjälp av dess id
        const game = await getGameById(id);

        //Kontrollerar om spelet inte finns i databasen
        if (!game) {
            //Skickar felkod 404 och felmeddelande om spelet inte hittades
            return reply.code(404).send({
                error: 'Spelet kunde inte hittas.'
            });
        }

        //Skickar tillbaka det hittade spelet i json
        return reply.send(game);

    } catch (error) {
        //Vid fel skrivs felet i fastifys logg
        request.log.error(error);

        //Skickar felkod 500 och ett felmeddelande om något är fel
        return reply.code(500).send({
            error: 'Det gick inte att hämta spelet.'
        });
    }
};

//POST - Lägger till data

//Funktion som hanterar förfrågningar om att lägga till ett nytt spel
//Anropas från POST routen i gameRoutes.js när validering godkänts
export const createGame = async (request, reply) => {
    try {
        //Hämtar informationen om spelet från body
        const game = request.body;

        //Skickar spelinformationen till modellen som sparar spel i databasen
        const newGame = await addGame(game);

        //Skickar tillbaka det nya spelet som json med statuskod 201
        return reply.code(201).send(newGame);

    } catch (error) {
        //Skriver ut felet i Fastifys logg vid fel
        request.log.error(error);

        //Skickar ett felmeddelande om spelet inte kunde sparas med statuskod 500
        return reply.code(500).send({
            error: 'Det gick inte att lägga till spelet.'
        });
    }
};


//UPDATE - Uppdaterar data

//Funktion som hanterar PUT förfrågningar för att uppdatera spel
export const updateGame = async (request, reply) => {
    try {
        //Hämtar id från url parametrar
        const id = request.params.id;

        //Hämtar ny spelinformation från body
        const game = request.body;

        //Skickar id och den nya informationen till modellen
        const updatedGame = await updateGameInDatabase(id, game);

        //Kontrollerar om spelet inte finns i databasen
        if (!updatedGame) {
            //Om inte spel hittas skickas statuskod 404 och ett felmeddelande
            return reply.code(404).send({
                error: 'Spelet kunde inte hittas.'
            });
        }

        //Skickar tillbaka det uppdaterade spelet som json
        return reply.send(updatedGame);

    } catch (error) {
        //Vid fel skrivs ut felet i Fastifys logg
        request.log.error(error);

        //skickar statuskod 500 och felmeddelande om uppdateringen misslyckas
        return reply.code(500).send({
            error: 'Det gick inte att uppdatera spelet.'
        });
    }
};


//DELETE - Ta bort data


//Funktion som hanterar DELETE förfrågningar för att ta bort spel
export const deleteGame = async (request, reply) => {
    try {
        //Hämtar id från url parametrar
        const id = request.params.id;

        //Skickar id till modellen för att ta bort spelet från databasen
        const deletedGame = await deleteGameFromDatabase(id);

        //Kontrollerar om spelet inte finns i databasen
        if (!deletedGame) {
            //Skickar statuskod 404 om spelet inte hittades med ett felmeddelande
            return reply.code(404).send({
                error: 'Spelet kunde inte hittas.'
            });
        }

        //Skickar tillbaka informationen om det borttagna spelet som json med meddelande
        return reply.send({
            message: 'Spelet har tagits bort.',
            game: deletedGame
        });

    } catch (error) {
        //Vid fel skrivs felet ut i Fastifys logg
        request.log.error(error);

        //Felmeddelande om borttagningen misslyckas
        return reply.code(500).send({
            error: 'Det gick inte att ta bort spelet.'
        });
    }
};
