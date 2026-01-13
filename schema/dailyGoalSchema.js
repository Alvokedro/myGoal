import mongoose from "mongoose";
import { nanoid } from "nanoid";


const DailyGoal = new mongoose.Schema({
    _id : {
        type : String,
        required : true,
        default : "id",
        trim : true
    },
    title : {
        type : String,
        required : true,
        trim : true
    },
    detail : {
        type : String,
        trim : true
    },
    review : {
        type : String,
        enum : ["Excellence","Better","Good","Normal","Poor"],
        default : "Good",
        required : true
    }
},{timestamps : true})

DailyGoal.pre("save",async function() {
    this._id = nanoid(10)
})

const DailyGoals = mongoose.model("DailyGoals",DailyGoal);
export default DailyGoals;
