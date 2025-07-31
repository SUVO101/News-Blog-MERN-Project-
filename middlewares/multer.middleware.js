const multer=require('multer');
const path=require('path');

const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, './public/uploads');
        },
        filename: function (req, file, cb) {
            cb(null, Date.now() + path.extname(file.originalname));
        }
    });
    

const limits={
    fileSize:1024*1024*5, // 5 mb
}

const fileFilter=(req,file,cb)=>{
    if(file.mimetype==='image/png'||
    file.mimetype==='image/jpg'||
    file.mimetype==='image/jpeg'||
    file.mimetype==='image/webp'){
        cb(null,true);
    }else{
        cb(new Error('Only png, jpg, webp and jpeg images are allowed'),false);
    }
}

const upload = multer({ storage: storage, limits , fileFilter });
    
module.exports = upload;