# Дизайн skill-үүд

Claude Code энэ repo-д ажиллахад эдгээрийг автоматаар олж хэрэглэнэ.
Эх repo-оос өөрчлөлтгүй хуулсан (2026-12-17). Шинэчлэхдээ доорх commit-оос
diff-ийг уншиж шалгаад хуулна.

| Skill | Эх сурвалж (commit) | Лиценз | Юунд |
|---|---|---|---|
| `frontend-design` | anthropics/skills `skills/frontend-design` (c82f95b) | LICENSE.txt | Харааны чиглэл, токен төлөвлөгөө, AI загварын түгээмэл шинжээс зайлсхийх |
| `web-design-guidelines` | vercel-labs/agent-skills `skills/web-design-guidelines` (18e8440) | MIT (repo README) | UI кодыг 100+ дүрмээр шалгаж `file:line` гаргах |
| `ui-ux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill `.claude/skills/ui-ux-pro-max` (a998fdd) | MIT | Палитр, фонт, UX дүрмийн орон нутгийн сан + `scripts/search.py` (зөвхөн stdlib, сүлжээгүй). `scripts/tests` хасав |
| `no-ai-design-slop` | MengTo/Skills `agent-skills/ui/no-ai-design-slop` (3025278) | MIT | Рефлексээр сонгосон загварын шийдлийг хасах шалгуур |

Үндсэн дүрэм хэвээр: dr-dev-workflow-ийн `design-system` (нэг фонт, нэг accent,
контраст шалгагч) болон repo-ийн `CLAUDE.md`. Зөрвөл repo-ийн дүрэм давамгайлна.
