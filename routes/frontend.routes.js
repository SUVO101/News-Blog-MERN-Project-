const express=require('express');
const router=express.Router();
const {index,category,singleArticle,search,author,singleComment}=require('../controllers/frontend.controller');
const {fetchFrontendSidebar,fetchFrontendCategory,fetchWebsiteSettings}=require('../middlewares/fetchFrontendSidebar.middleware');

router.use(fetchFrontendSidebar,fetchFrontendCategory,fetchWebsiteSettings);
// frond end routes
router.get('/',index);
router.get('/category/:name',category);
router.get('/singleArticle/:id',singleArticle);
router.get('/search',search);
router.get('/author/:name',author);
router.post('/singleArticle/:id/comment',singleComment);

router.use((req, res, next) => {
    if(req.url.startsWith('/admin')) return next();
   res.render('PageNotFound',{layout:false});
})

module.exports=router;

// ------------------------- my observation ------------------------
// router.get('/singleArticle/:id',singleArticle); if a route contains : then it is dynamic so page do not support styles