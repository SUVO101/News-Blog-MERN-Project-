const NewsModel = require('../models/News.model');
const WebsiteSettingsModel=require('../models/Settings.model');
// const CategoryModel = require('../models/Category.model');
// const UserModel = require('../models/User.model');

const fetchFrontendSidebar = async (req, res, next) => {
    const recentNews = await NewsModel.find({}, { content: 0 }).limit(5).populate('category',{name:1,slug:1}).sort({ createdAt: -1 });
    res.locals.recentNews = recentNews;
    // res.locals.categories = categories;
    // res.locals.users = users;
    next();
};

const fetchFrontendCategory = async (req, res, next) => {
    // const fetchCategory = await NewsModel.find({}, { content: 0 }).populate('category',{name:1,slug:1}).select('category.name category.slug').sort({ createdAt: -1 }).distinct('category');
    const fetchCategory = await NewsModel.aggregate([
            {
                $lookup: {
                from: 'categories', // collection name (usually lowercase plural)
                localField: 'category',
                foreignField: '_id',
                as: 'category'
                }
            },
            { $unwind: '$category' },
            {
                $group: {
                _id: '$category._id',
                name: { $first: '$category.name' },
                slug: { $first: '$category.slug' }
                }
            },
            { $sort: { name: 1 } } // optional
            ]);
    // returns array of objects. each object contains _id, name, slug of category

    res.locals.fetchCategory = fetchCategory;
    // res.locals.categories = categories;
    // res.locals.users = users;
    next();
};

const fetchWebsiteSettings=async(req,res,next)=>{
    const websiteSettings=await WebsiteSettingsModel.findOne();
    res.locals.websiteSettings=websiteSettings;
    next();
}

module.exports = {fetchFrontendSidebar,fetchFrontendCategory,fetchWebsiteSettings};