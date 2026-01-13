import chalk from "chalk";
import ora from "ora";
import { connectDb, disconnectDb } from "../db/connectDb.js";
import DailyGoals from "../schema/dailyGoalSchema.js";
import { inputData } from "../common/common.js";
import inquirer from "inquirer";


async function loopInputData() {
    const responseArr = [];
    let loop = false;

    do {
        const response = await inputData();
        responseArr.push(response);

        const confirmQuestion = await inquirer.prompt([
            { name : 'confirm',message : "Do you want to set more goals:",type : 'confirm'}
        ])
        if(confirmQuestion.confirm){
            loop = true
        }else{
            loop = false
        }
    } while (loop);

    return responseArr;
}

export async function setGoal() {
    try {
        await connectDb();

        const datas = await loopInputData();
        const spinner = ora("Setting new goal/goals...").start();

        for(let i=0;i<datas.length;i++){
            await DailyGoals.create(datas[i])
        }
        
        spinner.succeed("Setting goal successfully");
        spinner.stop();

        await disconnectDb();
    } catch (error) {
        console.log(
            chalk.red("Error:",error)
        );
        process.exit(1)
    }
}
