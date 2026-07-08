var a = 10;
    let b = 20;
    const c = 30;

    if (true) {
        var a = 100;     
        let b = 200;     
        const c = 300;   

        console.log("Inside block");
        console.log("var =", a);
        console.log("let =", b);
        console.log("const =", c);
    }

    console.log("Outside block");
    console.log("var =", a);
    console.log("let =", b);
     console.log("const =", c);