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
let chairinfo : chair =
{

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
console.log("height" in chairinfo);
console.log("plasticType" in chairinfo);




