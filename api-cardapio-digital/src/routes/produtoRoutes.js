import { Router } from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProductsByName, // Alteração: Importação da função de busca por nome
} from '../controller/produtoController.js';

const router = Router();

router.get('/', getAllProducts);        // GET /products
router.get('/:id', getProductById);     // GET /products/:id (com validações)
// Alteração: Adicionei a rota GET /products/search para pesquisa por nome.
// Motivo: Expor o endpoint de busca por nome para o frontend.
router.get('/search', searchProductsByName); // GET /products/search?name=

// CRUD completo
router.post('/', createProduct);        // POST /products
router.put('/:id', updateProduct);      // PUT /products/:id
router.delete('/:id', deleteProduct);   // DELETE /products/:id

export default router;
