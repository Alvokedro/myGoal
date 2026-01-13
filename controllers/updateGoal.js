import chalk from "chalk";
import { connectDb, disconnectDb } from "../db/connectDb.js";
import ora from "ora";
import DailyGoals from "../schema/dailyGoalSchema.js";
import { inputId, isExistedId, updateData } from "../common/common.js";

export async function updateGoal() {
    try {
        await connectDb();

        const {_id} = await inputId();
        const {correct,data} = await isExistedId(_id);
        
        if(!correct){
            spinner.fail(data);
            await disconnectDb();
            return;
        }
        
        const {title,detail} = await updateData(data);

        const spinner = ora("Updating goal: ").start();

        await DailyGoals.updateOne(
            {
             _id : data._id
            },
            {
                title,
                detail
            }
        )

        spinner.succeed("Updating goal successfully");

        spinner.stop();
        await disconnectDb();
    } catch (error) {
        console.log(
            chalk.red("Error:",error)
        );
        process.exit(1)
    }
}

