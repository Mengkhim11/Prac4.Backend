import { journalists, articles } from '../models/data.js';

export const listJournalists = (req, res) => {
    res.json(journalists);
};

export const getJournalist = (req, res) => {
    const journalistId = parseInt(req.params.id, 10);
    const journalist = journalists.find((item) => item.id === journalistId);
    if (!journalist) return res.status(404).json({ error: 'Journalist not found' });
    res.json(journalist);
};

export const getJournalistArticles = (req, res) => {
    const journalistId = parseInt(req.params.id, 10);
    const journalist = journalists.find((item) => item.id === journalistId);
    if (!journalist) return res.status(404).json({ error: 'Journalist not found' });

    const relatedArticles = articles.filter((article) => article.journalistId === journalistId);
    res.json(relatedArticles);
};
