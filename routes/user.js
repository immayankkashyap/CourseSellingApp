const {Router} = require('express')
const userRouter = Router()

userRouter.post('/signup',async(req,res)=>{
try{
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;

    res.json({
        message:"user signed up"
    })
}catch(e){
    res.status
}
})

userRouter.post('/login',async(req,res)=>{
res.json({
        message:"user logined"
    })
})

userRouter.post('/purchase',async(req,res)=>{
res.json({
        message:"showing available courses"
    })
})

userRouter.post('/mycourses',async(req,res)=>{
res.json({
        message:"showed purchases"
    })
})

module.exports = {
    userRouter: userRouter
}