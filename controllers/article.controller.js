const ArticleModel=require('../models/News.model');

const allArticle = async (req, res) => {
     res.render('admin/articles');
}

const addArticlePage = async (req, res) => {
    res.render('admin/articles/create');
}

const addArticle = async (req, res) => {
    
}

const updateArticlePage = async (req, res) => {
    res.render('admin/articles/update');
}

const updateArticle = async (req, res) => {
    
}

const deleteArticle = async (req, res) => {
    
}

module.exports={
    allArticle,
    addArticlePage,
    addArticle,
    updateArticlePage,
    updateArticle,
    deleteArticle
}
