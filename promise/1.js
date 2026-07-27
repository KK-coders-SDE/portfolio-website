const p1 = Promise.reject("❌ Fail");
const p2 = Promise.resolve("✅ Success");
const p3 = Promise.reject("❌ Another Fail");

Promise.any([p1, p2, p3])
  .then(value => console.log(value)) // ✅ Success
  .catch(err => console.error(err));
// Simulating API call with Promise
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let ok = true;
      if (ok) resolve("📦 Data received!");
      else reject("🚨 Error fetching data!");
    }, 1000);
  });
}

fetchData()
  .then(data => console.log(data))
  .catch(err => console.error(err))
  .finally(() => console.log("🔔 Request finished."));
