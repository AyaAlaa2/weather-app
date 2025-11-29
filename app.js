const forecast = require("./data/forecast.js");
const geocode = require("./data/geocode.js");

const country = process.argv[2];

geocode.geocode(country, (error, data) => {
  if (error) {
    console.log("ERROR : ", error);
  } else {
    console.log("Data :", data);
    forecast.forecast(data.longtitude, data.latitude, (error, data) => {
      if (error) {
        console.log("ERROR : ", error);
      } else {
        console.log("Data : ", data);
      }
    });
  }
});
