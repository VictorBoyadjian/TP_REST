const products = require("../repository/product.repo");
const Product = require("../models/product.model");

exports.getAll = async (req, res) => {

  const productsList = await products.findAll();
  res.json(productsList);
};

exports.getById = async (req, res) => {
  const product = await products.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Produit introuvable" });
  res.json(product);
};

exports.create = async (req, res) => {
  const newProduct = new Product(
    null,
    req.body.description,
    req.body.price,
    req.body.quantity
  );

  const result = await products.create(newProduct);
  res.status(201).json(result);
};

exports.update = async (req, res) => {
  const product = await products.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Produit introuvable" });

  if(req.body.description) product.description = req.body.description;
  if(req.body.price) product.price = req.body.price;
  if(req.body.quantity) product.quantity = req.body.quantity;

  await products.update(product.id, product);
  res.json(product);
};

exports.remove = async (req, res) => {
  const product = await products.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Produit introuvable" });

  await products.remove(product.id);
  res.status(204).send();
};