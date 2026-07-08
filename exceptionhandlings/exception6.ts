let a:number=71;
let b:number=31;

try{


let c = new Array(-6);

console.log("the number elements stored in an array is :"+c.length);
}
catch(error){
    let c = new Array(-6);
console.log("array length will be in +ve integers")
}
finally
{
console.log("finally---->the defference btw a and b is:"+(a-b));
}

console.log("the product of A and B is:"+(a*b));
