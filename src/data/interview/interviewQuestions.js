// src/data/interview/interviewQuestions.js
import enQuestions from "./questions.en.js";
import svQuestions from "./questions.sv.js";
import enPracticeQuestions from "./practiceQuestions.en.js";
import svPracticeQuestions from "./practiceQuestions.sv.js";

function mergePracticeDeck(baseDeck, practiceDeck) {
  if (!practiceDeck) return baseDeck;

  const mergedDeck = {
    ...baseDeck,
    ...practiceDeck,
    id: baseDeck.id,
    difficulty: baseDeck.difficulty,
    estimatedTime: baseDeck.estimatedTime,
  };

  if (baseDeck.type !== undefined) {
    mergedDeck.type = baseDeck.type;
  }

  if (Array.isArray(baseDeck.projects)) {
    const practiceProjectsById = new Map(
      (practiceDeck.projects || []).map((project) => [project.id, project]),
    );
    mergedDeck.projects = baseDeck.projects.map((baseProject) => ({
      ...baseProject,
      ...(practiceProjectsById.get(baseProject.id) || {}),
      id: baseProject.id,
      name: baseProject.name,
      type: baseProject.type,
      technologies: baseProject.technologies,
      about: baseProject.about,
    }));
  }

  if (Array.isArray(baseDeck.questions)) {
    mergedDeck.questions = baseDeck.questions.map((baseQuestion, index) => {
      const practiceQuestion = practiceDeck.questions?.[index];
      if (!practiceQuestion) return baseQuestion;

      const mergedQuestion = {
        ...baseQuestion,
        ...practiceQuestion,
        originalQuestion: baseQuestion.question,
      };

      if (baseQuestion.code !== undefined) {
        mergedQuestion.code = baseQuestion.code;
      }

      if (Array.isArray(baseQuestion.followUps)) {
        mergedQuestion.followUps = baseQuestion.followUps.map(
          (baseFollowUp, followUpIndex) => ({
            ...baseFollowUp,
            ...(practiceQuestion.followUps?.[followUpIndex] || {}),
          }),
        );
      }

      return mergedQuestion;
    });
  }

  return mergedDeck;
}

function mergePracticeGroup(baseGroup, practiceGroup) {
  if (!practiceGroup) return baseGroup;
  return Object.fromEntries(
    Object.entries(baseGroup).map(([deckKey, baseDeck]) => [
      deckKey,
      mergePracticeDeck(baseDeck, practiceGroup[deckKey]),
    ]),
  );
}

export function getLocalizedInterviewQuestions(
  language = "en",
  mode = "interview",
) {
  const dataset = language === "sv" ? svQuestions : enQuestions;
  if (mode !== "practice") {
    return dataset.interviewQuestions;
  }

  const practiceDataset =
    language === "sv" ? svPracticeQuestions : enPracticeQuestions;
  return mergePracticeGroup(
    dataset.interviewQuestions,
    practiceDataset.interviewQuestions,
  );
}

// Default export bindings for direct imports (English as default)
export const beforeLiveCodingQuestions = enQuestions.interviewQuestions.beforeLiveCodingQuestions;
export const afterLiveCodingQuestions = enQuestions.interviewQuestions.afterLiveCodingQuestions;
export const portfolioBackgroundQuestions = enQuestions.interviewQuestions.portfolioBackgroundQuestions;
export const portfolioProjectQuestions = enQuestions.interviewQuestions.portfolioProjectQuestions;
export const githubRepoQuestions = enQuestions.interviewQuestions.githubRepoQuestions;
