const mongoose=require('mongoose');
const candidateSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    party:{
      type:String,
      required:true,

    },
    votesCount:{
        type:Number,
        default:0,
    }

})
module.exports=mongoose.model('Candidate',candidateSchema);