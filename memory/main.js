let memoryLeakArray = [];

function createLeak() {
  for (let i = 0; i < 10000; i++)
    memoryLeakArray.push({ data: Math.random(), id: i });
  console.log("done");
}

function clearLeak() {
  memoryLeakArray = [];
  console.log("Memory cleared");
}

// Detached DOM
const detached = document.createElement("h1");
detached.textContent = "SOY UNA FUGA DE MEMORIA";
