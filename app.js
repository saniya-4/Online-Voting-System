const express=require('express')
const session=require('express-session');
const MongoStore=require('connect-mongo');
const connectdb=require('./config/db.js')
const User=require('./models/User');
const authRoutes=require('./routes/auth');
const candidateRoutes=require('./routes/candidates.js')
const Candidate=require('./models/Candidate.js')
const app=express();
app.use(session({
    secret: 'yourSecretKey',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: 'mongodb://127.0.0.1:27017/votingdb',
        collectionName: 'sessions',
        ttl: 24 * 60 * 60 // 1 day in seconds
    }),
    cookie: {
        maxAge: 24 * 60 * 60 * 1000 // 1 day in milliseconds
    }
}))
connectdb();
app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const PORT=5000;
app.use('/auth',authRoutes);
app.use('/',candidateRoutes);
app.listen(PORT,()=>
{
    console.log(`server is running on ${PORT}`);
})