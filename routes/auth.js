const express=require('express')
const bcrypt=require('bcrypt');
const router=express.Router();

const Candidate=require('../models/Candidate')
const {isAdmin,isAuthenticated} =require('../middleware/auth.js')
const User=require('../models/User');
router.get('/signup',(req,res)=>
{
    res.render("signup",{error:null});
})
router.get('/login',(req,res)=>{
    res.render('login');
})
router.post('/signup',async(req,res)=>
{
    try
   { const {name,email,password}=req.body;
    const exists=await User.findOne({email});
    if(exists)
    {
        return res.status(400).send('User already exists with this mail');
    }
    await User.create({name,email,password});
    return res.redirect('/auth/login');
  }catch(err)
  {
    console.error(err)
    {
        return res.status(500).send('Signup failed');
    }
  }

})
router.post('/login',async(req,res)=>
{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user)
        {
            return res.status(400).send('Invalid credentials');

        }
        const ok=await user.matchPassword(password);
        if(!ok)
        {
            return res.status(400).send('Invalid credentials');
        }
        req.session.userId=user._id;
        req.session.username=user.name;
        req.session.role=user.isAdmin?'admin':'user';
        console.log(req.session); 
       
        if(req.session.role==='admin')
        
        {
            return res.redirect("/candidates/add");
        }
        else{
            return res.redirect('/vote')
        }

    }catch(err)
    {
        console.log(err);
        return res.status(500).send('Login failed');
    }
})
router.get('/logout',isAuthenticated,(req,res)=>{
    req.session.destroy(()=>res.redirect('/auth/login'));
})
module.exports=router;