const {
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
} = require('./functions');

    test('should classify numbers as even or odd', () => {
        expect(evenOrOdd(4)).toBe("Even");
        expect(evenOrOdd(7)).toBe("Odd");
    });

    test('should categorize ages correctly', () => {
        expect(ageChecker(10)).toBe("Child");
        expect(ageChecker(15)).toBe("Teenager");
        expect(ageChecker(25)).toBe("Adult");
    });

    test('should validate database usernames', () => {
        expect(usernameValidator("Isaac")).toBe("Username is valid");
        expect(usernameValidator("Stranger")).toBe("Username is not valid");
    });

    test('should validate database passwords', () => {
        expect(passwordValidator("Akande")).toBe("Password is valid");
        expect(passwordValidator("WrongPass")).toBe("Password is not valid");
    });

    test('should categorize integers correctly', () => {
        expect(numberValidator(0)).toBe("Zero");
        expect(numberValidator(-5)).toBe("Negative");
        expect(numberValidator(12)).toBe("Positive");
    });

    test('should count upwards to ten', () => {
        expect(numberFromOneToTen(8)).toEqual([8, 9, 10]);
    });

    test('should return correct object scheme configuration', () => {
        const book = getBookInfo();
        expect(book.title).toBe("A year at Semicolon");
        expect(book.author).toBe("Sir Isaac Newton");
    });


    test('should log all key value pairs to console', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
        keyValuePairs();
        expect(consoleSpy).toHaveBeenCalledWith(' " name " : " Nigeria " ');
        expect(consoleSpy).toHaveBeenCalledWith(' " capital " : " Abuja " ');
        expect(consoleSpy).toHaveBeenCalledWith(' " population " : " 200M " ');
        consoleSpy.mockRestore();
    });

    test('should greet the user with their name and a space gap', () => {
        expect(greetUser("Isaac")).toBe("Hello Isaac");
    });

    test('should classify days as weekend or weekday', () => {
        expect(weekdayOrWeekend("Saturday")).toBe("Saturday is a Weekend");
        expect(weekdayOrWeekend("Monday")).toBe("Monday is a Weekday");
    });

    test('should grade scores correctly including edge cases', () => {
        expect(grader(35)).toBe("F");
        expect(grader(45)).toBe("E");
        expect(grader(55)).toBe("D");
        expect(grader(65)).toBe("C");
        expect(grader(75)).toBe("B");
        expect(grader(85)).toBe("A");
    });

    test('should merge two separate objects dynamically', () => {
        const obj1 = { a: 1 };
        const obj2 = { b: 2 };
        expect(objectMerger(obj1, obj2)).toEqual({ a: 1, b: 2 });
    });

    test('should translate traffic light signals', () => {
        expect(trafficLightTranslator("Green")).toBe("Go");
        expect(trafficLightTranslator("Yellow")).toBe("Get Ready");
        expect(trafficLightTranslator("Red")).toBe("Stop");
    });

    test('should convert hour metrics to minutes', () => {
        expect(hoursToMinutes(2)).toBe(120);
        expect(hoursToMinutes(0)).toBe(0);
    });

    test('should add two numbers together correctly', () => {
        expect(sum(10, 5)).toBe(15);
    });

    test('should grant to the proper age range', () =>{
        expect(grantAccess(10)).toBe("Denied");
        expect(grantAccess(19)).toBe("Granted");

    });
