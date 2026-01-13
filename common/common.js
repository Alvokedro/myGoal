import inquirer from "inquirer";
import DailyGoals from "../schema/dailyGoalSchema.js";


export async function inputData() {
    const response = await inquirer.prompt([
        { name : "title",message : "Enter the title of your goal:",type : "input" },
        { name : "detail",message : "Enter the detail of your goal:",type : "input" },
    ])
    return response;
}

export async function inputId() {
    const response = await inquirer.prompt([
        { name : "_id",message : "Enter the id of your goal:",type : "input" },
    ])

    return response;
}

export async function isExistedId(id){
    if(!id){
        throw new Error("Id can not be empty")
    }
    const isExist = await DailyGoals.findOne({
        _id : id
    })
    if(!isExist){
        return {
            correct : false,
            data : "Id not exist.."
        }
    }

    return {
        correct : true,
        data : isExist
    }
}

export async function updateData(currentGoal) {
    const response = await inquirer.prompt([
        { name : "title",message : "Update the title of your goal:",type : "input",default : currentGoal.title},
        { name : "detail",message : "Update the detail of your goal:",type : "input",default : currentGoal.detail },
    ])
    return response;
}

export async function reviewData(currentGoal) {
    const response = await inquirer.prompt([
        { name : "review",message : "Review your goal:",type : "select",choices : [
            { name : "Excellence",value : "Excellence"},
            { name : "Better",value : "Better"},
            { name : "Good",value : "Good"},
            { name : "Normal",value : "Normal"},
            { name : "Poor",value : "Poor"},
        ],default : currentGoal.review},
    ])
    return response;
}

