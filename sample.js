    let ms = 0, seconds = 0, minutes = 0, hours = 0;
    let timer
    let running = false

    function updateDisplay() {
      let h = hours.toString().padStart(2, "0")
      let m = minutes.toString().padStart(2, "0")
      let s = seconds.toString().padStart(2, "0")
      let milli = ms.toString().padStart(3, "0")
      document.getElementById("display-box").innerText = `${h}:${m}:${s}:${milli}`
    }

    function start() {
      if (!running) {
        running = true;
        timer = setInterval(() => {
          ms += 10
          if (ms >= 1000) {
            ms = 0
            seconds++
          }
          if (seconds >= 60) {
            seconds = 0
            minutes++
          }
          if (minutes >= 60) {
            minutes = 0
            hours++
          }
          updateDisplay()
        }, 10)
      }
    }

    function stop() {
      clearInterval(timer)
      running = false
    }

    function reset() {
      clearInterval(timer)
      running = false
      ms = seconds = minutes = hours = 0
      updateDisplay()
    }