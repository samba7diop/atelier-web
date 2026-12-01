const { test, expect } = require('@playwright/test');

const courses = ['html', 'css', 'javascript', 'php', 'python', 'pythonweb', 'projet'];

async function passQuiz(page, courseKey, lessonIndex = 0) {
  const questionCount = await page.evaluate(({ course, index }) => {
    const quiz = window.COURS[course].L[index].z;
    const sourceQuestions = Array.isArray(quiz) ? quiz : [quiz];
    const questionElements = document.querySelectorAll('.quiz-question');
    sourceQuestions.forEach((question, questionIndex) => {
      questionElements[questionIndex].querySelectorAll('button')[question.a].click();
    });
    return sourceQuestions.length;
  }, { course: courseKey, index: lessonIndex });

  await expect(page.locator('.quiz-score')).toHaveText(`Score : ${questionCount} / ${questionCount}`);
}

test('chaque leçon affiche cinq questions et peut être validée', async ({ page }) => {
  test.setTimeout(180_000);

  for (const course of courses) {
    await page.goto(`/${course}.html`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const lessonCount = await page.evaluate((key) => window.COURS[key].L.length, course);

    for (let lessonIndex = 0; lessonIndex < lessonCount; lessonIndex += 1) {
      await expect(page.locator('.quiz-question')).toHaveCount(5);
      await passQuiz(page, course, lessonIndex);
      await expect(page.getByRole('button', { name: 'Marquer la leçon comme terminée' })).toBeEnabled();
      await page.getByRole('button', { name: 'Marquer la leçon comme terminée' }).click();

      if (lessonIndex < lessonCount - 1) {
        await expect(page.getByRole('button', { name: 'Leçon suivante →' })).toBeEnabled();
        await page.getByRole('button', { name: 'Leçon suivante →' }).click();
      }
    }
  }
});

test('les réponses incorrectes expliquent l’erreur et restent réessayables', async ({ page }) => {
  await page.goto('/html.html');

  const firstQuestion = page.locator('.quiz-question').first();
  const question = await page.evaluate(() => {
    const quiz = window.COURS.html.L[0].z;
    return (Array.isArray(quiz) ? quiz : [quiz])[0];
  });
  const wrongAnswerIndex = (question.a + 1) % question.o.length;
  const wrongAnswer = firstQuestion.getByRole('button').nth(wrongAnswerIndex);

  await wrongAnswer.click();
  await expect(firstQuestion.locator('.quiz-status')).toContainText('Pas tout à fait.');
  await expect(firstQuestion.locator('.quiz-status')).toContainText(question.e);
  await expect(wrongAnswer).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Marquer la leçon comme terminée' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Leçon suivante →' })).toBeDisabled();

  await firstQuestion.getByRole('button').nth(question.a).click();
  await expect(firstQuestion.locator('.quiz-status')).toContainText('Exact !');
});

test('la réussite et la leçon terminée persistent après rechargement et peuvent être réinitialisées', async ({ page }) => {
  await page.goto('/html.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await passQuiz(page, 'html');
  await page.reload();
  await expect(page.locator('.quiz-score')).toHaveText('Score : 5 / 5');
  await expect(page.getByRole('button', { name: 'Marquer la leçon comme terminée' })).toBeEnabled();

  await page.getByRole('button', { name: 'Marquer la leçon comme terminée' }).click();
  await page.reload();
  await expect(page.locator('.progress-label')).toContainText('1 /');
  await page.locator('.lesson-nav button').first().click();
  await expect(page.getByRole('button', { name: 'Leçon terminée ✓' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Leçon suivante →' })).toBeEnabled();

  await page.evaluate(() => {
    localStorage.removeItem('atelier2');
    localStorage.removeItem('atelier2-quiz');
  });
  await page.reload();
  await expect(page.getByRole('button', { name: 'Marquer la leçon comme terminée' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Leçon suivante →' })).toBeDisabled();
  await expect(page.locator('.progress-label')).toContainText('0 /');
});

test('le quiz est utilisable au clavier et la page tient sur un écran mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/html.html');

  const firstAnswer = page.locator('.quiz-question').first().getByRole('button').first();
  await firstAnswer.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.quiz-question').first().locator('.quiz-status')).not.toBeEmpty();

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});
