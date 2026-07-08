function drivetest(name:string,eligible="right to drive")// eligible is default parameter

{
    let age :number=32
    
    if(age>17)
    {
        console.log("he is now "+eligible);

    }
    else{
        console.log("he is not able  to "+ eligible);
    }

}
drivetest("suchi");