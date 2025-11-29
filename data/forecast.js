const request = require("request");

const forecast = (longtitude, latitude, callback) => {
  const url = `https://api.weatherapi.com/v1/current.json?key=b708d7303c5c4e7f89e92859252811&q=${latitude},${longtitude}`;

  request({ url, json: true }, (error, response) => {
    if (error) {
      callback("Unable to connect to weather service!", undefined);
    } else if (response.body.error) {
      callback(response.body.error.message, undefined);
    } else {
      callback(
        undefined,
        `Wether in ${response.body.location.name} is ${response.body.current.condition.text} , and temp is ${response.body.current.temp_c}`
      );
    }
  });
};

module.exports = { forecast };
