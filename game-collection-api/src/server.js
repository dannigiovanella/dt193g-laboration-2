//SERVER
//Startar Fastify-servern, ansluter till databasen och registrerar API routes.


//Importer

//Hämtar Fastify
import Fastify from 'fastify';

//Hämtar anslutningen till databasen (pool hanterar databasanslutningarna)
import pool from './config/database.js';

//Hämtar routes för spelhantering
import gameRoutes from './routes/gameRoutes.js';

//Hämtar CORS-plugin till Fastify för att tillåta anrop från andra origins
import cors from '@fastify/cors';


//SERVER

//Skapar en ny Fastify server
const fastify = Fastify({
    //Aktiverar loggning av exempelvis inkommande förfrågningar och fel med fastifyis inbyggda funktion
    logger: true
});

//Registrerar CORS och tillåter anrop från GameShelf under utveckling
await fastify.register(cors, {
    // Tillåter både lokal utveckling och den publicerade webbplatsen
    origin: [
        'http://localhost:5173',
        'https://fullstack-lab3.vercel.app'
    ],
    //Tillåter de HTTP-metoder som används av API:et
    methods: ['GET', 'POST', 'PUT', 'DELETE']
});


//Skapar en första route för startsida och skriver ut meddelande i json
fastify.get('/', async function (request, reply) {
    return { message: 'Välkommen till Game Collection' };
});

//Funktion som startar servern
const start = async () => {
    try {
        //Test för anslutning till databasen
        await pool.query('SELECT NOW()');
        //Skriver ut meddelande om anslutning fungerar
        console.log('Anslutningen till databasen fungerar!');

        //Registrerar routes i Fastify
        await fastify.register(gameRoutes);

        //Hämtar porten från Render eller använder port 3000 lokalt
        const port = process.env.PORT || 3000;

        //Startar servern och gör den tillgänglig utanför lokalt
        await fastify.listen({
            port: port,
            host: '0.0.0.0'
        });

        //Skriver ut serverns port i konsolen
        console.log(`Servern körs på port ${port}`);

    } catch (error) {
        //skriver ut eventuella fel i Fastifys logg
        fastify.log.error(error);

        //Avslutar programmet om servern inte kan startas
        process.exit(1);
    }
};

//Kör startfunktion
start();


