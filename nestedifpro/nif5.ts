let a:number =76;
let b:number =92;
let c:number =54;

if(a > b)// 76 > 92 -->condition false so entire program will not run no output
{
    console.log("bis morethan a");
    if(b>c)
    {
      console.log("bis morethan c");
      if(a>c)
      {
        console.log("is morethan c");
      }
    }
}