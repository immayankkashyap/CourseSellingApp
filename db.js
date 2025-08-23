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
    description:String,
    price:Number,
    imageurl:String,
    creatorId:ObjectId
})

const purchaseSchema = new Schema({
    courseId:ObjectId,
    userId:ObjectId
})

const  UserModel = mongoose.model('users',userSchema)
const  AdminModel = mongoose.model('admins',adminSchema)
const  CourseModel = mongoose.model('courses',courseSchema)
const PurchaseModel = mongoose.model('purchases',purchaseSchema)

module.exports = {
        UserModel,
        AdminModel,
        CourseModel,
        PurchaseModel
}
