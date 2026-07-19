let stopBtn = document.getElementById("stopBtn");
let startBtn = document.getElementById("startBtn");
let result = document.getElementById("result");

let worker;

function startWorker () {
    if (typeof (Worker) !== "undefined") {
        if (typeof (worker) == "undefined") {
            worker = new Worker("worker.js")
              worker.onmessage = function (event) {
                result.innerHTML = event.data;
              };
        }
          
        
    } else {
            result.innerHTML= "sorry,no web worker support"
        }

}

function stopWorker() {

    worker.terminate();
    worker = undefined;
 }

