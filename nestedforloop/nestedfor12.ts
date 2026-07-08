let z:string =" ";
for(let r : number=1;r<=10;r++)
{

    for(let col:number =10;col>=r;col--)
    {
     z +=col + " ";
    
    }

     z +="\n"
    }
     console.log(z);