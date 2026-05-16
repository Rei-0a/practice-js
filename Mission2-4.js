var objet = document.getElementById("greeting");
var text = objet.innerText;

var input_text = prompt("好きな言葉を入力してください", "Hello World!");
objet.innerText = input_text;

function datetimeshow() {

    // var now = new Date();   // Fri Apr 09~表記
    var year = new Date().getFullYear();
    var month = new Date().getMonth() + 1;  // 月は0から始まるため、+1する
    var date = new Date().getDate();
    var hour = new Date().getHours();
    var minute = new Date().getMinutes();
    var second = new Date().getSeconds();
    var now = year + "年" + month + "月" + date + "日 " + hour + "時" + minute + "分" + second + "秒";
    objet.innerText = now;
    console.log(now);
}