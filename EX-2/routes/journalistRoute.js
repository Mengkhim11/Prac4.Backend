import express from 'express';
import {
    listJournalists,
    getJournalist,
    getJournalistArticles
} from '../controllers/journalistController.js';

const router = express.Router();

router.get('/', listJournalists);
router.get('/:id', getJournalist);
router.get('/:id/articles', getJournalistArticles);

export default router;
