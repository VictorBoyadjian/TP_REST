const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../db');
const productRepository = require("../repository/product.repo");

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

function requireAuth(context) {
  if (!context.user) throw new Error('Non authentifié');
}

// ======================================
// RESOLVERS
// ======================================
const resolvers = {

  // =========================
  // QUERIES
  // =========================
  Query: {

    // Retourne tous les produits
    products: () => {
      return productRepository.findAll();
    },

    // Retourne un produit par ID
    product: (_, args) => {
      return productRepository.findById(args.id);
    }
  },

  // =========================
  // MUTATIONS
  // =========================
  Mutation: {

    // Créer un compte
    register: async (_, { username, password }) => {
      const hash = await bcrypt.hash(password, 10);
      try {
        await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash]);
        return 'Utilisateur créé';
      } catch {
        throw new Error('Username déjà utilisé');
      }
    },

    // Se connecter
    login: async (_, { username, password }) => {
      const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
      if (!rows.length) throw new Error('Identifiants invalides');

      const valid = await bcrypt.compare(password, rows[0].password);
      if (!valid) throw new Error('Identifiants invalides');

      const token = jwt.sign(
        { id: rows[0].id, username: rows[0].username },
        JWT_SECRET,
        { expiresIn: '1h' }
      );
      return { token };
    },

    // Ajouter un produit (authentifié)
    addProduct: (_, args, context) => {
      requireAuth(context);

      const product = {
        id: args.id,
        description: args.description,
        price: args.price,
        quantity: args.quantity,
        createdAt: args.createdAt
      };

      return productRepository.create(product);
    },

    // Supprimer un produit (authentifié)
    deleteProduct: (_, args, context) => {
      requireAuth(context);

      return productRepository.remove(args.id);
    }
  }
};

module.exports = resolvers;