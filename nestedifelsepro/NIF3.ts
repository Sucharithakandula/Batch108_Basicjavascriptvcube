let marks :number = 98;

if(marks>=35 && marks<50)//and will not execute because two conditions are not true
{
    console.log("student got passed");
}
else if(marks>=50 || marks<60)//it will get execute then if terminate 
{
    console.log("student got secondclass");
}
else if(marks>=60 || marks<90)
{
    console.log("student got firstclass");
}
else if(marks>=90)
{
    console.log("student got Distinction");
}
else
{

    console.log("student got failed");
}