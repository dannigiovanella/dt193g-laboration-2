//Routes för spelhantering.
//Med url:er och HTTP-metoder

//Importer

//Importerar controllern som hanterar förfrågningar om spel
import { getGames, getGame, createGame, updateGame, deleteGame } from '../controllers/gameController.js';


//VALIDERING

//Fasifys schemafunktion för validering
//json Schema som beskriver vilken information som krävs för att skapa ett spel
const gameSchema = {
    //Anger att informationen som skickas ska vara ett json objekt
    body: {
        type: 'object',

        //Anger vilka fält som måste finnas med
        required: ['title', 'platform', 'release_year', 'rating', 'completed'],

        //Beskriver vilka fält som får skickas och vilken datatyp de ska ha
        //min-längd används för att undivka tomma fält
        properties: {
            //Spelets titel ska va textsträng
            title: { type: 'string', minLength: 1 },

            //Plattformen ska va en textsträng
            platform: { type: 'string', minLength: 1 },

            //Utgivningsår ska va ett heltal
            release_year: { type: 'integer' },

            //Betyget kan vara ett tal eller null om spelet inte har fått något betyg
            rating: { type: ['number', 'null'] },

            //Anger om spelet är färdigspelat eller inte med boolean
            completed: { type: 'boolean' }
        }
    }
};


//ROUTES OCH FUNKTIONER

//Registrerar routes för hantering av data
//Export för att kunna användas i server
export default async function gameRoutes(fastify) {

    //GET-Hämtar data

    //Route för att hämta alla spel
    //Fastify använder get() för att registrera en GET-route
    //När någon besöker /games anropas funktionen getGames i controllern
    fastify.get('/games', getGames);

    //Route för att hämta ett spel från dess id
    //Fastify använder get() för att registrera en GET-route
    //:id är en parameter för att ange spel-id i url
    fastify.get('/games/:id', getGame);

    //POST-LÄgger till data

    //POST-route för att lägga till ett spel
    fastify.post('/games', {
        //Kopplar json valideringsschema Schema till routen så att fastify validerar data
        //Om valideringen godkänns anropas funktionen createGame från controllern
        schema: gameSchema
    }, createGame);

    //PUT-Uppdaterar data

    //PUT route för att uppdatera ett spel
    // :id anger vilket spel som ska uppdateras
    fastify.put('/games/:id', {
        //Återanvänder samma json-schema som vid POST
        //Fastify kontrollerar att ny information har rätt format
        //Om valideringen godkänns anropas funktionen updateGame från controllern
        schema: gameSchema
    }, updateGame);


    //DELETE-Ta bort data

    //DELETE route för att ta bort ett spel
    //:id anger vilket spel som ska tas bort
    fastify.delete('/games/:id', deleteGame);


}

