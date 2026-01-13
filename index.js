#!/usr/bin/env node

import { deleteGoal } from "./controllers/deleteGoal.js";
import { readGoals } from "./controllers/readGoals.js";
import { reviewGoal } from "./controllers/reviewGoal.js";
import { setGoal } from "./controllers/setGoal.js";
import { updateGoal } from "./controllers/updateGoal.js";

import {Command} from "commander"

const program = new Command();

program
    .name("MyGoal")
    .description("Daily Goal Manager with CLI")
    .version("1.0.0");

program
    .command("set")
    .description("Setting new Goal/Goals")
    .action(setGoal);

program
    .command("delete")
    .description("Delete an unwanted Goal")
    .action(deleteGoal);

program
    .command("update")
    .description("Updating an existing Goal")
    .action(updateGoal);

program
    .command("read")
    .description("Reading all the Goals")
    .action(readGoals);

program
    .command("review")
    .description("Reviewing a Goal as your personal achievements")
    .action(reviewGoal);


program.parse();