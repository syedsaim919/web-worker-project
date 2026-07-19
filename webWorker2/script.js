let input = document.getElementById("numberInput");
let result = document.getElementById("result");

let worker;

function startWorker() {
  if (typeof Worker !== "undefined") {
    if (!worker) {
      worker = new Worker("worker.js");

      worker.onmessage = function (event) {
        result.innerHTML = "Result: " + event.data;
      };
    }

    let number = input.value;

      worker.postMessage(number);
      
  } else {
    result.innerHTML = "Browser does not support Worker";
  }
}

function stopWorker() {
  if (worker) {
    worker.terminate();

    worker = undefined;

    result.innerHTML = "Worker stopped";
  }
}
