const CommentModel = require('../models/Comments.model');
const allComment = async (req, res) => {
   res.render('admin/comments',{role: req.user_role});
}

module.exports={
    allComment
}