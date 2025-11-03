import { Router } from 'express';
import { searchProducts, suggestions } from '../controllers/searchController.js';

const router = Router();

router.get('/search', searchProducts);
router.get('/suggestions', suggestions);

export default router;


