function boilWater() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Water is boiled");
    }, 2000);
  });
}

boilWater()
  .then(result => console.log(result))
  .catch(error => console.log(error));