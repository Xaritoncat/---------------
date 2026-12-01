const urlParams = new URLSearchParams(window.location.search);
const previos_value = document.querySelector(".current-workout__value");
const current_workout = document.querySelector(".current-workout")
const greeting = document.querySelector(".greeting")
const ref = document.referrer





const counter_btn_minus = document.querySelector(".counter__btn--minus");
const counter_btn_plus  = document.querySelector(".counter__btn--plus");
const counter_value     = document.querySelector(".counter__value");

let count = Number(urlParams.get("count")) || 0;

if (counter_btn_plus && counter_btn_minus && counter_value) {
    counter_value.textContent = count;
    counter_btn_minus.disabled = count <= 0;

    counter_btn_plus.addEventListener("click", () => {
        count += 1;
        counter_value.textContent = count;
        counter_btn_minus.disabled = false;
    });

    counter_btn_minus.addEventListener("click", () => {
        if (count > 0) {
            count -= 1;
            counter_value.textContent = count;
            counter_btn_minus.disabled = count <= 0;
        }
    });
}

const timer = document.querySelector(".this__timer");
let timeelapsed = 0;
let intervalID = null;

let weight = 70
const saveweight = localStorage.getItem("weight")
if (saveweight){
    weight = Number(saveweight)
}else {
    let norm_weight = Number(urlParams.get("weight"))
    if (norm_weight > 0){
        weight = norm_weight
    }
    
}

function updatetimer() {
    if (!timer) return;
    const min = String(Math.floor(timeelapsed / 60)).padStart(2, "0");
    const sec = String(timeelapsed % 60).padStart(2, "0");
    timer.textContent = `${min}:${sec}`;
}

if (timer) {
    updatetimer();
    if (!intervalID) {
        intervalID = setInterval(() => {
            timeelapsed++;
            updatetimer();
        }, 1000);
    }
}


const finishBtn = document.querySelector(".finish");
if (finishBtn) {
    finishBtn.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.setItem("pastResult", String(count))
        localStorage.removeItem("test_need")


        let w = Number(localStorage.getItem("weight")) || Number(urlParams.get("weight")) || 0
        if (!w || isNaN(w) || w <= 0){
            const input = prompt("Введите свой вес")
            w = Number(input)
            if (input === null || input.trim() === "" || isNaN(w) || w <= 0){
                alert("Введите корректный вес")
                return
            }
        }
        localStorage.setItem("weight",w)
        setTimeout(() => {
            const min = Math.floor(timeelapsed / 60);
            const sec = timeelapsed % 60;
            const cal = Math.round(w * (timeelapsed / 60) * 4);

            window.location.href =
                "two_part.html?count=" + count +
                "&time=" + (min * 60 + sec) +
                "&calories=" + cal +
                "&weight=" + w
        }, 4000);
    });
}

const startBtn = document.getElementById("start-btn");

if (previos_value) {
    const result = urlParams.get("count") || "0";
    previos_value.textContent = result;

    const time = urlParams.get("time");
    if (time){
        const min = Math.floor(time / 60);
        const sec = time % 60;
        const timeText = min > 0 ? min + " мин " + sec + " сек" : sec + " сек";
        const labels = document.querySelectorAll(".train-data__label");
        if (labels[0]) labels[0].textContent = "Time: " + timeText;
    }
    
    const cal = urlParams.get("calories");
    if (cal) {
        const labels = document.querySelectorAll(".train-data__label");
        if (labels[1]) labels[1].textContent = "Calories: " + cal + " kcal";
    }
}


if (current_workout){
    setTimeout(() => {
        window.location.href = "index.html?" + urlParams.toString()
        
    },1000)    
}

const value_for_pullup = document.querySelectorAll(".results__info-value")
const value1 = value_for_pullup[0]
const value2 = value_for_pullup[1]
const value3 = value_for_pullup[2]
if (value1){
    value1.textContent = Number(urlParams.get("count")) + " " + "pull-ups"
    value2.textContent = Number(urlParams.get("time")) + " " + "seconds"
    value3.textContent = Number(urlParams.get("calories")) + " " + "calories"
}


let pastResult = 10
const savepastresult = localStorage.getItem("pastResult")
if (savepastresult){
    pastResult = Number(savepastresult)
}else{
    localStorage.setItem("test_need", "true")
}


function instr_of_pullups_for_first_day(pastResult) {
    let first_koef = 55;
    let first = Math.round(((first_koef / 100) * pastResult));
    let second = Math.round((((first_koef - 6) / 100) * pastResult));
    let third = Math.round((((first_koef - 12) / 100) * pastResult));
    let fourth = Math.round((((first_koef - 18) / 100) * pastResult));
    let fith = Math.round((((first_koef - 24) / 100) * pastResult));
    return [first, second, third, fourth, fith];
}
function instr_of_pullups_for_second_day(pastResult) {
    let first_koef = 60;
    let first = Math.round(((first_koef / 100) * pastResult));
    let second = Math.round((((first_koef - 6) / 100) * pastResult));
    let third = Math.round((((first_koef - 12) / 100) * pastResult));
    let fourth = Math.round((((first_koef - 18) / 100) * pastResult));
    let fith = Math.round((((first_koef - 24) / 100) * pastResult));
    return [first, second, third, fourth, fith];
}
function instr_of_pullups_for_third_day(pastResult) {
    let first_koef = 63;
    let first = Math.round(((first_koef / 100) * pastResult));
    let second = Math.round((((first_koef - 6) / 100) * pastResult));
    let third = Math.round((((first_koef - 12) / 100) * pastResult));
    let fourth = Math.round((((first_koef - 18) / 100) * pastResult));
    let fith = Math.round((((first_koef - 24) / 100) * pastResult));
    return [first, second, third, fourth, fith];
}





let t1 = 0.5, t2 = 1, t3 = 1.5;
if (pastResult > 5 && pastResult <= 15) { t1 = 1; t2 = 1.5; t3 = 2; }
else if (pastResult > 15) { t1 = 2.5; t2 = 3; t3 = 3.5; }

const day1 = document.querySelector(".day1")
const day2 = document.querySelector(".day2")
const day3 = document.querySelector(".day3")

if (day1) {
    if (localStorage.getItem("test_need")=== "true"){
        day1.textContent = "Do test"
        day2.textContent = ""
        day3.textContent = ""
    }else{
        day1.textContent = instr_of_pullups_for_first_day(pastResult).join(" ")
        day2.textContent = instr_of_pullups_for_second_day(pastResult).join(" ")
        day3.textContent = instr_of_pullups_for_third_day(pastResult).join(" ")
    }
}


const btn_go_train = document.querySelector(".btn_start");
if (btn_go_train) {
    btn_go_train.addEventListener("click", (e) => {
        e.preventDefault();
        if (localStorage.getItem("test_need") === "true") {
            window.location.href = "three_part.html"
            return
        }
        const d1 = localStorage.getItem("day1_done") === "true"
        const d2 = localStorage.getItem("day2_done") === "true"
        const d3 = localStorage.getItem("day3_done") === "true"
        let day_target = null
        if(!d1){day_target = 1}
        else if(!d2){day_target = 2}
        else if(!d3){day_target = 3}
        if(day_target === null){
            alert("Все три тренировки пройдены готовься к тесту на максимально количество подтягиваний")
            localStorage.removeItem("day1_done")
            localStorage.removeItem("day2_done")
            localStorage.removeItem("day3_done")
            localStorage.setItem("test_need",true)
            return
        }
        let w = Number(localStorage.getItem("weight")) || Number(urlParams.get("weight")) || 0
        if (!w || isNaN(w) || w <= 0){
            const input = prompt("Введите свой вес тела (кг)");
        
            w = Number(input)
            if (input === null || input.trim() === "" || isNaN(w) || w <= 0) {
                alert("Введите корректный вес");
                return;
            }
            
        }
       
        localStorage.setItem("weight",w)

        

        
        window.location.href = "train" + day_target + ".html?count=" + pastResult + "&weight=" + w
                
    });
}







const prog1 = instr_of_pullups_for_first_day(pastResult)
const prog2 = instr_of_pullups_for_second_day(pastResult)
const prog3 = instr_of_pullups_for_third_day(pastResult)
const next_button = document.querySelector(".next")

if (window.location.pathname.includes("train1")){
    let pull_ups1 = document.querySelector(".pull_ups1")
    let ul = document.querySelector(".ul")
    let i = 0
    pull_ups1.textContent = instr_of_pullups_for_first_day(pastResult).join(" ")
if (next_button){
    next_button.addEventListener("click",() => {
        if (i >= prog1.length){
            alert("Сегодняшняя тренировка завершина")
            localStorage.setItem("day1_done", "true")
            const min = Math.floor(timeelapsed / 60);
            const sec = timeelapsed % 60;
            const cal = Math.round(weight * (timeelapsed / 60) * 4);

            window.location.href =
                "index.html?count=" + pastResult +
                "&time=" + (min * 60 + sec) +
                "&calories=" + cal +
                "&weight=" + weight
            return;
        }
        let li = document.createElement("li")
        li.classList.add("need_slot")
        li.textContent = "Подход" + " " + (i+1) + " " + ":" + " " + prog1[i] + " " + "раз"
        ul.appendChild(li)
        li.scrollIntoView({ behavior: "smooth", block: "end" })
        i++
    
    })
}
}




if (window.location.pathname.includes("train2")){
    let pull_ups2 = document.querySelector(".pull_ups2")
    let ul = document.querySelector(".ul")
    let i = 0
    pull_ups2.textContent = instr_of_pullups_for_second_day(pastResult).join(" ")
if (next_button){
    next_button.addEventListener("click",() => {
        if (i >= prog2.length){
            alert("Сегодняшняя тренировка завершина")
            localStorage.setItem("day2_done", "true")
            const min = Math.floor(timeelapsed / 60);
            const sec = timeelapsed % 60;
            const cal = Math.round(weight * (timeelapsed / 60) * 4);

            window.location.href =
                "index.html?count=" + pastResult +
                "&time=" + (min * 60 + sec) +
                "&calories=" + cal +
                "&weight=" + weight
            return
        }
        let li = document.createElement("li")
        li.classList.add("need_slot")
        li.textContent = "Подход" + " " + (i+1) + " " + ":" + " " + prog2[i] + " " + "раз"
        ul.appendChild(li)
        li.scrollIntoView({ behavior: "smooth", block: "end" })
        i++
    
    })
}
}



if (window.location.pathname.includes("train3")){
    let pull_ups3 = document.querySelector(".pull_ups3")
    let ul = document.querySelector(".ul")
    let i = 0
    pull_ups3.textContent = instr_of_pullups_for_third_day(pastResult).join(" ")
if (next_button){
    next_button.addEventListener("click",() => {
        if (i >= prog3.length){
            alert("Сегодняшняя тренировка завершина")
            localStorage.setItem("day3_done", "true")
            const min = Math.floor(timeelapsed / 60);
            const sec = timeelapsed % 60;
            const cal = Math.round(weight * (timeelapsed / 60) * 4);

            window.location.href =
                "index.html?count=" + pastResult +
                "&time=" + (min * 60 + sec) +
                "&calories=" + cal +
                "&weight=" + weight
            return
        }
        let li = document.createElement("li")
        li.classList.add("need_slot")
        li.textContent = "Подход" + " " + (i+1) + " " + ":" + " " + prog3[i] + " " + "раз"
        ul.appendChild(li)
        li.scrollIntoView({ behavior: "smooth", block: "end" })
        i++
    
    })
}
}