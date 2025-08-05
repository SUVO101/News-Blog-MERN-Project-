const ArticleModel=require('../models/News.model');
const CategoryModel=require('../models/Category.model');
const fs=require('fs');

const allArticle = async (req, res) => {
    try {
        let articles;
        if(req.user_role=='admin'){
            articles = await ArticleModel.find().
            populate('category','name').
            populate('author','fullname');
        }else{
            articles = await ArticleModel.find({
                author:req.user_id
            }).
            populate('category','name').
            populate('author','fullname');
        }
        
        res.render('admin/articles/index',{articles , messages: req.flash(),role: req.user_role });
        //res.json(articles);
    } catch (error) {
        // res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const addArticlePage = async (req, res) => {
    try {
        const category=await CategoryModel.find();
        //res.json(category);
        res.render('admin/articles/create',{category,role: req.user_role});
    } catch (error) {
        //res.staus(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const addArticle = async (req, res) => {
    //console.log(req.body,req.file);
    //res.json(req.body)
    try {
        const article = await ArticleModel.create({
            title:req.body.title,
            content:req.body.content,
            category:req.body.category,
            author:req.user_id,
            image:req.file.filename
        });

        if(!article){
            req.flash('error', 'Article not added.');
            return res.redirect('/admin/articles');
        }
        req.flash('success', 'Article added successfully.');
        res.redirect('/admin/articles');

    } catch (error) {
       // res.staus(500).send({message:'Server Error',error:error.message});
       res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const updateArticlePage = async (req, res) => {
    try {
        const article=await ArticleModel.findById(req.params.id);
        const category=await CategoryModel.find();
        if(!article){
            req.flash('error', 'Article not found.');
            return res.redirect('/admin/articles');
        }
        res.render('admin/articles/update',{article,category,role: req.user_role});
    } catch (error) {
        //res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
    //res.render('admin/articles/update');
}

const updateArticle = async (req, res) => {
    try {
        const article = await ArticleModel.findById(req.params.id);
        if(!article){
            req.flash('error', 'Article not found.');
            return res.redirect('/admin/articles');
        }
        article.title=req.body.title || article.title;
        article.content=req.body.content || article.content;
        article.category=req.body.category || article.category;
         // Check if new file uploaded
        if (req.file && req.file.filename) {
            // Delete old image
            try {
                fs.unlinkSync('public/uploads/' + article.image);
            } catch (err) {
                console.warn('Old image delete failed:', err.message);
            }
            article.image = req.file.filename || article.image;
        }
        const updatedArticle = await article.save();
        if(!updatedArticle){
            req.flash('error', 'Article not updated.');
            return res.redirect('/admin/articles');
        }
        req.flash('success', 'Article updated successfully.');
        res.redirect('/admin/articles');
    } catch (error) {
        //res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const deleteArticle = async (req, res) => {
    try {
        const article = await ArticleModel.findById(req.params.id);
        if(!article){
            req.flash('error', 'Article not found.');
            return res.redirect('/admin/articles');
        }
        // delete image from server
        try {
            fs.unlinkSync('public/uploads/' + article.image);
        } catch (err) {
            console.warn('Old image delete failed:', err.message);
        }
        // delete article from database
        await article.deleteOne();
        req.flash('success', 'Article deleted successfully.');
        res.redirect('/admin/articles');
    } catch (error) {
       // res.status(500).send({message:'Server Error',error:error.message});
       res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

module.exports={
    allArticle,
    addArticlePage,
    addArticle,
    updateArticlePage,
    updateArticle,
    deleteArticle
}
