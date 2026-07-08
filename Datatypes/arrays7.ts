let animals1 : string[] = ["yak", "lion","deer","zebra","bear","tiger",'ant',"elephant"];
//let animals2 : string[] = ["yak", "lion","deer","zebra","bear","tiger",'ant',"elephant"];



console.log(animals1);

//removing element in the middle of the array and adding the new elements in the same location
animals1.splice(3,2,"eagle", "owl", "parrot");// 3 indicates the index number and 2 indicates the from that index how many no of elements to be delete
console.log(animals1);

