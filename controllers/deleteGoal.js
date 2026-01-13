import chalk from "chalk";
import { connectDb, disconnectDb } from "../db/connectDb.js";
import ora from "ora";
import { inputId, isExistedId } from "../common/common.js";
import DailyGoals from "../schema/dailyGoalSchema.js";

export async function deleteGoal() {
    try {
        await connectDb();

        const {_id} = await inputId();
        const {correct,data} = await isExistedId(_id);
        const spinner = ora("Deleting goal...").start();

        if(!correct){
            spinner.fail(data);
            await disconnectDb();
            return;
        }
        await DailyGoals.deleteOne({
            _id : data._id
        })

        spinner.succeed("Deleting goal successfully");
        spinner.stop();

        await disconnectDb();
    } catch (error) {
        console.log(
            chalk.red("Error:",error)
        );
        process.exit(1)
    }
}
