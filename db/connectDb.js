import dotenv from "dotenv"
dotenv.config();
import mongoose from "mongoose";
import chalk from "chalk";
import ora from "ora"


const URL_STRING = process.env.URL_STRING;

export async function connectDb() {
    try {
        const spinner = ora("Connecting to Database: ").start();
        if(!URL_STRING){
            throw new Error("Can not connect to Database")
        }

        await mongoose.connect(URL_STRING);
        console.log(
            chalk.greenBright("Database Connected...")
        );
        spinner.stop();
    } catch (error) {
        console.log(chalk.red("Error connecting to database...",error));
        process.exit(1)
    }
}

export async function disconnectDb() {
    try {
        await mongoose.disconnect();
        console.log(
            chalk.greenBright("Finished... Database Disonnected...")
        );
    } catch (error) {
        console.log(chalk.red("Error disconnecting to database...",error));
        process.exit(1)
    }
}