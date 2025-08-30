const express=require('express')
const router=express.Router();
const Candidate=require('../models/Candidate')
const User=require('../models/User');
const {isAuthenticated,isAdmin} =require('../middleware/auth')
router.get('/candidates/add',isAdmin,(req,res)=>
{
    res.render('addCandidate',{error:null});
})
router.post('/candidates',isAdmin,async(req,res)=>
{
    try{
        const {name,party}=req.body;
        if(!name||!party)
        {
            return res.render("addCandidate",{error:"Name and Party are required"});
        }
        const candidate=new Candidate({name,party});
        await candidate.save();
        res.redirect("/results");
    }catch(err)
    {
        console.error(err);
        res.render("addCandidate",{error:"Failed to add candidate"});
    }
    
})
router.get("/vote",isAuthenticated,async(req,res)=>
{
    try{
        const candidates=await Candidate.find();
        res.render("vote",{candidates});
    }catch(err)
    {
        console.log("error fetching candidates",err);
        res.status(500).send("Failed to load candidates.Please try again");

    }

})
router.post("/vote/:id",isAuthenticated,async(req,res)=>
{
    try{
        const user=await User.findById(req.session.userId);
        if(!user)
        {
            return res.status(401).send("User not found.Please login again");
        }
        if(user.hasVoted)
        {
            return res.status(403).send("You have already voted");
        }
        const candidate=await Candidate.findById(req.params.id);
        if(!candidate)
        {
            return res.status(404).send("Candidate not found");
        }
        candidate.votesCount=(candidate.votesCount||0)+1;
        user.hasVoted=true;
        await candidate.save();
        await user.save();
        res.render("thanks");
    }catch(err)
    {
        console.error(err);
        res.status(500).send("Failed to submit vote .")
    }
})
router.get('/results',isAdmin,async(req,res)=>
{
    try{
        const candidates=await Candidate.find();
        if(!candidates||candidates.length==0)
        {
            return res.status(404).send("No candidate found");
        }
        const maxVotes=Math.max(...candidates.map(c=>c.votesCount ||0));
        let winners=[];
        if(maxVotes>0)
       { winners=candidates.filter(c=>(c.votesCount ||0)===maxVotes);}
        res.render("result",{candidates,winners});
    }catch(err)
    {
        console.error("Error fetching results",err);
        res.status(500).send("Failed to load results");
    }
})
module.exports=router;