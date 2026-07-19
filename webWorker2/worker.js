self.onmessage = function (event) {
  let number = event.data;

  let total = 0;

  for (let i = 0; i <= number; i++) {
    total += i;
  }

  postMessage(total);
};
