let month = 5;
switch(true){
    case(month >= 1 && month <= 3):
    console.log("season : Winter");
    break;
    case(month >= 4 && month <= 6):
    console.log("season : spring");
    break;
    case (month >= 7 && month <= 9):
        console.log("season : Summer");
        break;
        case(month >= 10 && month <= 12):
        console.log("season : Autumn");
        break;
        default:
            console.log("Invalid Month");
}


console.log("Grade");
let marks = 80;
switch (true){
    case(marks >= 90 && marks <= 100):
        console.log("grade A");
        break;
        case(marks >= 75 ):
        console.log("Grade : B");
        break;
        case (marks >= 60 ):
        console.log("Grade : C");
        break;
        case (marks >= 40 ):
            console.log("Grade : D");
            break;
            default :
            console.log(" Invalid Month ");


}



