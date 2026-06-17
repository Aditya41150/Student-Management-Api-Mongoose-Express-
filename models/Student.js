import mongoose from "mongoose";
// SCHEMA 

const StudentSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    course: String
})
export const Student = mongoose.model('Student', StudentSchema);