import chalk from "chalk";
import { connectDb, disconnectDb } from "../db/connectDb.js";
import ora from "ora";
import DailyGoals from "../schema/dailyGoalSchema.js";
import { inputId, isExistedId, reviewData, updateData } from "../common/common.js";

export async function reviewGoal() {
    try {
        await connectDb();

        const {_id} = await inputId();
        const {correct,data} = await isExistedId(_id);
        
        if(!correct){
            spinner.fail(data);
            await disconnectDb();
            return;
        }
        
        const goal = await DailyGoals.findOne({_id : data._id})
        console.log(
            chalk.greenBright(
                "title: " + chalk.blueBright(goal.title) + "\n" + 
                "detail: " + chalk.blueBright(goal.detail) + "\n"
            )
        );
        const {review} = await reviewData(data);

        const spinner = ora("Review your goal: ").start();

        await DailyGoals.updateOne(
            {
             _id : data._id
            },
            {
                review
            }
        )

        spinner.succeed("Reviewing your goal successfully");

        spinner.stop();
        await disconnectDb();
    } catch (error) {
        console.log(
            chalk.red("Error:",error)
        );
        process.exit(1)
    }
}

