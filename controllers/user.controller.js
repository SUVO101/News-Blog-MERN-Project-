const UserModel = require('../models/User.model');

const loginPage=async(req,res)=>{
   res.render('admin/login');
}

const adminLogin=async(req,res)=>{

}

const logout=async(req,res)=>{

}


const allUser=async(req,res)=>{
   res.render('admin/users/');
}

const adduserPage=async(req,res)=>{
    res.render('admin/users/create');
}

const adduser=async(req,res)=>{

}

const updateUserPage=async(req,res)=>{
    res.render('admin/users/update');
}

const updateUser=async(req,res)=>{

}

const deleteUser=async(req,res)=>{

}

module.exports = { allUser, adduserPage, adduser, updateUserPage, updateUser, deleteUser, loginPage, adminLogin, logout };
