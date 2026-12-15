import ossContributionsRaw from "./oss-contributions.json";
import type { Locale, OssContribution } from "../types";

/**
 * Open Source Contributions (auto-synced via `bun run sync`)
 *
 * `scripts/sync-github.ts` discovers every public external repository where
 * @franciscorcastro has a merged or open PR and writes `oss-contributions.json`.
 * Optional curated summaries below refine wording/PT translations; any newly
 * discovered repository automatically appears using its GitHub description.
 */
const SUMMARY_OVERRIDES: Record<Locale, Record<string, string>> = {
  en: {
    "elie222/rakazo": "Open-source AI assistant with bring-your-own model and sandbox.",
    "vinzdg/codenotch":
      "Desktop utility that pins AI coding usage limits from Claude Code, Cursor, and Codex to the screen edge.",
    "dongdongbh/Mindwtr":
      "Offline-first GTD to-do app for desktop and mobile with no account required.",
    "OpenTodoApp/OpenTodo":
      "Self-hosted, local-first task manager without subscription or lock-in.",
    "yannicschuller/flowplan":
      "Open-source workspace for documents, databases, whiteboards, and daily journaling."
  },
  pt: {
    "elie222/rakazo": "Assistente de IA open-source com escolha livre de modelo e sandbox.",
    "vinzdg/codenotch":
      "Utilitário desktop que fixa limites de utilização de ferramentas de IA na margem do ecrã.",
    "dongdongbh/Mindwtr":
      "Aplicação GTD offline-first para desktop e mobile, sem necessidade de conta.",
    "OpenTodoApp/OpenTodo":
      "Gestor de tarefas local-first e auto-hospedável, sem subscrições nem dependência.",
    "yannicschuller/flowplan":
      "Espaço de trabalho open-source para documentos, bases de dados, quadros e diário."
  }
};

const baseList = ossContributionsRaw as OssContribution[];

function localize(locale: Locale): OssContribution[] {
  const overrides = SUMMARY_OVERRIDES[locale];
  return baseList.map((item) => ({
    ...item,
    summary: overrides[item.repo] ?? item.summary
  }));
}

export const contributionsByLocale: Record<Locale, OssContribution[]> = {
  en: localize("en"),
  pt: localize("pt")
};

export const contributions: OssContribution[] = contributionsByLocale.en;
