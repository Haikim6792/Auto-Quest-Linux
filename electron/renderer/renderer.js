'use strict';

const api = window.autoquest;

const el = (id) => document.getElementById(id);

const ui = {
	token: el('token'),
	webhook: el('webhook'),
	remember: el('remember'),
	autoScroll: el('autoScroll'),
	btnStart: el('btnStart'),
	btnStop: el('btnStop'),
	btnSave: el('btnSave'),
	btnPaste: el('btnPaste'),
	btnToggleToken: el('btnToggleToken'),
	btnClearLog: el('btnClearLog'),
	btnSaveLog: el('btnSaveLog'),
	btnOpenFolder: el('btnOpenFolder'),
	btnLang: el('btnLang'),
	status: el('status'),
	statusText: el('statusText'),
	console: el('console'),
	questList: el('questList'),
	emptyState: el('emptyState'),
	questCounter: el('questCounter'),
	toast: el('toast'),
};

const STATE_TEXT = {
	idle: { vi: 'Sẵn sàng', en: 'Ready' },
	starting: { vi: 'Đang kết nối…', en: 'Connecting…' },
	running: { vi: 'Đang chạy', en: 'Running' },
	stopping: { vi: 'Đang dừng…', en: 'Stopping…' },
	error: { vi: 'Có lỗi', en: 'Error' },
};

const TASK_LABEL = {
	vi: {
		WATCH_VIDEO: 'Xem video',
		WATCH_VIDEO_ON_MOBILE: 'Xem video (mobile)',
		PLAY_ON_DESKTOP: 'Chơi trên PC',
		PLAY_ON_XBOX: 'Chơi trên Xbox',
		PLAY_ON_PLAYSTATION: 'Chơi trên PlayStation',
		PLAY_ACTIVITY: 'Hoạt động trong game',
		ACHIEVEMENT_IN_ACTIVITY: 'Thành tựu trong game',
	},
	en: {
		WATCH_VIDEO: 'Watch video',
		WATCH_VIDEO_ON_MOBILE: 'Watch video (mobile)',
		PLAY_ON_DESKTOP: 'Play on PC',
		PLAY_ON_XBOX: 'Play on Xbox',
		PLAY_ON_PLAYSTATION: 'Play on PlayStation',
		PLAY_ACTIVITY: 'Activity in game',
		ACHIEVEMENT_IN_ACTIVITY: 'Achievement in game',
	},
};

const STATUS_LABEL = {
	vi: { running: 'Đang chạy', done: 'Xong', error: 'Lỗi', skip: 'Bỏ qua' },
	en: { running: 'Running', done: 'Done', error: 'Error', skip: 'Skipped' },
};

const TRANSLATIONS = {
	vi: {
		appTitle: 'AutoQuest',
		appSubtitle: 'Tự động hoàn thành nhiệm vụ Discord trên máy của bạn',
		langEnglish: 'English',
		langToggleTitle: 'Chuyển sang tiếng Anh',
		statusReady: 'Sẵn sàng',
		configTitle: 'Cấu hình',
		labelToken: 'Token Discord',
		required: 'bắt buộc',
		tokenPlaceholder: 'MTk...xxxx.yyyy.zzzz',
		pasteTitle: 'Dán từ clipboard',
		toggleTokenTitle: 'Hiện / ẩn token',
		btnShow: 'Hiện',
		btnHide: 'Ẩn',
		btnPaste: 'Dán',
		tokenHint: 'Mở Discord trên trình duyệt với DevTools → Network → chọn request /api/v9/users/@me → lấy giá trị Authorization (bỏ chữ Bot).',
		labelWebhook: 'Webhook URL',
		optional: 'tuỳ chọn',
		webhookPlaceholder: 'https://discord.com/api/webhooks/...',
		webhookHint: 'Nếu điền, ứng dụng sẽ gửi thông báo qua Discord mỗi khi hoàn thành một nhiệm vụ.',
		labelRemember: 'Ghi nhớ cấu hình (mã hoá bằng khoá hệ thống)',
		btnStart: 'Bắt đầu',
		btnStop: 'Dừng',
		btnSave: 'Lưu cấu hình',
		noticeTitle: 'Cảnh báo:',
		noticeBody: 'tự động hoá vi phạm <a href="https://discord.com/terms" id="linkTerms">Điều khoản dịch vụ</a> của Discord và có thể khiến tài khoản bị khoá. Chỉ dùng trên tài khoản phụ, tự chịu trách nhiệm.',
		questsTitle: 'Nhiệm vụ',
		questCounter: '0 / 0',
		logTitle: 'Nhật ký',
		labelAutoScroll: 'Tự cuộn',
		btnClear: 'Xóa',
		btnSaveLog: 'Tải log',
		btnOpenFolder: 'Thư mục dữ liệu',
		emptyQuest1: 'Chưa có nhiệm vụ nào.',
		emptyQuest2: 'Nhập token rồi bấm “Bắt đầu”.',
		toastTokenMissing: 'Bạn chưa nhập token Discord.',
		toastTokenInvalid: 'Token không hợp lệ (cần dạng xxx.yyy.zzz).',
		toastSaved: 'Đã lưu cấu hình.',
		toastSaveFailed: 'Không lưu được: {{message}}',
		toastStarted: 'Đã bắt đầu…',
		toastStopping: 'Đang dừng…',
		toastPasted: 'Đã dán token.',
		logSystemReady: 'Sẵn sàng. Nhập token rồi bấm "Bắt đầu".',
		logSystemLogin: 'Đã đăng nhập thành công: @{{username}}',
		logSystemNoQuests: 'Không có nhiệm vụ nào đang mở.',
		logSystemFinished: 'Hoàn tất toàn bộ nhiệm vụ.',
		logFatal: 'Lỗi: {{message}}',
		logProcessError: 'Lỗi tiến trình: {{message}}',
		logSystemExit: 'Tiến trình kết thúc (mã {{code}}{{signal}}).',
		logSystemManualStop: 'Đã dừng thủ công.',
		questStart: 'Đang bắt đầu nhiệm vụ "{{name}}"',
		questProgress: 'Tiến độ: {{done}} / {{needed}}',
		questDone: 'Hoàn thành: {{name}}',
		questSkip: 'Bỏ qua: {{name}}',
		questError: 'Lỗi: {{name}}',
	},
	en: {
		appTitle: 'AutoQuest',
		appSubtitle: 'Automatically complete Discord quests on your machine',
		langEnglish: 'Tiếng Việt',
		langToggleTitle: 'Switch to Vietnamese',
		statusReady: 'Ready',
		configTitle: 'Configuration',
		labelToken: 'Discord Token',
		required: 'required',
		tokenPlaceholder: 'MTk...xxxx.yyyy.zzzz',
		pasteTitle: 'Paste from clipboard',
		toggleTokenTitle: 'Show / hide token',
		btnShow: 'Show',
		btnHide: 'Hide',
		btnPaste: 'Paste',
		tokenHint: 'Open Discord in browser with DevTools → Network → select request /api/v9/users/@me → get the Authorization value (remove the word Bot).',
		labelWebhook: 'Webhook URL',
		optional: 'optional',
		webhookPlaceholder: 'https://discord.com/api/webhooks/...',
		webhookHint: 'If filled, the app will send a Discord notification each time a quest is completed.',
		labelRemember: 'Remember configuration (encrypted with system key)',
		btnStart: 'Start',
		btnStop: 'Stop',
		btnSave: 'Save config',
		noticeTitle: 'Warning:',
		noticeBody: 'automation may violate <a href="https://discord.com/terms" id="linkTerms">Discord Terms of Service</a> and may result in account suspension. Use only on alt accounts, at your own risk.',
		questsTitle: 'Quests',
		questCounter: '0 / 0',
		logTitle: 'Log',
		labelAutoScroll: 'Auto-scroll',
		btnClear: 'Clear',
		btnSaveLog: 'Save log',
		btnOpenFolder: 'Open data folder',
		emptyQuest1: 'No quests yet.',
		emptyQuest2: 'Enter token then click “Start”.',
		toastTokenMissing: 'You have not entered a Discord token.',
		toastTokenInvalid: 'Invalid token (format must be xxx.yyy.zzz).',
		toastSaved: 'Configuration saved.',
		toastSaveFailed: 'Failed to save: {{message}}',
		toastStarted: 'Started…',
		toastStopping: 'Stopping…',
		toastPasted: 'Token pasted.',
		logSystemReady: 'Ready. Enter token then click "Start".',
		logSystemLogin: 'Logged in successfully: @{{username}}',
		logSystemNoQuests: 'No quests currently open.',
		logSystemFinished: 'All quests completed.',
		logFatal: 'Error: {{message}}',
		logProcessError: 'Process error: {{message}}',
		logSystemExit: 'Process exited (code {{code}}{{signal}}).',
		logSystemManualStop: 'Stopped manually.',
		questStart: 'Starting quest "{{name}}"',
		questProgress: 'Progress: {{done}} / {{needed}}',
		questDone: 'Completed: {{name}}',
		questSkip: 'Skipped: {{name}}',
		questError: 'Error: {{name}}',
	},
};

let currentLang = 'vi';
let state = 'idle';
let logText = '';
const quests = new Map();
const questOrder = [];
let toastTimer = null;

function t(key, params = {}) {
	const dict = TRANSLATIONS[currentLang];
	let text = dict && dict[key] ? dict[key] : key;
	if (params) {
		Object.keys(params).forEach((p) => {
			text = text.replace(new RegExp(`{{${p}}}`, 'g'), params[p]);
		});
	}
	return text;
}

function setLang(lang) {
	currentLang = lang;
	document.documentElement.lang = lang === 'vi' ? 'vi' : 'en';
	document.title = t('appTitle');

	ui.btnLang.textContent = lang === 'vi' ? 'English' : 'Tiếng Việt';
	ui.btnLang.title = lang === 'vi' ? t('langToggleTitle') : t('langToggleTitle');

	document.querySelectorAll('[data-i18n]').forEach((node) => {
		const key = node.getAttribute('data-i18n');
		node.textContent = t(key);
	});
	document.querySelectorAll('[data-i18n-html]').forEach((node) => {
		const key = node.getAttribute('data-i18n-html');
		node.innerHTML = t(key);
	});
	document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
		const key = node.getAttribute('data-i18n-placeholder');
		node.placeholder = t(key);
	});
	document.querySelectorAll('[data-i18n-title]').forEach((node) => {
		const key = node.getAttribute('data-i18n-title');
		node.title = t(key);
	});

	setState(state);

	api.saveConfig({ token: ui.token.value.trim(), webhook: ui.webhook.value.trim(), remember: ui.remember.checked, lang: currentLang }).catch(() => {});
}

let stateBusy = false;
function setState(next, extra = {}) {
	state = next;
	ui.status.dataset.state = next;
		ui.statusText.textContent = extra.username
		? (currentLang === 'vi' ? `Đang chạy · @${extra.username}` : `Running · @${extra.username}`)
		: STATE_TEXT[next][currentLang] || next;
	const busy = next === 'starting' || next === 'running' || next === 'stopping';
	stateBusy = busy;
	ui.btnStart.disabled = busy;
	ui.btnStop.disabled = !busy;
	ui.token.disabled = busy;
	ui.webhook.disabled = busy;
	if (next === 'idle') {
		ui.statusText.textContent = t('statusReady');
	}
}

function appendLog(line, stream) {
	logText += `${line}\n`;
	if (logText.length > 2 * 1024 * 1024) logText = logText.slice(-1024 * 1024);
	const div = document.createElement('div');
	div.className = 'log-line';
	const body = line.slice(line.indexOf(']') + 1).trimStart();
	if (stream === 'stderr') {
		div.classList.add('stderr');
	} else if (stream === 'system') {
		div.classList.add('system');
	} else if (/hoàn thành nhiệm vụ|Đã đăng nhập|Completed|Logged in/i.test(body)) {
		div.classList.add('ok');
	} else if (/lỗi|không thể|failed|error/i.test(body)) {
		div.classList.add('warn');
	}
	div.textContent = line;
	ui.console.appendChild(div);
	while (ui.console.childElementCount > 1200) {
		ui.console.removeChild(ui.console.firstChild);
	}
	if (ui.autoScroll.checked) ui.console.scrollTop = ui.console.scrollHeight;
}

function updateCounter() {
	const done = questOrder.filter((name) => quests.get(name)?.status === 'done').length;
	ui.questCounter.textContent = `${done} / ${questOrder.length}`;
}

function renderQuests() {
	ui.questList.querySelectorAll('.quest').forEach((n) => n.remove());
	if (questOrder.length === 0) {
		ui.questList.appendChild(ui.emptyState);
		ui.emptyState.style.display = '';
		updateCounter();
		return;
	}
	ui.emptyState.style.display = 'none';
	for (const name of questOrder) {
		const q = quests.get(name);
		const need = q.secondsNeeded || 0;
		const done = q.secondsDone || 0;
		const pct = q.secondsNeeded
			? Math.min(100, Math.round((done / need) * 100))
			: q.status === 'done'
				? 100
				: 0;
		const node = document.createElement('div');
		node.className = 'quest';
		node.dataset.status = q.status;
		const taskLabel = TASK_LABEL[currentLang][q.task] || q.task || 'Nhiệm vụ';
		const badge = q.status === 'running' ? STATUS_LABEL[currentLang].running : STATUS_LABEL[currentLang][q.status] || '';
		node.innerHTML = `
			<div class="quest-top">
				<span class="quest-name"></span>
				<span class="quest-badge">${badge}</span>
			</div>
			<div class="bar"><i style="width:${pct}%"></i></div>
			<div class="quest-meta">
				<span class="q-task">${taskLabel}${q.application ? ` · ${q.application}` : ''}</span>
				<span class="q-pct">${need ? `${Math.floor(done / 60)}/${Math.ceil(need / 60)} phút` : `${pct}%`}</span>
			</div>
		`;
		node.querySelector('.quest-name').textContent = name;
		ui.questList.appendChild(node);
	}
	updateCounter();
}

function upsertQuest(name, patch) {
	if (!name) return;
	if (!quests.has(name)) {
		questOrder.push(name);
		quests.set(name, { status: 'running', secondsDone: 0, secondsNeeded: 0 });
	}
	Object.assign(quests.get(name), patch);
	renderQuests();
}

function handleEvent(evt) {
	const d = evt.data || {};
	switch (evt.type) {
		case 'login':
			setState('running', { username: d.username });
			appendLog(t('logSystemLogin', { username: d.username }), 'system');
			break;
		case 'quests':
			if (!d.total) appendLog(t('logSystemNoQuests'), 'system');
			break;
		case 'quest:start':
			upsertQuest(d.name, {
				status: 'running',
				task: d.task,
				application: d.application,
				secondsNeeded: d.secondsNeeded,
				secondsDone: d.secondsDone,
			});
			break;
		case 'quest:progress':
			upsertQuest(d.name, {
				secondsDone: d.secondsDone,
				secondsNeeded: d.secondsNeeded,
			});
			break;
		case 'quest:done': {
			const q = quests.get(d.name) || { secondsNeeded: 0 };
			upsertQuest(d.name, {
				status: 'done',
				secondsDone: q.secondsNeeded || q.secondsDone,
			});
			appendLog(t('questDone', { name: d.name }), 'system');
			break;
		}
		case 'quest:skip':
			upsertQuest(d.name, { status: 'skip' });
			appendLog(t('questSkip', { name: d.name }), 'system');
			break;
		case 'quest:error':
			upsertQuest(d.name, { status: 'error' });
			appendLog(t('questError', { name: d.name }), 'system');
			break;
		case 'finish':
			appendLog(t('logSystemFinished'), 'system');
			break;
		case 'fatal':
			appendLog(t('logFatal', { message: d.message || 'không rõ' }), 'system');
			break;
		default:
			break;
	}
}

function validate() {
	const token = ui.token.value.trim();
	if (!token) {
		toast(t('toastTokenMissing'), true);
		ui.token.focus();
		return false;
	}
	if (token.split('.').length < 3) {
		ui.token.classList.add('invalid');
		toast(t('toastTokenInvalid'), true);
		return false;
	}
	ui.token.classList.remove('invalid');
	return true;
}

function collect() {
	return {
		token: ui.token.value.trim(),
		webhook: ui.webhook.value.trim(),
		remember: ui.remember.checked,
	};
}

async function saveConfig(quiet = false) {
	const result = await api.saveConfig(collect());
	if (result.ok) {
		if (!quiet) toast(t('toastSaved'));
	} else {
		toast(t('toastSaveFailed', { message: result.message }), true);
	}
}

ui.btnStart.addEventListener('click', async () => {
	if (!validate()) return;
	await saveConfig(true);
	questOrder.length = 0;
	quests.clear();
	ui.console.innerHTML = '';
	logText = '';
	renderQuests();
	const result = await api.start(collect());
	if (!result.ok) {
		toast(result.message, true);
		setState('idle');
	} else {
		toast(t('toastStarted'));
		setState('starting');
	}
});

ui.btnStop.addEventListener('click', async () => {
	await api.stop();
	toast(t('toastStopping'));
});

ui.btnSave.addEventListener('click', () => saveConfig(false));

ui.btnPaste.addEventListener('click', async () => {
	const text = (await api.readClipboard()) || '';
	const guess = text.match(/[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{20,}/);
	ui.token.value = guess ? guess[0] : text.trim();
	ui.token.classList.toggle(
		'invalid',
		ui.token.value.length > 0 && ui.token.value.split('.').length < 3,
	);
	if (ui.token.value) toast(t('toastPasted'));
});

ui.btnToggleToken.addEventListener('click', () => {
	const isHidden = ui.token.type === 'password';
	ui.token.type = isHidden ? 'text' : 'password';
	ui.btnToggleToken.querySelector('span').textContent = isHidden ? t('btnHide') : t('btnShow');
});

ui.btnClearLog.addEventListener('click', () => {
	ui.console.innerHTML = '';
	logText = '';
});

ui.btnSaveLog.addEventListener('click', async () => {
	const result = await api.saveLog(logText);
	if (result.ok) toast(t('toastSaved'));
});

ui.btnOpenFolder.addEventListener('click', () => api.openDataFolder());

ui.btnLang.addEventListener('click', () => {
	const nextLang = currentLang === 'vi' ? 'en' : 'vi';
	setLang(nextLang);
});

el('linkTerms').addEventListener('click', (e) => {
	e.preventDefault();
	api.openExternal('https://discord.com/terms');
});

api.onLog((payload) => appendLog(payload.line, payload.stream));
api.onEvent(handleEvent);
api.onState((payload) => setState(payload.state, payload));

(async function init() {
	const cfg = await api.getConfig();
	ui.token.value = cfg.token || '';
	ui.webhook.value = cfg.webhook || '';
	ui.remember.checked = cfg.remember !== false;
	currentLang = cfg.lang || 'vi';
	document.documentElement.lang = currentLang;
	setLang(currentLang);
	setState(cfg.state || 'idle');
	appendLog(t('logSystemReady'), 'system');
})();

function toast(message, isError = false) {
	ui.toast.textContent = message;
	ui.toast.classList.toggle('error', isError);
	ui.toast.classList.add('show');
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 2600);
}
