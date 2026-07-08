function mydata(name: string, myadhar?: number, pan?:string)
{
    if(myadhar == undefined)
    {
        console.log("dealing with my personal data");

    }
    else
    {
        console.log("i am in bank and provide the my adhara: "+ myadhar);
        console.log("i am in bank and provide the my pan: "+ pan);
    }
} 
mydata("sucharitha", 1234561, "Musps8696");
