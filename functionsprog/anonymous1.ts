function playername(name:string) : void{
    console.log(name)
}
playername("dravid");

function playergame(game:(name:string)=>void) :void
{
    game("cricket");
}
playergame(playername);