const express=require('express');
const router=express.Router();
// user controller
const { loginPage,adminLogin,logout,allUser,adduserPage,adduser,updateUserPage,updateUser,deleteUser}=require('../controllers/user.controller');
// comments controller
const {allComment,updateComment,deleteComment}=require('../controllers/comments.controller');
// article controller
const {allArticle,addArticlePage,addArticle,updateArticlePage,updateArticle,deleteArticle}=require('../controllers/article.controller');
// category controller
const {allCategory,addCategoryPage,addCategory,updateCategoryPage,updateCategory,deleteCategory}=require('../controllers/category.controller');
// login logout controller
const {dashboard,settings,addSettings}=require('../controllers/adminExtra.controller');

// multer middleware
const upload = require('../middlewares/multer.middleware');
// isLogin middleware
const isLogin=require('../middlewares/isLogin.middleware');
const { fetchWebsiteSettings } = require('../middlewares/fetchFrontendSidebar.middleware');

router.use(fetchWebsiteSettings);

// login logout routes
router.get('/', loginPage);
router.get('/logout', logout);

// admin normal routes
router.post('/login', adminLogin);
router.get('/dashboard',isLogin , dashboard);
router.get('/settings',isLogin , settings);
router.post('/settings',isLogin ,upload.single('website_logo'), addSettings);

// user CRUD routes
router.get('/users', isLogin , allUser);
router.get('/add-user', isLogin ,adduserPage);
router.post('/add-user', isLogin ,adduser);
router.get('/update-user/:id', isLogin ,updateUserPage);
router.post('/update-user/:id', isLogin ,updateUser);
router.get('/delete-user/:id', isLogin ,deleteUser);

// category CRUD routes
router.get('/categories', isLogin ,allCategory);
router.get('/add-category', isLogin ,addCategoryPage);
router.post('/add-category', isLogin ,addCategory);
router.get('/update-category/:id', isLogin ,updateCategoryPage);
router.post('/update-category/:id', isLogin ,updateCategory);
router.get('/delete-category/:id', isLogin ,deleteCategory);

// article CRUD routes
router.get('/articles', isLogin ,allArticle);
router.get('/add-article', isLogin ,addArticlePage);
router.post('/add-article',isLogin ,upload.single('article_image'), addArticle);
router.get('/update-article/:id',isLogin , updateArticlePage);
router.post('/update-article/:id',isLogin ,upload.single('article_image'), updateArticle);
router.get('/delete-article/:id',isLogin , deleteArticle);

// comments routes
router.get('/comments', isLogin,allComment);
router.get('/update-comment', isLogin,updateComment);
router.get('/delete-comment/:id', isLogin,deleteComment);

// testing flash
// router.get('/test-flush', (req,res)=>{
//     req.flash('success','hello world');
//     req.flash('success','hello world22');
//     req.flash('error','error message');
//     res.send(req.flash()); 
// });

// for invalid routes
router.use((req, res, next) => {
   res.render('admin/PageNotFound',{layout:false});
})


module.exports=router;