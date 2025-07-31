const dashboard=async(req,res)=>{
    res.render('admin/dashboard',{role: req.user_role});
}

const settings=async(req,res)=>{
    
}

module.exports={
    dashboard,
    settings
}