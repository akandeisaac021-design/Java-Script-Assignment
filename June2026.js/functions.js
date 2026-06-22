function evenOrOdd(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

function ageChecker(age) {
    if (age < 13) { return "Child"; }
    else if (age > 12 && age < 20) { return "Teenager"; }
    else { return "Adult"; }
}

function usernameValidator(username) {
    let usernameDatabase = ["Isaac", "Akande"];
    for (let count = 0; count < usernameDatabase.length; count++) {
        if (usernameDatabase[count] === username) {
            return "Username is valid";
        }
    }
    return "Username is not valid";
}

function passwordValidator(password) {
    let passwordDatabase = ["Isaac", "Akande"];
    for (let count = 0; count < passwordDatabase.length; count++) {
        if (passwordDatabase[count] === password) {
            return "Password is valid";
        }
    }
    return "Password is not valid";
}

function numberValidator(number) {
    if (number === 0) { return "Zero"; }
    else if (number < 0) { return "Negative"; }
    else { return "Positive"; }
}

function numberFromOneToTen(number) {
    let result = [];
    while (number < 11) {
        result.push(number);
        number += 1;
    }
    return result;
}

function getBookInfo() {
    return {
        title : "A year at Semicolon",
        author : "Sir Isaac Newton",
        year : "2014",
        genre : "Gore"
    };
}

function keyValuePairs() {
    const country = { name: "Nigeria", capital: "Abuja", population: "200M" };

    for(key , value in database){
        console.log(" \" " + key + " \" " + ": \" " + value + " \" ");
    }
}


function greetUser(name) {
    return "Hello" + name;
}

function weekdayOrWeekend(dayOfWeek) {
    if (dayOfWeek === "Saturday" || dayOfWeek === "Sunday") {
        return dayOfWeek + "is a Weekend";
    } else {
        return dayOfWeek + "is a Weekday";
    }
}


function grader(score) {
    if (score <40){return "F";}
    else if (score > 39 && score <50){return "E";}
    else if (score >49 && score < 60){return "D";}
    else if (score >59 && score < 70){return "C";}
    else {return "A";}
}

function objectMerger(object1, object2){
    return object1 + object2;
}

function trafficLightTranslator(lightColour) {
    if (lightColour === "Green"){return "Go";}
    else if (lightColour === "Yellow"){return "Get Ready";}
    else{return "Stop";}

}

function hoursToMinutes(hours) {return hours * 60;}

function grantAccess(age) {
    return age >= 18 ? "Granted" : "Denied";
}

function sum(number1 , number2){return number1 + number2;}



module.exports = {
    evenOrOdd,
    ageChecker,
    usernameValidator,
    passwordValidator,
    numberValidator,
    numberFromOneToTen,
    getBookInfo,
    keyValuePairs,
    greetUser,
    weekdayOrWeekend,
    grader,
    objectMerger,
    trafficLightTranslator,
    hoursToMinutes,
    sum,
    grantAccess
};
