const jwt=require('jsonwebtoken');
const env=require('dotenv').config();

const isLogin=(req,res,next)=>{
    const token=req.cookies.token;
    if(token){
        jwt.verify(token,process.env.JWT_SECRET,(err,decodedToken)=>{
            if(err){
               return res.redirect('/admin');
            }else{
                //res.locals.user=decodedToken;
                req.user_id=decodedToken.id;
                req.user_fullname=decodedToken.fullname;
                req.user_role=decodedToken.role;
                next();
            }
        })
    }else{
        // res.locals.user=null;
        // next();
        return res.redirect('/admin');
    }
}

module.exports=isLogin;