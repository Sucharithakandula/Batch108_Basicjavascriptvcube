let animals1 : string[] = ["yak", "lion","deer","zebra","bear","tiger",'ant',"elephant"];
let animals2 : string[] = ["yak", "lion","deer","zebra","bear","tiger",'ant',"elephant"];



console.log(animals1);

//removing element in the middle of the array 
animals1.splice(3,2);// 3 indicates the index number and 2 indicates the from that index how many no of elements to be delete
console.log(animals1);

//reomoving all the elements from the index 5 
animals2.splice(5);
console.log(animals2)


