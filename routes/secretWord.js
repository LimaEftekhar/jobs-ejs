const express = require("express");
const router = express.Router();

// GET the /secretWord
router.get("/", (req, res) => {
  if (!req.session.secretWord){
      req.session.secretWord = "syzygy";
  }

  res.render("secretWord", {
    secretWord: req.session.secretWord,
    // _csrf: req.csrfToken(), // generate a fresh CSRF token per request
  });
});

// POST the /secretWord
router.post("/", (req, res) => {
  const submitted = req.body.secretWord;

  if (submitted.toUpperCase()[0] === "P") {
    req.flash("error", "That word won't work! Cannot start with 'P'");
  } else {
    req.session.secretWord = submitted;
    req.flash("info", "The secret word was changed.");
  }

  res.redirect("/secretWord");
});

module.exports = router;
