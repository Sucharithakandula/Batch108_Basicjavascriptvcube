let z:string =" ";
for(let r : number=1;r<=5;r++)
{

    for(let col:number =1;col<=9;col++)
    {
        if((r+col)%2 ===0)
        {
     z += "1";
        }
        else
        {
            z+="0";
        }
    }

     z +="\n"
    }
     console.log(z);