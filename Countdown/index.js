function countdown(seconds) {
  return new Promise((resolve, reject) => {
    
    
    if (isNaN(seconds) || seconds < 0) {
      reject("Invalid input! Please enter a positive number.");
      return;
    }

    let current = seconds;

    function tick() {
      console.log(current);

      if (current === 0) {
        resolve("Countdown finished!");
      } else {
        current--;
        setTimeout(tick, 1000);
      }
    }

    tick();
  });
}

countdown(5)
  .then(msg => console.log(msg))
  .catch(err => console.error(err));
