let a :number=10;
let b:number =20;

function countdata()
{
    let k:number =0;
    for(let h:number=1;h<=9625252336;h++)//its takes too much time to run thats why 
    //first we want adding print statement after we need to call the function
    {
        k++
    }
console.log("the for loop runs for:  "+ k)

}
setTimeout(()=>
{
countdata();
})


console.log("sum of A& B value is : "+ (a+b));