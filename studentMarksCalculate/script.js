let worker;

let marks = document.getElementById("marks");

let result = document.getElementById("result");

function startWorker() {
  if (typeof Worker !== "undefined") {
    if (!worker) {
      worker = new Worker("worker.js");

      worker.onmessage = function (event) {
        result.innerHTML = event.data;
      };
    }
    
    let data = marks.value;

    worker.postMessage(marks.value);
  } else {
    result.innerHTML = "Worker not supported";
  }
}



