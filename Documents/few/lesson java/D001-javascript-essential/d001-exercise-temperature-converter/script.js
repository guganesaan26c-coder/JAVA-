function temperatureConverter(temperature, unit) {
  // Return the converted temperature or null for an unsupported unit.
  if (unit === "C") {
    return (temperature * 9/5) + 32;
  } else if (unit === "F") {
    return (temperature - 32) * 5/9;
  } else {
    return null;
  }
}

console.log(temperatureConverter(30, "C")); 
console.log(temperatureConverter(90, "F")); 
console.log(temperatureConverter(0, "C")); 
console.log(temperatureConverter(10, "K")); 
console.log(Math.round(2.4)); 
console.log(Math.round(2.6)); 
console.log(Math.round(3.14159 * 100) / 100);

console.log(temperatureConverter(100, "c"));
console.log(temperatureConverter(-40, "f"));
console.log(temperatureConverter(-273.15, "C"));
console.log(temperatureConverter(-273.16, "C"));
console.log(temperatureConverter(-460, "F"));
console.log(temperatureConverter("30", "C"));
