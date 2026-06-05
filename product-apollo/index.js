// ======================================
// IMPORTS
// ======================================
const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const jwt = require("jsonwebtoken");

// TypeDefs
const typeDefs = require("./schema/typeDefs");

// Resolvers
const resolvers = require("./resolvers/resolvers");

const JWT_SECRET = process.env.JWT_SECRET || "secret";

// ======================================
// CRÉATION DU SERVEUR APOLLO
// ======================================
const server = new ApolloServer({
  typeDefs,
  resolvers
});

// ======================================
// DÉMARRAGE DU SERVEUR
// ======================================
async function startServer() {

  const { url } = await startStandaloneServer(server, {

    listen: { port: 4000 },

    context: async ({ req }) => {
      const auth = req.headers.authorization || "";
      if (auth.startsWith("Bearer ")) {
        try {
          const user = jwt.verify(auth.slice(7), JWT_SECRET);
          return { user };
        } catch {}
      }
      return {};
    }
  });

  console.log(`Serveur Apollo lancé : ${url}`);
}

// Lancement
startServer();