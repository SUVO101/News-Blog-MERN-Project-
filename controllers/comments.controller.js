const CommentModel = require('../models/Comments.model');
const NewsModel = require('../models/News.model');
const { author } = require('./frontend.controller');
const allComment = async (req, res) => {
    try {
        let comments;
          if(req.user_role=='admin'){
             comments = await CommentModel.find().populate('article',
                {title:1}
            ).sort({createdAt:-1});
            //return res.json(comments);
          }else{
                const allArticles=await NewsModel.find({author:req.user_id},{_id:1}).sort({creatredAt:1});
                comments = await CommentModel.find({article:{$in:allArticles.map(article=>article._id)}}).populate('article',
                {title:1}).sort({createdAt:-1});
                //return res.json(comments);
          }
          res.render('admin/comments',{comments,messages: req.flash(),role: req.user_role});
    } catch (error) {
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
        //res.status(500).send({message:'Server Error',error:error.message});
    }
   //res.render('admin/comments',{role: req.user_role});
}

const updateComment = async (req, res) => {
    try {
        const comment=await CommentModel.findByIdAndUpdate(
            {_id:req.query.id},
            {status:req.query.status});
        if(!comment){
            req.flash('error', 'Comment not found.');
            return res.redirect('/admin/comments');
        }
        req.flash('success', 'Comment updated successfully.');
        return res.redirect('/admin/comments');
        //res.status(200).send({message:'Comment updated successfully'});
    } catch (error) {
        //res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const deleteComment = async (req, res) => {
    try {
        const comment=await CommentModel.findByIdAndDelete(req.params.id);
        if(!comment){
            req.flash('error', 'Comment not found.');
            return res.redirect('/admin/comments');
        }
        req.flash('success', 'Comment deleted successfully.');
        res.redirect('/admin/comments');
    } catch (error) {
       // res.status(500).send({message:'Server Error',error:error.message});
       res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

module.exports={
    allComment,
    updateComment,
    deleteComment
}


// multiple populate
// const comments = await CommentModel.find().populate(
//                 {
//                     path: 'article',
//                     select: 'title content',
//                     populate: { path: 'category', select: 'name' }
//                 })