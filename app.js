// //1)
// let a = 10;
// document.write("Result: <br>");
// document.write(`The value of a is:${a} <br> <br>`);
// document.write(`The value of ++a is:${++a} <br>`);
// document.write(`Now the value of a is:${a} <br> <br>`);
// document.write(`The value of a++ is:${a++} <br>`);
// document.write(`Now the value of a is:${a} <br> <br>`);
// document.write(`The value of --a is:${--a} <br>`);
// document.write(`Now the value of a is:${a} <br> <br>`);
// document.write(`The value of a-- is:${a--} <br>`);
// document.write(`Now the value of a is:${a} <br> <br>`);


//2)
// let a = 2;
// let b = 1;
// //            1  -  0  +  1  +   1 //
// let result = --a - --b + ++b + b--;
// document.write(`a is ${a} <br>`);
// document.write(`b is ${b} <br>`);
// document.write(`result is ${result} <br>`);


// //3)
// let username = prompt("enter your name");
// document.write(`Welcome ${username}`);

// //4)
// let table = +prompt("enter your number");

// if (table > 0) {
    
// document.write(`Table of ${table} <br>`);
// document.write(`${table}x1=${table * 1} <br>`);
// document.write(`${table}x2=${table * 2} <br>`);
// document.write(`${table}x3=${table * 3} <br>`);
// document.write(`${table}x4=${table * 4} <br>`);
// document.write(`${table}x5=${table * 5} <br>`);
// document.write(`${table}x6=${table * 6} <br>`);
// document.write(`${table}x7=${table * 7} <br>`);
// document.write(`${table}x8=${table * 8} <br>`);
// document.write(`${table}x9=${table * 9} <br>`);
// document.write(`${table}x10=${table * 10} <br> <br><br>`);
// }
// else{
// document.write("Table of 5 <br>");
// document.write(`5x1=${5 * 1} <br>`);
// document.write(`5x2=${5 * 2} <br>`);
// document.write(`5x3=${5 * 3} <br>`);
// document.write(`5x4=${5 * 4} <br>`);
// document.write(`5x5=${5 * 5} <br>`);
// document.write(`5x6=${5 * 6} <br>`);
// document.write(`5x7=${5 * 7} <br>`);
// document.write(`5x8=${5 * 8} <br>`);
// document.write(`5x9=${5 * 9} <br>`);
// document.write(`5x10=${5 * 10} <br> <br><br>`);
// }

// //5)
// let subjectOne = prompt("enter your subject one");
// let subjectTwo = prompt("enter your subject two");
// let subjectThree = prompt("enter your subject three");
// let subjectMarks = 100;
// let subjectOneMarks = +prompt("enter your subject one marks");
// let subjectTwoMarks = +prompt("enter your subject two marks");
// let subjectThreeMarks = +prompt("enter your subject three marks");
// let totalMarks = subjectOneMarks + subjectTwoMarks + subjectThreeMarks;
// let subjectMarksTotal = subjectMarks * 3;
// document.write("<b> Subject Total Marks     Obtained Marks   Percentage </b> <br> <br>")
// document.write(`${subjectOne}  ${subjectMarks}  ${subjectOneMarks}   ${subjectOneMarks * 100 / subjectMarks}% <br>`)
// document.write(`${subjectTwo}   ${subjectMarks}  ${subjectTwoMarks}   ${subjectTwoMarks * 100 / subjectMarks}% <br>`)
// document.write(`${subjectThree}  ${subjectMarks}  ${subjectThreeMarks}   ${subjectThreeMarks * 100 / subjectMarks}% <br>`)
// document.write(`${subjectMarksTotal}  ${totalMarks}   ${totalMarks * 100 / subjectMarksTotal}% <br>`)