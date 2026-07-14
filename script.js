let p = 100000; //principal
let r = 0.1447; //rate
let n = 1; //number of times interest is compounded per year
let t = 3; //time in years

//Formula for Compound Interest
let A = p*(1+r/n)**n*t; 

console.log("Principal amount is",p);
console.log("Rate of interest is",r);
console.log("time period is",t);
console.log("number of times interest is compounded per year is",n);
console.log("The formula of compound interest is: A=P(1+r/n)^nt");
console.log(A);