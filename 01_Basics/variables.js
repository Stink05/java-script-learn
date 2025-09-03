const empId=456;  //can not be changed
let empMail="sai@gmail.com";  //can be changed
var empName="sai";  //not to use in modern days
empCity="pune"  //its also possible but aovid to use it
let myName;

//note: let and const have block level scope where as var has funciton level

// empId=567;   //TypeError: Assignment to constant variable.
console.log(empId);  //456
console.log(empMail); //output sai@gmail.com
empMail="sam@gmail.com";
console.log(empMail); //output sam@gmail.com
console.log(empName);
console.log(empCity);
console.log(myName); // undefined

console.table([empId,empMail,empName,empCity,myName]);  //empMail will show changed mailId