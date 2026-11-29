//GAME ROUTES
//Registrerar endpoints och kopplar HTTP-metoder och URLer till controllerfunktionerna.

//Importer

//Importerar controllern som hanterar förfrågningar om spel
import { getGames, getGame, createGame, updateGame, deleteGame } from '../controllers/gameController.js';


//VALIDERING

//json Schema som beskriver vilken information som krävs för att skapa ett spel
//Fasifys använder schemat för validering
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

//JSON Schema som kontrollerar id i url
const idSchema = {
    //Validerar parametrar från url
    params: {
        //Anger att parametrarna ska vara ett objekt
        type: 'object',
        //Anger att id måste finnas med
        required: ['id'],
        //Egenskaper parametern ska ha
        properties: {
            //id ska vara ett heltal och får inte vara mindre än 1
            id: { type: 'integer', minimum: 1 }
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
    //Kopplar id-schemat till routen så att Fastify validerar id
    fastify.get('/games/:id', { schema: idSchema }, getGame);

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
    //Återanvänder samma json-schema som vid POST
    //Återanvänder schemat som kontrollerar id i url
    //Eftersom PUT uppdaterar hela spelobjektet behöver samma fält valideras
    //Fastify kontrollerar att ny information har rätt format
    //Om valideringen godkänns anropas funktionen updateGame från controllern
    fastify.put('/games/:id', {
        schema: {
            params: idSchema.params,
            body: gameSchema.body
        }
    }, updateGame);


    //DELETE-Ta bort data

    //DELETE route för att ta bort ett spel
    //:id anger vilket spel som ska tas bort
    //Kopplar id-schemat till routen så att Fastify validerar id
    fastify.delete('/games/:id', {schema: idSchema}, deleteGame);


}

