const {Router} = require('express')
const userRouter = Router()

userRouter.post('/signup',async(req,res)=>{
try{
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
}catch(e){
    res.status
}
})

userRouter.post('/login',async(req,res)=>{

})

userRouter.post('/purchase',async(req,res)=>{

})

userRouter.post('/mycourses',async(req,res)=>{

})

module.exports = {
    userRouter: userRouter
}