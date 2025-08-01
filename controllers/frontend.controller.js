const NewsModel = require('../models/News.model');
const UserModel = require('../models/User.model');
const CommentModel = require('../models/Comments.model');
const CategoryModel = require('../models/Category.model');


const index= async(req,res)=>{
     try {
          const allArticles=await NewsModel.find().populate('author',{fullname:1}).populate('category',{name:1,slug:1}).sort({creatredAt:1});
          //return res.json(allArticles);
          res.render('index',{allArticles});
     } catch (error) {
          res.status(500).send({message:'Server Error',error:error.message});
     }
}

const category= async(req,res)=>{
     try {
          const category=await CategoryModel.findOne({slug:req.params.name});
         
          const allArticles=await NewsModel.find({category:category._id}).populate('author',{fullname:1}).populate('category',{name:1,slug:1}).sort({creatredAt:1});
          //return res.json(allArticles);
          res.render('category',{allArticles,category_name:category.name});
     } catch (error) {
          res.status(500).send({message:'Server Error',error:error.message});
     }
}

const singleArticle= async(req,res)=>{
     try {
          const article=await NewsModel.findById(req.params.id).populate('author',{fullname:1}).populate('category',{name:1,slug:1});
          res.render('single',{article});
     } catch (error) {
          res.status(500).send({message:'Server Error',error:error.message});
     }
}

const search= async(req,res)=>{
    try {
          const searchTerm=req.query.search;
          const allArticles=await NewsModel.find(
               {
                    $or:
                    [
                         {title:{$regex:searchTerm,$options:"i"}},
                         {content:{$regex:searchTerm,$options:"i"}}
                    ]
               }).populate('author',{fullname:1}).populate('category',{name:1,slug:1}).sort({creatredAt:1});
          //return res.json(allArticles);
          res.render('search',{allArticles,searchTerm});
     } catch (error) {
          res.status(500).send({message:'Server Error',error:error.message});
     }
}

const author= async(req,res)=>{
     try {
          const allArticles=await NewsModel.find({author:req.params.name}).populate('author',{fullname:1}).populate('category',{name:1,slug:1}).sort({creatredAt:1});
          //return res.json(allArticles);
          res.render('author',{allArticles,author_name:allArticles[0].author.fullname});
     } catch (error) {
          res.status(500).send({message:'Server Error',error:error.message});
     }
}

const singleComment= async(req,res)=>{
     res.render('single');
}

module.exports={
    index,
    category,
    singleArticle,
    search,
    author,
    singleComment
}