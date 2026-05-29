import { categories, articles } from '../models/data.js';

export const listCategories = (req, res) => {
    res.json(categories);
};

export const getCategory = (req, res) => {
    const categoryId = parseInt(req.params.id, 10);
    const category = categories.find((item) => item.id === categoryId);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
};

export const getCategoryArticles = (req, res) => {
    const categoryId = parseInt(req.params.id, 10);
    const category = categories.find((item) => item.id === categoryId);
    if (!category) return res.status(404).json({ error: 'Category not found' });

    const relatedArticles = articles.filter((article) => article.categoryId === categoryId);
    res.json(relatedArticles);
};
