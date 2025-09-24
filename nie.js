/* console.log("helloo nie")
// example of variable 
let i =10;
console.log(i);
//example of if else 

function check_evevn(a){
    if (a%2==0){
        console.log("even number");
    }else{
        console.log("odd number");
    }
    }
check_evevn(i);


let n=4;
function fact(n){
    if(n<=1){
        return 1;
    } else {
        return n * fact (n-1);

    }
}
console.log("factorial is:",fact(n));

//loop
for(let i=1;i<=10;i++){
    console.log("loopped number ", i);
}
//addd numbers 
let a=5,b=10;
console.log(a+b);

//switch statement

let c =2, d =4, o="+";
switch(o){
    case"+":
    console.log("add", num1+num2);
    break;
    case "-":
    console.log("subtraction", num1-num2);
    break;
    case"*":
    console.log("mulyiplication". num1*num2);
    break;
    case"/":
    console.log()


}


*/

//arrays and loopin throgh them
let fruits =["mango","grape","pomagranate"];
for(let fruit of fruits) {
    console.log("fruit:",fruit);

}

//user input program
const readline =require("readline");

const rl =readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
  
// ask values to user
rl.question("enter first number", (num1)=>
{
    rl.question("enter 2n number ", (num2)=>
    {
        //convert  input (string) to number 
        num1 = Number(num1);
        num2 = Number(num2);
        let sum = num1 +num2;
console.log("the sum", sum);
rl.close();
    });

    })
