const settingsModel=require('../models/Settings.model');
const fs=require('fs');

const dashboard=async(req,res)=>{
    res.render('admin/dashboard',{role: req.user_role});
}

const settings=async(req,res)=>{
    const settings=await settingsModel.findOne();
    //return res.json(settings);
    res.render('admin/settings',{settings,role: req.user_role,messages: req.flash()});
}

const addSettings=async(req,res)=>{
    try {
        const find_settings=await settingsModel.findOne();
        if(find_settings){
            // update
            // let website_logo=req.file!==undefined?req.file.filename:find_settings.website_logo;
            let website_logo;
            if(req.file!==undefined){
                try {
                    fs.unlinkSync('public/uploads/' + find_settings.website_logo);
                    website_logo=req.file.filename;
                } catch (error) {
                    console.log(`Can not delete webiste logo.`,error);
                    website_logo=find_settings.website_logo;
                }
            }

            const updatedSettings=await settingsModel.updateOne({
                website_title:req.body.website_title||find_settings.website_title,
                website_footer:req.body.website_footer||find_settings.website_footer,
                website_logo:website_logo
            });
            if(!updatedSettings){
                req.flash('error', 'Settings not updated.');
                return res.redirect('/admin/settings');
            }
            req.flash('success', 'Settings updated.');
            return res.redirect('/admin/settings');
        }else{
            // create
            const settings=await settingsModel.create({
                website_title:req.body.website_title,
                website_footer:req.body.website_footer,
                website_logo:req.file.filename
            });
            if(!settings){
                req.flash('error', 'Settings not added.');
                return res.redirect('/admin/settings');
            }
            req.flash('success', 'Settings added successfully.');
            res.redirect('/admin/settings');
        }
        
    } catch (error) {
        req.flash('error', 'Something went wrong !');
        console.log(error);
        
        return res.redirect('/admin/settings');
    }
}

module.exports={
    dashboard,
    settings,
    addSettings
}