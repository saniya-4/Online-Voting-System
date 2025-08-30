const mongoose=require('mongoose')
const bcrypt=require('bcrypt');
const ADMIN_EMAIL=['saniyagarg9@gmail.com']
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,

    },
    password:{
        type:String,
        required:true,
    },
    hasVoted:{
        type:Boolean,
        default:false,
    },
    isAdmin:{
        type:Boolean,
        default:false,
    }
})
userSchema.pre('save',async function(next){
    if(!this.isModified('password'))
    {
        return next();
    }
    try{
        const salt=await bcrypt.genSalt(10);
        this.password=await bcrypt.hash(this.password,salt);
     
    }catch(err)
    {
        next(err);
    }
    if(ADMIN_EMAIL.includes(this.email))
    {
        this.isAdmin=true;
    }
    next();
})
userSchema.methods.matchPassword=async function(candidatePassword)
{
    return await bcrypt.compare(candidatePassword,this.password);
}
module.exports=mongoose.model('User',userSchema);