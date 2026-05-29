import express from 'express';
import {
    listCategories,
    getCategory,
    getCategoryArticles
} from '../controllers/categoryController.js';

const router = express.Router();

router.get('/', listCategories);
router.get('/:id', getCategory);
router.get('/:id/articles', getCategoryArticles);

export default router;
