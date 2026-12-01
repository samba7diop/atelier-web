const fs = require('fs');
const vm = require('vm');

const context = { window: {} };
vm.createContext(context);
['data.js', 'extended-data.js', 'python-data.js'].forEach((file) => {
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
});

const courses = context.window.COURS;
const errors = [];

for (const [courseKey, course] of Object.entries(courses)) {
  if (!Array.isArray(course.L) || course.L.length === 0) {
    errors.push(`${courseKey}: le parcours ne contient aucune leçon`);
    continue;
  }
  course.L.forEach((lesson, index) => {
    const label = `${courseKey} / leçon ${index + 1}`;
    if (!lesson.t || !lesson.p || !lesson.sections?.length) errors.push(`${label}: contenu incomplet`);
    const questions = Array.isArray(lesson.z) ? lesson.z : [lesson.z];
    if (!lesson.z || questions.length < 1) errors.push(`${label}: aucun quiz source`);
    questions.forEach((question, questionIndex) => {
      if (!question.q || !Array.isArray(question.o) || question.o.length < 3) {
        errors.push(`${label} / question ${questionIndex + 1}: question ou réponses incomplètes`);
      }
      if (!Number.isInteger(question.a) || question.a < 0 || question.a >= question.o.length) {
        errors.push(`${label} / question ${questionIndex + 1}: bonne réponse invalide`);
      }
      if (!question.e) errors.push(`${label} / question ${questionIndex + 1}: explication absente`);
    });
  });
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const lessonCount = Object.values(courses).reduce((total, course) => total + course.L.length, 0);
  console.log(`Validation réussie : ${Object.keys(courses).length} parcours, ${lessonCount} leçons et quiz sources valides.`);
}
