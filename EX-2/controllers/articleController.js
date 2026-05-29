import { articles, categories, journalists } from '../models/data.js';

const getCategoryById = (id) => categories.find((category) => category.id === id);
const getJournalistById = (id) => journalists.find((journalist) => journalist.id === id);

export const listArticles = (req, res) => {
    const { categoryId, journalistId } = req.query;
    let result = articles;

    if (categoryId) {
        result = result.filter((article) => article.categoryId === parseInt(categoryId, 10));
    }
    if (journalistId) {
        result = result.filter((article) => article.journalistId === parseInt(journalistId, 10));
    }

    res.json(result.map((article) => ({
        ...article,
        category: getCategoryById(article.categoryId),
        journalist: getJournalistById(article.journalistId)
    })));
};

export const getArticle = (req, res) => {
    const articleId = parseInt(req.params.id, 10);
    const article = articles.find((item) => item.id === articleId);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    res.json({
        ...article,
        category: getCategoryById(article.categoryId),
        journalist: getJournalistById(article.journalistId)
    });
};

export const createArticle = (req, res) => {
    const { title, content, journalistId, categoryId } = req.body;
    if (!title || !content || !journalistId || !categoryId) {
        return res.status(400).json({ error: 'Title, content, journalistId, and categoryId are required' });
    }

    const author = getJournalistById(journalistId);
    const category = getCategoryById(categoryId);
    if (!author || !category) {
        return res.status(400).json({ error: 'Valid journalistId and categoryId are required' });
    }

    const newArticle = {
        id: articles.length ? Math.max(...articles.map((item) => item.id)) + 1 : 1,
        title,
        content,
        journalistId,
        categoryId
    };
    articles.push(newArticle);
    res.status(201).json(newArticle);
};

export const updateArticle = (req, res) => {
    const articleId = parseInt(req.params.id, 10);
    const article = articles.find((item) => item.id === articleId);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    const { title, content, journalistId, categoryId } = req.body;
    if (title) article.title = title;
    if (content) article.content = content;
    if (journalistId) {
        const author = getJournalistById(journalistId);
        if (!author) return res.status(400).json({ error: 'journalistId must reference an existing journalist' });
        article.journalistId = journalistId;
    }
    if (categoryId) {
        const category = getCategoryById(categoryId);
        if (!category) return res.status(400).json({ error: 'categoryId must reference an existing category' });
        article.categoryId = categoryId;
    }

    res.json(article);
};

export const deleteArticle = (req, res) => {
    const articleId = parseInt(req.params.id, 10);
    const index = articles.findIndex((item) => item.id === articleId);
    if (index === -1) return res.status(404).json({ error: 'Article not found' });
    articles.splice(index, 1);
    res.status(204).send();
};
