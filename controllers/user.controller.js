const UserModel = require('../models/User.model');
const bcrypt = require('bcryptjs');
const jwt=require('jsonwebtoken');
const env=require('dotenv').config();
const NewsModel = require('../models/News.model');


const loginPage=async(req,res)=>{
    if(req.cookies.token) return res.redirect('/admin/dashboard');
    res.render('admin/login',{
        layout:false,
        messages: req.flash()
    });
}

const adminLogin=async(req,res)=>{
    try {
        const {username,password}=req.body;
        const user=await UserModel.findOne({username});
        if(!user){
            req.flash('error', 'Invalid username!');
            return res.redirect('/admin/');
        }
        const isValidPassword=await bcrypt.compare(password,user.password);
        if(!isValidPassword){
            req.flash('error', 'Invalid password!');
            return res.redirect('/admin/');
        }
        // create a jwt token
        const jwtData={
            id:user._id,
            fullname:user.fullname,
            role:user.role
        }
        const token=jwt.sign(jwtData ,process.env.JWT_SECRET, {expiresIn:'1h'});

        // store the information in the cookie
        res.cookie('token',token,{maxAge:60*60*1000,httpOnly:true});

        // redirect to dashboard page
        res.redirect('/admin/dashboard');
    } catch (error) {
        //res.status(500).send({message:'Server Error',error:error.message});
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
    
}

const logout=async(req,res)=>{
    res.clearCookie('token');
    res.redirect('/admin/');
}


const allUser=async(req,res)=>{
    try {
        const users = await UserModel.find();
        //res.json(users);
        res.render('admin/users',{users , messages: req.flash() ,role: req.user_role});
        
    } catch (error) {
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const adduserPage=async(req,res)=>{
    res.render('admin/users/create',{role: req.user_role});
}

const adduser=async(req,res)=>{
    try {
        const user = new UserModel(req.body);
        await user.save();
        req.flash('success', 'User added successfully');
        res.redirect('/admin/users');
        
    } catch (error) {
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const updateUserPage=async(req,res)=>{
    try {
        const user = await UserModel.findById(req.params.id);
         if(!user){
            req.flash('error', 'User not found , due to Invalid ID !');
            return res.redirect('/admin/users');
        }
        res.render('admin/users/update',{user,role: req.user_role});
        
    } catch (error) {
        res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
    }
}

const updateUser=async(req,res)=>{
    try {
        const user = await UserModel.findById(req.params.id);
        if(!user){
            req.flash('error', 'User not found , due to Invalid ID !');
            return res.redirect('/admin/users');
        }
        req.body.username=req.body.username||user.username;
        req.body.fullname=req.body.fullname||user.fullname;
        req.body.password=req.body.password||user.password;
        req.body.role=req.body.role||user.role;
        user.set(req.body);
        await user.save();
        req.flash('success', 'User updated successfully');
        res.redirect('/admin/users');
    } catch (error) {
        req.flash('error', 'Something went wrong !');
        return res.redirect('/admin/users');
    }
}

const deleteUser=async(req,res)=>{
    try {
       const deleteUser = await UserModel.findById(req.params.id);
       if(!deleteUser){
           req.flash('error', 'User not deleted, due to Invalid ID !');
           return res.redirect('/admin/users');
       }
       const user_linked_with_article=await NewsModel.findOne({author:deleteUser._id});
           if(user_linked_with_article){
               req.flash('error', 'User not deleted, due to article linked with this user.');
               return res.redirect('/admin/users');
           }
       await deleteUser.deleteOne();
      // res.redirect('/admin/users',{message:'User deleted successfully'});
      req.flash('success', 'User deleted successfully');
      res.redirect('/admin/users');
    
   } catch (error) {
    res.render('admin/404',{message:'Server Error',error:error.message,status:500,role: req.user_role}); 
   }

}

module.exports = { allUser, adduserPage, adduser, updateUserPage, updateUser, deleteUser, loginPage, adminLogin, logout };
