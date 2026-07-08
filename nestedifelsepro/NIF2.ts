let marks :number = 90;

//here we did not give the exact conndition that 90 is at all there any where we gave greater 
//or lessthan that why we got "student failed output NIF1 we writr right program"

if(marks>35 && marks<50)
{
    console.log("student got passed");
}
else if(marks>50 && marks<60)
{
    console.log("student got secondclass");
}
else if(marks>60 && marks<90)
{
    console.log("student got firstclass");
}
else if(marks>90)
{
    console.log("student got Distinction");
}
else
{

    console.log("student got failed");
}