const CommentModel = require('../models/Comments.model');
const allComment = async (req, res) => {
   res.render('admin/comments');
}

module.exports={
    allComment
}