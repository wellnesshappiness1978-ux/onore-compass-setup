import { createServerFn } from "@tanstack/react-start";
import { precisionObject } from "./precision-reading.server";
import { z } from "zod";
import { supportiveWritingVoice } from "./writing-voice.ts";
import { multiPersonContext, multiPersonDirectives } from "./multi-person-context";

const lang = z.enum(["ja", "en", "zh-CN", "zh-TW", "ko", "es", "fr"]);
const memberSummary = z.object({
  id: z.string().max(60), name: z.string().max(60), role: z.string().max(60), skills: z.array(z.string().max(30)).max(12),
  relationship: z.string().max(60), relationshipType: z.string().max(30), birthDate: z.string().date(), birthTime: z.string().max(5), birthPlace: z.string().max(170), siblingOrder: z.string().max(80), gender: z.string().max(20), bloodType: z.string().max(4),
  teamRole: z.string().max(30), element: z.string().max(10), lifePath: z.number().int(), biorhythm: z.number().int(),
});

const RULES = `Never judge people as good or bad hires and never claim certainty, guaranteed outcomes or health effects. Explain how each member's strengths and gaps complement the others. ${multiPersonDirectives} ${supportiveWritingVoice}`;
const teamPerson = (m: z.infer<typeof memberSummary>) => ({ label: m.name, relationship: m.relationship || undefined, role: m.role || undefined, birthDate: m.birthDate, birthTime: m.birthTime, bloodType: m.bloodType, birthPlace: m.birthPlace || undefined });
const outputLanguage = (language: z.infer<typeof lang>) => language === "ja"
  ? "Write every user-visible sentence entirely in natural Japanese. Do not use English headings, labels, or explanatory phrases."
  : `Write in language ${language}.`;

const draftOut = z.object({
  recommendedSize: z.number().int().min(1).max(30),
  ranking: z.array(z.object({ id: z.string(), score: z.number().int().min(0).max(100), reason: z.string().max(240) })).max(30),
  features: z.string().max(600), evaluation: z.string().max(600), cautions: z.string().max(600),
});

export const draftProjectTeam = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({
    goal: z.string().trim().min(3).max(500), headcount: z.number().int().min(0).max(30),
    members: z.array(memberSummary).min(1).max(100), fixedIds: z.array(z.string()).max(30).optional(), language: lang,
  }).parse(input))
  .handler(async ({ data }) => {
    const fixed = data.fixedIds?.length ? `The user manually fixed this exact team; rank ONLY these ids and evaluate the combination: ${data.fixedIds.join(", ")}.` : `Select the best team (${data.headcount ? `exactly ${data.headcount} people` : "choose the optimal size"}) from the candidates and rank them best first.`;
    const output = await precisionObject(`${RULES}\n${outputLanguage(data.language)} Project goal: ${data.goal}\n${fixed}\n${multiPersonContext(data.members.map(teamPerson), { goal: data.goal })}\nCandidates (JSON): ${JSON.stringify(data.members)}\nReturn ids exactly as given. Scores reflect fit for this goal considering role balance, element synergy and today's biorhythm. features = team combination character, evaluation = overall assessment, cautions = points to watch.`,draftOut,undefined,undefined,{scratchpad:false});
    const valid = new Set(data.members.map((m) => m.id));
    return { ...output, ranking: output.ranking.filter((r) => valid.has(r.id)) };
  });

const guideOut = z.object({ praise: z.string().max(500), ngInstructions: z.string().max(500), lowMotivation: z.string().max(500) });

export const generateOneOnOneGuide = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ member: memberSummary, language: lang }).parse(input))
  .handler(async ({ data }) => {
    const output = await precisionObject(`${RULES}\n${outputLanguage(data.language)} Use every available profile field but never infer a missing one. Write a short, personal 1on1 guide about this team member: ${JSON.stringify(data.member)}.\n${multiPersonContext([teamPerson(data.member)])}\n praise = 2-3 concrete phrases, starting with the exact first question the leader should ask in the 1on1. ngInstructions = approaches to avoid. lowMotivation = practical support when motivation dips. Keep each field concise and respectful.`,guideOut,undefined,undefined,{scratchpad:false});
    return output;
  });

const recruitOut = z.object({
  teamFit: z.string().max(600), rolePrediction: z.string().max(600), motivation: z.string().max(600), onboarding: z.string().max(600),
});

export const analyzeCandidate = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({
    candidate: z.object({ name: z.string().trim().max(60), role: z.string().max(30), element: z.string().max(10), lifePath: z.number().int(), avgFit: z.number().int() }),
    pairs: z.array(z.object({ name: z.string().max(60), teamRole: z.string().max(30), score: z.number().int() })).max(100),
    language: lang,
  }).parse(input))
  .handler(async ({ data }) => {
    const output = await precisionObject(`${RULES}\n${outputLanguage(data.language)} This is a hiring-interview reflection aid. It must NEVER be used as a pass/fail criterion; say the decision rests on skills, experience and the interview itself. Candidate: ${JSON.stringify(data.candidate)}. Compatibility scores with existing members: ${JSON.stringify(data.pairs)}.\nteamFit = how they may mesh with the current team, naming 1-3 members with high scores. rolePrediction = the role they may naturally take in the organisation. motivation = how to sustain their motivation after joining (praise style, environment). onboarding = first-90-days support tips for the manager. Keep every field concise, warm and concrete in the requested language.`,recruitOut,undefined,undefined,{scratchpad:false});
    return output;
  });
