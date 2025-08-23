const {Router} = require('express')
const adminRouter = Router()



adminRouter.post('/admin-signup', async(req,res)=>{
const email = req.body.email;
const password = req.body.password;
const name = req.body.name;

res.json({
        message:"admin signedup"
    })
})

adminRouter.post('/admin-login', async(req,res)=>{
res.json({
        message:"admin loginned"
    })
})

adminRouter.put('/', async(req,res)=>{
res.json({
        message:"content updated"
    })
})

adminRouter.get('/bulk', async(req,res)=>{
res.json({
        message:"course created"
    })
})

module.exports = {
    adminRouter: adminRouter
}