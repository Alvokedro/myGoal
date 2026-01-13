import chalk from "chalk";
import { connectDb, disconnectDb } from "../db/connectDb.js";
import ora from "ora";
import DailyGoals from "../schema/dailyGoalSchema.js";

export async function readGoals() {
    try {
        await connectDb();
        const spinner = ora("Reading goal/goals: ").start();
        
        const goals = await DailyGoals.find({});

        if(goals.length === 0){
            spinner.warn("You don't have any goal yet..!!")
        }else{
            console.log(
            chalk.blueBright("Reading successfully")
        );

        console.table(
            goals.map((goal) => ({
                "_id" : goal._id,
                "title" : goal.title,
                "detail" : goal.detail,
                "review" : goal.review
            }))
        )}
        
        

        spinner.stop();
        await disconnectDb();
    } catch (error) {
        console.log(
            chalk.red("Error:",error)
        );
        process.exit(1)
    }
}
