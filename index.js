import readline from "readline";
import { FetchController } from "./api/fetchController.js";
import { config } from "dotenv";
config();

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: ">",
});

rl.prompt();
const fetchController = new FetchController(process.env.BEARER, process.env.BASE_URL);
let arrayInput = []
const onLineEntered = async (input) => {
  input = input.toLowerCase();
  rl.pause();
  console.log("нихуя не пиши");
  console.log(await fetchController.sendMessage(input));
  rl.resume();
  console.log("пиши");
};

rl.on("line", async (input)=> {  //система удалимения строк введёных
  input = input.toLowerCase();
  if(!input){
    console.log("___------------Ответ Нейронки------------___")
    rl.pause()
    console.log(await fetchController.sendMessage(arrayInput.join('\n')));
    arrayInput = [];
    console.log("___--------------------------------------___")
    rl.resume()
  }
  arrayInput.push(input);
})

