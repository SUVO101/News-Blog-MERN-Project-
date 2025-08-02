const mongoose = require('mongoose');
const moment=require('moment');

const commentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    article: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'News',
        required: true,
    },
    comment:{
        type: String,
        required: true
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
        required: true
    }

});

commentSchema.virtual('createdAtFormatted').get(function() {
  return moment(this.createdAt).fromNow();
});
commentSchema.set('toJSON',
     {  virtuals: true,
        transform: function(doc, ret) {
        delete ret.id;
        return ret;
        }

      }
);


module.exports = mongoose.model('Comments', commentSchema);
