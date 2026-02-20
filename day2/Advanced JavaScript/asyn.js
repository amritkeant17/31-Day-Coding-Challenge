// async function greet() {
//   return "Hello";
// }

// greet().then(result => console.log(result));


function boilWater() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Water boiled");
    }, 2000);
  });
}

async function makeTea() {
  let result = await boilWater();
  console.log(result);
}

makeTea();