let adharname = "sucharitha";// declaring
console.log(adharname);

adharname = "kandula";// reassigning
console.log(adharname);

//let adharname ="Ravi";//re -declaring
//console.log(adharname); //SyntaxError: Identifier 'adharname' has already been declared

{
    console.log(adharname);
    let name ="Ravi";//re -declaring in side block
console.log(name); 

}
console.log(name);//ReferenceError: name is not defined