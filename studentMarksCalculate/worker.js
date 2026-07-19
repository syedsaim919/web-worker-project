 function receiveMessage(event) {
   let marks = event.data;

   marks = marks.split(",");

   let total = 0;

   let highest = 0;

   let lowest = 100;

   for (let i = 0; i < marks.length; i++) {
     let mark = Number(marks[i]);

     total = total + mark;

     if (mark > highest) {
       highest = mark;
     }

     if (mark < lowest) {
       lowest = mark;
     }
   }

   let average = total / marks.length;

   let result =
     "Total: " +
     total +
     "<br>Average: " +
     average +
     "<br>Highest: " +
     highest +
     "<br>Lowest: " +
     lowest;

   postMessage(result);
 };
self.onmessage = receiveMessage;