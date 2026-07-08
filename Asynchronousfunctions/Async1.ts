function driverage() : Promise<string>
{
 return new Promise((resolve, reject)=>
{
    let age :number=21
    if(age>=18)
    {
        resolve("driver is go to go for driving")
    }
    else 
    {
        reject("driver is not eligible for driving")
    }

});
}
async function eligible(): Promise<void> 
{
const mydata:string=await driverage();
console.log(mydata)
    
}
eligible();//calling the async funtion