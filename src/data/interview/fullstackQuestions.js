// src/data/interview/fullstackQuestions.js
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

  if (Array.isArray(baseDeck.questions)) {
    mergedDeck.questions = baseDeck.questions.map((baseQuestion, index) => {
      const practiceQuestion = practiceDeck.questions?.[index];
      if (!practiceQuestion) return baseQuestion;

      const mergedQuestion = {
        ...baseQuestion,
        ...practiceQuestion,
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

export function getLocalizedFullstackQuestions(
  language = "en",
  mode = "interview",
) {
  const dataset = language === "sv" ? svQuestions : enQuestions;
  if (mode !== "practice") {
    return dataset.fullstackQuestions;
  }

  const practiceDataset =
    language === "sv" ? svPracticeQuestions : enPracticeQuestions;
  return mergePracticeGroup(
    dataset.fullstackQuestions,
    practiceDataset.fullstackQuestions,
  );
}

// Default export bindings for direct imports (English as default)
export const fullstackBeforeQuestions = enQuestions.fullstackQuestions.fullstackBeforeQuestions;
export const fullstackAfterQuestions = enQuestions.fullstackQuestions.fullstackAfterQuestions;
export const fullstackProjectQuestions = enQuestions.fullstackQuestions.fullstackProjectQuestions;
