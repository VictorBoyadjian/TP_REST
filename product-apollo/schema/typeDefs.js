const typeDefs = `#graphql

  # ===============================
  # TYPE PRODUCT
  # ===============================
  type Product {
    id: Int
    description: String
    price: Float
    quantity: Int
    createdAt: String
  }

  # ===============================
  # TYPE AUTH
  # ===============================
  type AuthPayload {
    token: String
  }

  # ===============================
  # QUERIES
  # ===============================
  type Query {

    # Retourne tous les produits
    products: [Product]

    # Retourne un produit par ID
    product(id: Int!): Product
  }

  # ===============================
  # MUTATIONS
  # ===============================
  type Mutation {

    # Créer un compte
    register(username: String!, password: String!): String

    # Se connecter et obtenir un token
    login(username: String!, password: String!): AuthPayload

    # Ajouter un produit (authentifié)
    addProduct(
      description: String!
      price: Float!
      quantity: Int!
    ): Product

    # Supprimer un produit (authentifié)
    deleteProduct(id: Int!): String
  }
`;

module.exports = typeDefs;