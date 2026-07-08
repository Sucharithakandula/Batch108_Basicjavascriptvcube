let K = new Set()

K.add("suchi");
K.add("rama");
K.add(123);
K.add(true);
K.add(false);
K.add("good");
K.add("suchi");//reomove duplicates
K.add(false);//reomove duplicates

console.log(K);

console.log(K.has("suchi"));
K.delete("good");//deleting the set value 
console.log(K.has("good"));
K.clear();//delete entire data
console.log(K);


