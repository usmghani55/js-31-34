

// chap 31-34

// var today = new Date();

// // 1. current date and time
// document.write("Current Date & Time: " + today + "<br><br>");


// // 2. current month in words
// var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
// document.write("Current Month: " + months[today.getMonth()] + "<br><br>");


// // 3. first 3 letters of current day
// var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
// document.write("Today is: " + days[today.getDay()].slice(0,3) + "<br><br>");


// // 4. fun day message
// if(today.getDay() === 0 || today.getDay() === 6){
//     document.write("It's Fun day");
// }

// var today = new Date();


// // 5. First / Last days of month message
// if(today.getDate() < 16){
//     document.write("First fifteen days of the month <br><br>");
// } else {
//     document.write("Last days of the month <br><br>");
// }


// // 6. Minutes since 1970
// var minutes = new Date().getTime() / (1000 * 60);
// document.write("Minutes since Jan 1, 1970: " + minutes + "<br><br>");


// // 7. AM / PM check
// var hour = today.getHours();

// if(hour < 12){
//     document.write("Its AM <br><br>");
// } else {
//     document.write("Its PM <br><br>");
// }


// // 8. Last day of last month of 2020
// var laterDate = new Date(2020, 11, 31);
// document.write("Last date of 2020: " + laterDate + "<br><br>");


// // 9. Days since 1st Ramadan 2015 (June 18, 2015)
// var ramadan = new Date(2015, 5, 18);
// var diffDays = Math.floor((today - ramadan) / (1000 * 60 * 60 * 24));
// document.write("Days since 1st Ramadan 2015: " + diffDays + "<br><br>");


// // 10. Seconds since start of 2015
// var start2015 = new Date(2015, 0, 1);
// var seconds = Math.floor((today - start2015) / 1000);
// document.write("Seconds since start of 2015: " + seconds);


// var now = new Date();


// // 11. current date + 1 hour
// var oneHourLater = new Date();
// oneHourLater.setHours(now.getHours() + 1);
// document.write("Current Date: " + now + "<br>");
// document.write("1 Hour Later: " + oneHourLater + "<br><br>");


// // 12. 100 years back date
// var hundredYearsBack = new Date();
// hundredYearsBack.setFullYear(now.getFullYear() - 100);
// alert(hundredYearsBack);


// // 13. Birth year from age
// var age = prompt("Enter your age");
// var birthYear = now.getFullYear() - age;
// document.write("Your Birth Year is: " + birthYear + "<br><br>");


// // 14. K-Electric Bill (basic)
// var customerName = "John Doe";
// var monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
// var currentMonth = monthNames[now.getMonth()];

// document.write("Customer Name: " + customerName + "<br>");
// document.write("Current Month: " + currentMonth + "<br>");



// ---------------------------------------------------------------------------------------------