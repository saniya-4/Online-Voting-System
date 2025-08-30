const User=require('../models/User')
const isAuthenticated=(req,res,next)=>
{
    if(!req.session.userId)
    {
        res.redirect('/auth/login');
    }
 next();
}
const isAdmin=async(req,res,next)=>
{
    try{
        const userId=req.session.userId;
        if(!userId)
        {
            return res.status(401).send()
        }
        const user=await User.findById(userId);
        if(!user || !user.isAdmin)
        {
            return res.status(403).send('Access denied.Admins only');
          
        }
        next();
    }catch(err)
    {
        console.error(err);
        res.status(500).send('Server error');
    }
};
module.exports={isAuthenticated,isAdmin};