const {Router} = require('express')
const courseRouter = Router()

courseRouter.post('/purchase', async (req , res) =>{
    res.json({
        message:"course purchased"
    })
})

courseRouter.post('/preview', async (req , res) =>{
    res.json({
        message:"course previewed"
    })
})



module.exports = {
    courseRouter: courseRouter
}