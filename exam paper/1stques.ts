let game1: string[] =["cricket", "hockey" , "kabaddi"];
let game2: string[] =["coco", "basket ball" , "through ball"];

game1.unshift("valli ball");
game1.push("highjump");
game2.shift();
game2.pop();

console.log(game1);
console.log(game2);