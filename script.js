 fetch("https://9chnaec8il.execute-api.ap-south-1.amazonaws.com/count")
      .then(res => res.json())
      .then(data => {
        document.getElementById("visitor-count").innerText = data.count;
      })
      .catch(() => {
        document.getElementById("visitor-count").innerText = "Error";
      });