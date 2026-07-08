interface chair

{
    height : number,
    color : string,
    weight : number,

    cost : number,

    capacity :number,
    Chairdata:
                {
                material : string,
                legs : number,
                isworking : boolean,
                }
  
    
}
let chair : chairinfo ={

    height : 3,
    color : "brown",
    weight : 3,
    cost : 650,
    capacity : 100,
    Chairdata:
                {
                material : "wood",
                legs :4,
                isworking : true
                }


}

console.log(chair);
console.log(chair.cost);//getting value based on key 
chair.manufactureyear= 2025//adding the new value to object
console.log(chair);
chair.color = "blue";// changing the existing value
console.log(chair.color);
console.log(chair)


