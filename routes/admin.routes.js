const express=require('express');
const router=express.Router();
// user controller
const { loginPage,adminLogin,logout,allUser,adduserPage,adduser,updateUserPage,updateUser,deleteUser}=require('../controllers/user.controller');
// comments controller
const {allComment}=require('../controllers/comments.controller');
// article controller
const {allArticle,addArticlePage,addArticle,updateArticlePage,updateArticle,deleteArticle}=require('../controllers/article.controller');
// category controller
const {allCategory,addCategoryPage,addCategory,updateCategoryPage,updateCategory,deleteCategory}=require('../controllers/category.controller');
// login logout controller
const {dashboard,settings}=require('../controllers/adminExtra.controller');

// login logout routes
router.get('/', loginPage);
router.get('/logout', logout);

// admin normal routes
router.get('/index', adminLogin);
router.get('/dashboard', dashboard);
router.get('/settings', settings);

// user CRUD routes
router.get('/users', allUser);
router.get('/add-user', adduserPage);
router.post('/add-user', adduser);
router.get('/update-user/:id', updateUserPage);
router.post('/update-user/:id', updateUser);
router.get('/delete-user/:id', deleteUser);

// category CRUD routes
router.get('/categories', allCategory);
router.get('/add-category', addCategoryPage);
router.post('/add-category', addCategory);
router.get('/update-category/:id', updateCategoryPage);
router.post('/update-category/:id', updateCategory);
router.get('/delete-category/:id', deleteCategory);

// article CRUD routes
router.get('/articles', allArticle);
router.get('/add-article', addArticlePage);
router.post('/add-article', addArticle);
router.get('/update-article/:id', updateArticlePage);
router.post('/update-article/:id', updateArticle);
router.get('/delete-article/:id', deleteArticle);

// comments routes
router.get('/comments', allComment);

module.exports=router;