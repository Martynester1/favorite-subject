const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

 
const survey = {
  id: 1,
  title: "Nejoblíbenější předmět",
  questions: [
    {
      id: "q1",
      text: "Jak jsi spokojený se školou?",
      type: "closed",
      options: ["Velmi", "Průměrně", "Nespokojen"]
    },
    {
      id: "q2",
      text: "Co bys zlepšil?",
      type: "open"
    }
  ]
};

// Načtení odpovědí
function loadResponses() {
  if (!fs.existsSync("responses.json")) return [];
  return JSON.parse(fs.readFileSync("responses.json"));
}

// Uložení odpovědi
function saveResponse(response) {
  const data = loadResponses();
  data.push(response);
  fs.writeFileSync("responses.json", JSON.stringify(data, null, 2));
}

// Formulář
app.get("/", (req, res) => {
  res.render("index", { survey });
});

// Odeslání
app.post("/submit", (req, res) => {
  const response = {
    surveyId: survey.id,

    firstName: req.body.firstName,
    lastName: req.body.lastName,
    subject: req.body.subject,
    subjectReason: req.body.subjectReason,

    answers: req.body,
    timestamp: new Date()
  };

  saveResponse(response);
  res.redirect("/results");
});

// Výsledky
app.get("/results", (req, res) => {
  const responses = loadResponses();

  const stats = {};

  survey.questions.forEach(q => {
    if (q.type === "closed") {
      stats[q.id] = {};
      q.options.forEach(opt => stats[q.id][opt] = 0);

      responses.forEach(r => {
        const ans = r.answers[q.id];
        if (stats[q.id][ans] !== undefined) {
          stats[q.id][ans]++;
        }
      });
    } else {
      stats[q.id] = responses.map(r => r.answers[q.id]);
    }
  });

  // statistika předmětů
  const subjectStats = {};
  responses.forEach(r => {
    if (!subjectStats[r.subject]) {
      subjectStats[r.subject] = 0;
    }
    subjectStats[r.subject]++;
  });

  res.render("results", { survey, stats, responses, subjectStats });
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});