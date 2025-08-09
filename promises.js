function asyncRandom() {
  return new Promise((resolve, reject) => {
    if (Math.random() < 0.5) {
      resolve(Math.random() * 10);
    } else {
      reject();
    }
  });
}
const result = asyncRandom();

result.then(number => console.log(number)).catch(number => console.log("sosal?"));

async function asyncRandom() {
    if (Math.random() < 0.5) {
        return (Math.random() * 10);
    }
    else{
        throw new Error()
    }
}
asyncRandom().then(number => console.log(number)).catch(number => console.log("sosal?"));

function writeAnswer(){
     const answer = asyncRandom();
     answer.then(number => console.log("Net")).catch(number => console.log("Da"));
}

 async function writeAnswer(){
     try{
         const answer = await asyncRandom();
         console.log(answer);
         console.log("Net");
     }
     catch(err){
         console.log("Da");
     }
 }
 writeAnswer();

async function f(){
    const promise = new Promise((resolve, reject) => {
        setTimeout(()=>resolve("Готово"), 2000);
    });
    let result = await promise; // Ждёт пока не выполнится
    alert(result); // "Готово" Выводит результат resolve
}