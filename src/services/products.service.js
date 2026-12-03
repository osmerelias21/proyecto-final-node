import * as productsModel from '../models/products.model.js';

export const fetchAllProducts = async () => {
  return await productsModel.getAllProducts();
};

export const fetchProductById = async (id) => {
  const product = await productsModel.getProductById(id);

  if (!product) {
    const error = new Error('Producto no encontrado');
    error.status = 404;
    throw error;
  }

  return product;
};

export const addNewProduct = async (data) => {
  const { title, price, stock, category, description } = data;

  if (!title || price === undefined || price === null) {
    const error = new Error('El título y el precio son obligatorios');
    error.status = 400;
    throw error;
  }

  const newProduct = {
    title: String(title).trim(),
    price: Number(price),
    stock: stock !== undefined ? Number(stock) : 0,
    ...(category && { category: String(category).trim() }),
    ...(description && { description: String(description).trim() }),
  };

  return await productsModel.createProduct(newProduct);
};

export const removeProduct = async (id) => {
  const deleted = await productsModel.deleteProduct(id);

  if (!deleted) {
    const error = new Error('Producto no encontrado para eliminar');
    error.status = 404;
    throw error;
  }

  return { message: 'Producto eliminado correctamente' };
};