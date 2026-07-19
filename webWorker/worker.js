let count = 0;

function startCounting() {
  count++;

  console.log(count);

  postMessage(count);

  setTimeout(startCounting, 1000);
}

startCounting();
