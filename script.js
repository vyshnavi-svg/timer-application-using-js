var Ctime = document.querySelector("#Ctime");
var Cdate = document.querySelector("#Cdate");
var Cday = document.querySelector("#Cday");
function fun() {
    setInterval(() => {
        Cdate.innerHTML = new Date().toLocaleDateString();

        const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        Cday.innerHTML = days[new Date().getDay()];
        let hr, min , sec;

        hr = new Date().getHours();
        min = new Date().getMinutes();
        sec = new Date().getSeconds();

        let status = hr < 12 ? "AM" : "PM";

        hr = hr< 10?'0'+hr:hr;
        min = min<10?'0'+min : min;
        sec = sec<10?'0'+sec : sec;

        let str = `${hr}:${min}:${sec} ${status}`;
        Ctime.innerText = str;
    }, 1000);
}

fun();