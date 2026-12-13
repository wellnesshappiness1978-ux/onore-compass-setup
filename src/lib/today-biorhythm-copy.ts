import type { Language } from "./translations";

export type BiorhythmSubjectKind = "self" | "member" | "group";
export type BiorhythmSubject = { kind: BiorhythmSubjectKind; label: string };

type Copy = {
  self: string;
  person: (name: string) => string;
  biorhythm: (subject: string) => string;
  roadmap: (subject: string) => string;
  membersToday: (subject: string) => string;
  noMembers: string;
  lockedRoadmap: (subject: string) => string;
  roadmapNotify: (subject: string) => string;
};

const copy: Record<Language, Copy> = {
  ja: {
    self: "あなた",
    person: name => `${name}さん`,
    biorhythm: subject => `${subject}のバイオリズム`,
    roadmap: subject => `${subject}の年間ロードマップとバイオリズム`,
    membersToday: subject => `${subject}の今日のバイオリズム（各メンバー一覧）`,
    noMembers: "このグループに表示できるメンバーがいません。ファミリータブでメンバーを追加してください。",
    lockedRoadmap: subject => `${subject}の1年の流れを一緒に見られます。`,
    roadmapNotify: subject => `${subject}の今日のリズムを確認しましょう`,
  },
  en: {
    self: "Your",
    person: name => name,
    biorhythm: subject => subject === "Your" ? "Your biorhythm" : `${subject}’s biorhythm`,
    roadmap: subject => subject === "Your" ? "Your annual roadmap & biorhythm" : `${subject}’s annual roadmap & biorhythm`,
    membersToday: subject => `${subject}’s biorhythm today · member list`,
    noMembers: "This group has no members to show. Add them in the Family tab.",
    lockedRoadmap: subject => subject === "Your" ? "Explore your annual rhythm." : `Explore ${subject}’s annual rhythm.`,
    roadmapNotify: subject => `Check ${subject === "Your" ? "your" : `${subject}’s`} rhythm today`,
  },
  "zh-CN": {
    self: "你的",
    person: name => name,
    biorhythm: subject => subject === "你的" ? "你的生物节律" : `${subject}的生物节律`,
    roadmap: subject => subject === "你的" ? "你的年度路线图与生物节律" : `${subject}的年度路线图与生物节律`,
    membersToday: subject => `${subject}的今日生物节律（各成员列表）`,
    noMembers: "此群组暂时没有可显示的成员，请在家庭标签页添加成员。",
    lockedRoadmap: subject => `一起查看${subject === "你的" ? "你" : subject}的一年节奏。`,
    roadmapNotify: subject => `查看${subject === "你的" ? "你" : subject}的今日节奏`,
  },
  "zh-TW": {
    self: "你的",
    person: name => name,
    biorhythm: subject => subject === "你的" ? "你的生物節律" : `${subject}的生物節律`,
    roadmap: subject => subject === "你的" ? "你的年度路線圖與生物節律" : `${subject}的年度路線圖與生物節律`,
    membersToday: subject => `${subject}的今日生物節律（各成員列表）`,
    noMembers: "此群組暫時沒有可顯示的成員，請在家庭標籤頁新增成員。",
    lockedRoadmap: subject => `一起查看${subject === "你的" ? "你" : subject}的一年節奏。`,
    roadmapNotify: subject => `查看${subject === "你的" ? "你" : subject}的今日節奏`,
  },
  ko: {
    self: "당신의",
    person: name => name,
    biorhythm: subject => subject === "당신의" ? "당신의 바이오리듬" : `${subject}의 바이오리듬`,
    roadmap: subject => subject === "당신의" ? "당신의 연간 로드맵과 바이오리듬" : `${subject}의 연간 로드맵과 바이오리듬`,
    membersToday: subject => `${subject}의 오늘 바이오리듬(각 멤버 목록)`,
    noMembers: "이 그룹에 표시할 멤버가 없습니다. 패밀리 탭에서 멤버를 추가해 주세요.",
    lockedRoadmap: subject => `${subject === "당신의" ? "당신" : subject}의 한 해 흐름을 함께 볼 수 있습니다.`,
    roadmapNotify: subject => `${subject === "당신의" ? "당신" : subject}의 오늘 리듬을 확인해 보세요`,
  },
  es: {
    self: "Tu",
    person: name => name,
    biorhythm: subject => subject === "Tu" ? "Tu biorritmo" : `Biorritmo de ${subject}`,
    roadmap: subject => subject === "Tu" ? "Tu hoja de ruta anual y biorritmo" : `Hoja de ruta anual y biorritmo de ${subject}`,
    membersToday: subject => `Biorritmo de ${subject} hoy · lista de miembros`,
    noMembers: "Este grupo no tiene miembros para mostrar. Añádelos en la pestaña Familia.",
    lockedRoadmap: subject => subject === "Tu" ? "Explora tu ritmo anual." : `Explora el ritmo anual de ${subject}.`,
    roadmapNotify: subject => subject === "Tu" ? "Consulta tu ritmo de hoy" : `Consulta el ritmo de ${subject} hoy`,
  },
  fr: {
    self: "Votre",
    person: name => name,
    biorhythm: subject => subject === "Votre" ? "Votre biorythme" : `Biorythme de ${subject}`,
    roadmap: subject => subject === "Votre" ? "Votre feuille de route annuelle et biorythme" : `Feuille de route annuelle et biorythme de ${subject}`,
    membersToday: subject => `Biorythme de ${subject} aujourd’hui · liste des membres`,
    noMembers: "Ce groupe n’a aucun membre à afficher. Ajoutez-en dans l’onglet Famille.",
    lockedRoadmap: subject => subject === "Votre" ? "Découvrez votre rythme annuel." : `Découvrez le rythme annuel de ${subject}.`,
    roadmapNotify: subject => subject === "Votre" ? "Consultez votre rythme aujourd’hui" : `Consultez le rythme de ${subject} aujourd’hui`,
  },
};

export function todayBiorhythmLabels(language: Language, subject: BiorhythmSubject) {
  const c = copy[language];
  const name = subject.kind === "self" ? c.self : subject.kind === "member" ? c.person(subject.label) : subject.label;
  return {
    biorhythm: c.biorhythm(name),
    roadmap: c.roadmap(name),
    membersToday: c.membersToday(name),
    noMembers: c.noMembers,
    lockedRoadmap: c.lockedRoadmap(name),
    roadmapNotify: c.roadmapNotify(name),
  };
}

/** Only a selected group contributes a member list; personal subjects never show the roster. */
export function biorhythmListedMembers<T>(subject: BiorhythmSubject, groupMembers: T[]): T[] {
  return subject.kind === "group" ? groupMembers : [];
}
