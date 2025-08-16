const {Router} = require('express')
const adminRouter = Router()



adminRouter.post('admin-signup', async(req,res)=>{
const email = req.body.email;
const password = req.body.password;
const name = req.body.name;
})

adminRouter.post('admin-login', async(req,res)=>{

})

adminRouter.put('/', async(req,res)=>{

})

adminRouter.get('/bulk', async(req,res)=>{

})

module.exports = {
    adminRouter: adminRouter
}