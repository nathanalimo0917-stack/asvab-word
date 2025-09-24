const quizQuestions = [
  { question: "1. Emphasize most nearly means:", answers: { a: "justify", b: "demean", c: "calculate", d: "accentuate" }, correct: "d" },
  { question: "2. Quarantine most nearly means:", answers: { a: "suggest", b: "substitute", c: "possess", d: "isolate" }, correct: "d" },
  { question: "3. His letter lashed yesterday's editorial.", answers: { a: "denied", b: "attacked", c: "examined", d: "questioned" }, correct: "b" },
  { question: "4. Grand most nearly means:", answers: { a: "practical", b: "standard", c: "magnificent", d: "burdensome" }, correct: "c" },
  { question: "5. Solitary most nearly means:", answers: { a: "alone", b: "placid", c: "unloving", d: "uncertain" }, correct: "a" },
  { question: "6. Defeated most nearly means:", answers: { a: "silent", b: "beaten", c: "absent", d: "involved" }, correct: "b" },
  { question: "7. She prepared the agenda for the meeting.", answers: { a: "invitations", b: "equipment needed", c: "publicity", d: "list of things to be done" }, correct: "d" },
  { question: "8. They harbored abandoned cats.", answers: { a: "found", b: "set free", c: "drowned", d: "sheltered" }, correct: "d" },
  { question: "9. Prosper most nearly means:", answers: { a: "thrive", b: "invent", c: "search", d: "accuse" }, correct: "a" },
  { question: "10. His job was to ERADICATE all pests.", answers: { a: "get rid of", b: "report on", c: "protect", d: "collect" }, correct: "a" },
  { question: "11. His job is to APPRAISE the jewels.", answers: { a: "display", b: "secure", c: "find buyer for", d: "judge value of" }, correct: "d" },
  { question: "12. Stern most nearly means:", answers: { a: "strict", b: "critical", c: "exaggerated", d: "unreasonable" }, correct: "a" },
  { question: "13. Mimic most nearly means:", answers: { a: "omit", b: "imitate", c: "depict", d: "comment" }, correct: "b" },
  { question: "14. They worked together to produce the maximum results.", answers: { a: "best informed", b: "longest running", c: "brightest colored", d: "greatest possible" }, correct: "d" },
  { question: "15. Prestige most nearly means:", answers: { a: "status", b: "assurance", c: "skepticism", d: "consideration" }, correct: "a" },
  { question: "16. Frolic most nearly means:", answers: { a: "play", b: "fidget", c: "upset", d: "entertain" }, correct: "a" },
  { question: "17. Durable most nearly means:", answers: { a: "colorful", b: "flimsy", c: "modern", d: "resilient" }, correct: "d" },
  { question: "18. Defective most nearly means:", answers: { a: "faulty", b: "invisible", c: "insecure", d: "offensive" }, correct: "a" },
  { question: "19. Contradictions most nearly means:", answers: { a: "announcements", b: "oppositions", c: "details", d: "praises" }, correct: "b" },
  { question: "20. This is one of the EXTERNAL signs of a faulty motor.", answers: { a: "hidden", b: "outer", c: "serious", d: "minor" }, correct: "b" },
  { question: "21. Surpass most nearly means:", answers: { a: "compete", b: "exceed", c: "direct", d: "finish" }, correct: "b" },
  { question: "22. We will long remember our PERILOUS journey.", answers: { a: "lengthy", b: "primitive", c: "chaotic", d: "hazardous" }, correct: "d" },
  { question: "23. Complexity most nearly means:", answers: { a: "majority", b: "intricacy", c: "entirety", d: "simplicity" }, correct: "b" },
  { question: "24. Blemish most nearly means:", answers: { a: "defect", b: "blend", c: "shame", d: "decoration" }, correct: "a" },
  { question: "25. Infuriate most nearly means:", answers: { a: "warm", b: "examine", c: "attack", d: "enrage" }, correct: "d" },
  { question: "26. You are invited to my ABODE:", answers: { a: "home", b: "office", c: "wedding", d: "graduation" }, correct: "a" },
  { question: "27. Inept most nearly means:", answers: { a: "selfish", b: "silly", c: "bungling", d: "choosy" }, correct: "c" },
  { question: "28. Oppressive most nearly means:", answers: { a: "inaccurate", b: "tyrannical", c: "contrary", d: "painful" }, correct: "b" },
  { question: "29. Void most nearly means:", answers: { a: "uneven", b: "empty", c: "irregular", d: "certain" }, correct: "b" },
  { question: "30. Fervently most nearly means:", answers: { a: "passionately", b: "expectantly", c: "fancifully", d: "painfully" }, correct: "a" },
  { question: "31. Nurture most nearly means:", answers: { a: "acquire", b: "neglect", c: "cultivate", d: "regulate" }, correct: "c" },
  { question: "32. Projectile most nearly means:", answers: { a: "assignment", b: "machine", c: "missile", d: "column" }, correct: "c" },
  { question: "33. Surplus most nearly means:", answers: { a: "advantage", b: "excess", c: "summit", d: "junk" }, correct: "b" },
  { question: "34. You'll just have to GROPE your way through the darkness.", answers: { a: "shield", b: "charge", c: "hasten", d: "fumble" }, correct: "d" },
  { question: "35. Inaugurate most nearly means:", answers: { a: "inspire", b: "induct", c: "transfer", d: "reconcile" }, correct: "b" },
  { question: "36. Adage most nearly means:", answers: { a: "receipt", b: "farewell", c: "proverb", d: "sum" }, correct: "c" },
  { question: "37. Devout most nearly means:", answers: { a: "open", b: "pious", c: "loose", d: "wicked" }, correct: "b" },
  { question: "38. Erratically most nearly means:", answers: { a: "irregularly", b: "outrageously", c: "frightfully", d: "incorrectly" }, correct: "a" },
  { question: "39. Sustain most nearly means:", answers: { a: "cease", b: "continue", c: "tolerate", d: "speculate" }, correct: "b" },
  { question: "40. The cashier NEGATED the charge on the item.", answers: { a: "forgot", b: "nullified", c: "questioned", d: "disputed" }, correct: "b" },
  { question: "41. They CONSOLED each other after the accident.", answers: { a: "vindicated", b: "arraigned", c: "esteemed", d: "solaced" }, correct: "d" },
  { question: "42. Crass most nearly means:", answers: { a: "brief", b: "crude", c: "split", d: "stubborn" }, correct: "b" },
  { question: "43. Skepticism most nearly means:", answers: { a: "consideration", b: "mannerism", c: "cynicism", d: "pliability" }, correct: "c" },
  { question: "44. Admonition most nearly means:", answers: { a: "warning", b: "approval", c: "pressure", d: "recognition" }, correct: "a" },
  { question: "45. Embody most nearly means:", answers: { a: "cloak", b: "exemplify", c: "camouflage", d: "discourage" }, correct: "b" },
  { question: "46. Peruse most nearly means:", answers: { a: "study", b: "begin", c: "ferment", d: "convince" }, correct: "a" },
  { question: "47. Unpretentious most nearly means:", answers: { a: "simple", b: "forgiving", c: "complicated", d: "inappropriate" }, correct: "a" },
  { question: "48. Decry most nearly means:", answers: { a: "disparage", b: "commend", c: "distribute", d: "exalt" }, correct: "a" },
  { question: "49. Cajole most nearly means:", answers: { a: "acquire", b: "harmonize", c: "wheedle", d: "discourage" }, correct: "c" },
  { question: "50. Moratorium most nearly means:", answers: { a: "review", b: "disclosure", c: "probability", d: "suspension" }, correct: "d" },
  { question: "51. Contentious most nearly means:", answers: { a: "accomplished", b: "quarrelsome", c: "greedy", d: "informal" }, correct: "b" },
  { question: "52. Most companies have a policy against NEPOTISM.", answers: { a: "stealing", b: "fundraising", c: "hiring relatives", d: "dating coworkers" }, correct: "c" },
  { question: "53. Broach most nearly means:", answers: { a: "justify", b: "forget", c: "ignore", d: "mention" }, correct: "d" },
  { question: "54. Lambaste most nearly means:", answers: { a: "honor", b: "cajole", c: "initiate", d: "chastise" }, correct: "d" },
  { question: "55. Construe most nearly means:", answers: { a: "direct", b: "interpret", c: "cover up", d: "educate" }, correct: "b" },
  { question: "56. Virulent most nearly means:", answers: { a: "cowardice", b: "noxious", c: "prognosis", d: "durable" }, correct: "b" },
  { question: "57. Ghastly most nearly means:", answers: { a: "infuriate", b: "void", c: "awful", d: "defective" }, correct: "c" },
  { question: "58. Cowardice most nearly means:", answers: { a: "admonition", b: "peruse", c: "complexity", d: "fear" }, correct: "d" },
  { question: "59. Resignation most nearly means:", answers: { a: "acceptance", b: "eradicate", c: "defeated", d: "prestige" }, correct: "a" },
  { question: "60. Cooperate most nearly means:", answers: { a: "greatest possible", b: "judge value of", c: "hiring relatives", d: "to work with" }, correct: "d" },
  { question: "61. Prognosis most nearly means:", answers: { a: "fervently", b: "forecast", c: "blemish", d: "devout" }, correct: "b" },
  { question: "62. Conceit most nearly means:", answers: { a: "console", b: "external", c: "perilous", d: "vanity" }, correct: "d" },
  { question: "63. Condemn most nearly means:", answers: { a: "list of things to be done", b: "to disapprove strongly", c: "magnificent", d: "consideration" }, correct: "b" }
];

function buildQuiz() {
  const output = [];
  quizQuestions.forEach((currentQ, qNumber) => {
    const answers = [];
    for (let letter in currentQ.answers) {
      answers.push(
        `<label>
          <input type="radio" name="question${qNumber}" value="${letter}">
          <strong>${letter.toUpperCase()}.</strong> ${currentQ.answers[letter]}
        </label>`
      );
    }
    output.push(
      `<div class="question">${currentQ.question}</div>
       <div class="answers" data-q="${qNumber}">${answers.join('')}</div>`
    );
  });
  document.getElementById("quiz").innerHTML = output.join('');
}

function showResults() {
  const answerContainers = document.querySelectorAll('.answers');
  let numCorrect = 0;

  answerContainers.forEach((container, index) => {
    const selector = `input[name=question${index}]:checked`;
    const checked = container.querySelector(selector);
    const userAnswer = checked ? checked.value : null;

    // clear any previous classes
    container.classList.remove('correct','incorrect');

    if (userAnswer === quizQuestions[index].correct) {
      numCorrect++;
      container.classList.add('correct');
    } else {
      container.classList.add('incorrect');
    }
  });

  const results = document.getElementById('results');
  results.textContent = `${numCorrect} out of ${quizQuestions.length} correct`;
  // optional: show percentage
  const pct = Math.round((numCorrect / quizQuestions.length) * 100);
  results.textContent += ` — ${pct}%`;
}

function resetQuiz() {
  document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
  document.querySelectorAll('.answers').forEach(c => { c.classList.remove('correct','incorrect'); });
  document.getElementById('results').textContent = '';
}

// init
buildQuiz();
document.getElementById('submit').addEventListener('click', showResults);
document.getElementById('reset').addEventListener('click', resetQuiz);
