function launchBrowser(a) {
    if (a == "chrome") {
        console.log("Chrome Browser Launch");
    } else {
        console.log("Other Browser Launch");
    }
}

function runTests(b) {
    switch (b) {
        case "smoke":
            console.log("Smoke Test");
            break;
        case "sanity":
            console.log("Sanity Test");
            break;
        case "regression":
            console.log("Regression Test");
            break;
        default:
            console.log("Smoke Test");
    }
}

let a = "chrome";
let b = "sanity";

launchBrowser(a);
runTests(b);