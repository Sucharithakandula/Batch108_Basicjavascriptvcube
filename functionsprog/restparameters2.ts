function stdmarks(...marks :number[]):void
{
  let totalmarks:number=0;
  for(let A of marks)
  {
    totalmarks= totalmarks+A;
  //console.log("stdtotal marks :" +totalmarks)
  }
   console.log("stdtotal marks :" +totalmarks)
}
stdmarks(12,10,25,87,22,36);
