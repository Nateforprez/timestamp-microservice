// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

app.get("/api/:date", (req, res) => {
  const userDate = req.params.date; 
  let validDate; 

  if (isNaN(userDate)) {
    validDate = new Date(userDate);//adding the "T00:00:00 here forces the date to be at midnight w/ respect to your local time, and there is an offset between that and the UTC time "
    console.log(validDate);
    console.log(validDate.getTime())
  } else {
    validDate = new Date(Number(userDate)); 
    console.log(validDate.toUTCString());
    console.log(validDate.getTime())
  }
  
  if (isNaN(validDate.getTime()))
    res.json({"error": "Invalid Date"}); 

  //const [week, month, day, year] = validDate.toDateString().split(' '); //format and split it into idividual tokens
  //const dateFormat = `${week}, ${day} ${month} ${year}`; 
  res.json({"unix": validDate.getTime(), "utc": validDate.toUTCString()}); 
  //res.send(`${dateFormat + "00:00:00 GMT"}`); 

}); 

app.get("/api", (req, res) => {
  let validDate = new Date(); 
  res.json({"unix": validDate.getTime(), "utc": validDate.toUTCString()}); 
}); 

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
