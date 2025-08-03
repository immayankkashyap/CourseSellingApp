const mongoose = require('mongoose')

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const userSchema = new Schema({
    name:String,
    email:{type:String,unique:true},
    password:String
})

const adminSchema = new Schema({
    name:String,
    email:{type:String,unique:true},
    password:String
})

const courseSchema = new Schema({
    title:String,
    
})

const  UserModel = mongoose.model('users',userSchema)
const  AdminModel = mongoose.model('admins',adminSchema)
const  CourseModel = mongoose.model('courses',courseSchema)

module.exports = {
        UserModel,
        AdminModel,
        CourseModel
}
