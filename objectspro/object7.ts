interface wife
{
    wname : string,
   waddress : string,
    wage : number,
    
}
interface husband
{
    hname : string,
   haddress : string,
    hage : number,
    
}
let wifedata : wife =
{
    wname : "sucharitha",
   waddress : "yerragudi",
    wage : 26,
}
let husbanddata : husband=
{
    hname : "ravi",
   haddress : "chagalamarri",
    hage : 34,
}

let wifeandhusbanddata ={...wifedata, ...husbanddata};
console.log(wifeandhusbanddata);