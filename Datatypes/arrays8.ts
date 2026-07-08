let animals1 : string[] = ["yak", "lion","deer","zebra","bear","tiger",'ant',"elephant"];
//let animals2 : string[] = ["yak", "lion","deer","zebra","bear","tiger",'ant',"elephant"];



console.log(animals1);

//without deletion of an element in the array adding the new elements in the middle
animals1.splice(3,0,"eagle", "owl", "parrot");// 3 indicates the index number and 2 indicates the from that index how many no of elements to be delete
console.log(animals1);

