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

console.log(chair.Chairdata.legs);
// delete chair.weight; //delect element in the object
 console.log(chair);

// delete chair.Chairdata.isworking;// deleting element in the subobject
 
 console.log(chair);
// delete chair.Chairdata;// delete entire subobject
 console.log(chair);



