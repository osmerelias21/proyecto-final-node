import * as productsService from '../services/products.service.js';

export const getProducts = async (req, res) => {
  try {
    const products = await productsService.fetchAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productsService.fetchProductById(id);
    res.status(200).json(product);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const created = await productsService.addNewProduct(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await productsService.removeProduct(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};