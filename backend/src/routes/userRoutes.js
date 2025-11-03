import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { saveComparison, getComparisons, deleteComparison, getShareByShortId } from '../controllers/userController.js';

const router = Router();

router.post('/save-comparison', requireAuth, saveComparison);
router.get('/get-comparisons', requireAuth, getComparisons);
router.delete('/delete-comparison/:id', requireAuth, deleteComparison);
router.get('/share/:shortId', getShareByShortId);

export default router;


