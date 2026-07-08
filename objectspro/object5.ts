interface chairinfo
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
let chair : chairinfo =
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
console.log(Object.keys(chair));// prtinting keys only
console.log(Object.values(chair));// printing values only
console.log(Object.entries(chair));//printing key value pair




