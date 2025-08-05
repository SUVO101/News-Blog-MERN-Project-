const { default: slugify } = require('slugify');
const categoryModel=require('../models/Category.model');
const NewsModel=require('../models/News.model');
const allCategory=async(req,res)=>{
    try {
        const all_category=await categoryModel.find();
         
         res.render('admin/category/',{all_category,messages: req.flash(),role: req.user_role });
    } catch (error) {
        //res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const addCategoryPage=async(req,res)=>{
    res.render('admin/category/create',{role: req.user_role});
}

const addCategory=async(req,res)=>{
    try {
        const category=await categoryModel.create(req.body);
        if(!category){
            //return res.status(400).send({message:'Category not created',error:'Invalid request'});
            req.flash('error', 'Category not added.');
            return res.redirect('/admin/categories');
        }
        //res.json({message:'Category added successfully'});
        req.flash('success', 'Category added successfully');
        res.redirect('/admin/categories');
    } catch (error) {
          //res.status(500).send({message:'Server Error',error:error.message});
          res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const updateCategoryPage=async(req,res)=>{
    try {
        const category=await categoryModel.findById(req.params.id);
        if(!category){
            req.flash('error', 'Category not found.');
            return res.redirect('/admin/categories');
        }
        //res.json(category)
        res.render('admin/category/update',{category,role: req.user_role});
    } catch (error) {
       // res.status(500).send({message:'Server Error',error:error.message});
       res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const updateCategory=async(req,res)=>{
    try {
        const category=await categoryModel.findByIdAndUpdate(req.params.id,{
            name:req.body.name,
            description:req.body.description,
            slug:slugify(req.body.name, { lower: true }),
        });
        if(!category){
            req.flash('error', 'Category not found.');
            return res.redirect('/admin/category/update',{category:req.body});
        }
        req.flash('success', 'Category updated successfully.');
        res.redirect('/admin/categories');
    } catch (error) {
        // res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const deleteCategory=async(req,res)=>{
    try {
        const category=await categoryModel.findById(req.params.id);
        if(!category){
            req.flash('error', 'Category not found.');
            return res.redirect('/admin/categories');
        }
        const category_linked_with_article=await NewsModel.findOne({category:category._id});
        if(category_linked_with_article){
            req.flash('error', 'Category not deleted, due to article linked with this category.');
            return res.redirect('/admin/categories');
        }
        await category.deleteOne();
        req.flash('success', 'Category deleted successfully.');
        res.redirect('/admin/categories');
    } catch (error) {
        // res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

module.exports={allCategory,addCategoryPage,addCategory,updateCategoryPage,updateCategory,deleteCategory};
