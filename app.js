let digits = document.querySelectorAll(".digit");
let operations = document.querySelectorAll(".operation");
let enter = document.querySelector("#enter");
let result = document.querySelector(".result");
let delet = document.querySelector("#delet");

let current = "";
let prev = "";
let opr = null;

digits.forEach((digit) => {
  digit.addEventListener("click", () => {
    let number = digit.innerText;
    current += number;
    result.innerText = current;


  });
});

operations.forEach((operation) => {
  operation.addEventListener("click", () => {
    if (current === "") return;

    if (prev !== "") {
      prev = calculater(current, prev, opr).toString();
    } else {
      prev = current;
    }

    opr = operation.innerText;
    current = "";
    result.innerText = prev + opr;
  });
});

const calculater=(current, prev, opr)=>{
    let a = parseFloat(prev);
    let b = parseFloat(current);
    switch(opr){
        case '+':
            return a+b;
            break;
        case '-':
            return a-b;
            break;
        case '/':
            return a/b;
            break;
        case '*':
            return a*b;
            break;
        case '%':
            return a%b;
            break
        default:0
           return 0;
    }
}


enter.addEventListener("click", () => {
  if (current === "" || prev === "") return;

  let res = calculater(current, prev, opr);
  result.innerText = res;

  // allow chaining after result
  current = res.toString();
  prev = "";
  opr = null;
});



delet.addEventListener("click", () => {
    result.innerText = "";
    current = "";
    prev="";
    opr = "";
});
