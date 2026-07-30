import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { execSync } from "child_process";
//#region src/pages/api/commit.ts
var commit_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request }) => {
	try {
		const { message } = await request.json();
		if (!message || typeof message !== "string" || message.trim().length === 0) return new Response(JSON.stringify({ error: "Сообщение коммита не может быть пустым" }), { status: 400 });
		if (message.length > 200) return new Response(JSON.stringify({ error: "Сообщение слишком длинное (макс. 200 символов)" }), { status: 400 });
		const output = execSync(`git add -A && git commit -m "${message.replace(/"/g, "'").replace(/[<>|]/g, "")}"`, {
			cwd: process.cwd(),
			encoding: "utf-8"
		});
		return new Response(JSON.stringify({
			success: true,
			output: output.trim()
		}));
	} catch (e) {
		const msg = e.stderr?.trim() || e.stdout?.trim() || e.message || "Неизвестная ошибка";
		return new Response(JSON.stringify({ error: msg }), { status: 500 });
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/commit@_@ts
var page = () => commit_exports;
//#endregion
export { page };
