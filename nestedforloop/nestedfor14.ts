let z:string =" ";
for(let r : number=1;r<=3;r++)
{

    for(let col:number =1;col<=4;col++)
    {
     z += (col*r)+ " ";
    
    }

     z +="\n"
    }
     console.log(z);