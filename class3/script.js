function greet(a = "let's go") {
    let arg = arguments;
    for(let i in arguments){
         console.log("hello: ", arguments[i])
    }
    console.log(arguments)
}
greet(9 , 5 , 999, 999,333);
function onOfArg(a){
    console.log("length: ",arguments.length)
}
onOfArg(1,2,3,45,5,6,4,8,44);
function finArg(a,...s){
   console.log(s)
}
finArg(7777,9839872,44);


