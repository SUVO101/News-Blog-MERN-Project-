const NewsModel = require('../models/News.model');
const UserModel = require('../models/User.model');
const CommentModel = require('../models/Comments.model');
const CategoryModel = require('../models/Category.model');


const index= async(req,res)=>{
    res.render('index');
}

const category= async(req,res)=>{
     res.render('category');
}

const singleArticle= async(req,res)=>{
     res.render('single');
}

const search= async(req,res)=>{
     res.render('search');
}

const author= async(req,res)=>{
     res.render('author');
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