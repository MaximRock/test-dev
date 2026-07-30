import type { APIRoute } from 'astro';
import { execSync } from 'child_process';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
	try {
		const { message } = await request.json();
		if (!message || typeof message !== 'string' || message.trim().length === 0) {
			return new Response(JSON.stringify({ error: 'Сообщение коммита не может быть пустым' }), { status: 400 });
		}
		if (message.length > 200) {
			return new Response(JSON.stringify({ error: 'Сообщение слишком длинное (макс. 200 символов)' }), { status: 400 });
		}

		const sanitized = message.replace(/"/g, '\'').replace(/[<>|]/g, '');
		const output = execSync(`git add -A && git commit -m "${sanitized}"`, {
			cwd: process.cwd(),
			encoding: 'utf-8',
		});

		return new Response(JSON.stringify({ success: true, output: output.trim() }));
	} catch (e: any) {
		const msg = e.stderr?.trim() || e.stdout?.trim() || e.message || 'Неизвестная ошибка';
		return new Response(JSON.stringify({ error: msg }), { status: 500 });
	}
};
