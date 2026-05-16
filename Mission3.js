var objet = document.getElementById("greeting");

var score_eng = prompt("英語の点数を入力してください", 0);
var score_math = prompt("数学の点数を丹生勅してください");

if (score_eng > 70 && score_math > 60){
    objet.innerText = "合格おめでとう！";
}
else{
    objet.innerText = "おしい！不合格です。";
}

// // 0から9までの数を順番に表示し、さらに合計を求めるプログラム
// var count = 0;

// for (var i = 0; i < 10; i++){
//     console.log(i);
//     count += i;
// }

// console.log("合計は" + count + "です。");

// Fibonacci数列を求めるプログラム
// var a = 0;
// var b = 1;
// var c;
// for (var i = 0; i < 10; i++){
//     console.log(a);
//     c = a + b;
//     a = b;
//     b = c;
// }

// Fizz-Buzz
const Range = 30;

for (var i = 1; i <= Range; i++){
    if (i%3 == 0 && i%5 == 0){
        console.log("FizzBuzz");
    }
    else if (i%3 == 0){
        console.log("Fizz");
    } else if (i%5 == 0){
        console.log("Buzz");
    } else {
        console.log(i);
    }
}