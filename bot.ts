import { GatewayDispatchEvents } from 'discord-api-types/v10';
import { ClientQuest } from './src/client';
import { report } from './src/events';
import { t } from './src/i18n';

const token = (process.env.TOKEN || '').trim();

if (!token) {
	report('fatal', { message: t('fatal.no_token') });
	process.exit(1);
}

let finished = false;

const client = new ClientQuest(token);

async function shutdown(code: number) {
	if (finished) return;
	finished = true;
	try {
		await client.destroy();
	} catch {
		/* ignore */
	}
	setTimeout(() => process.exit(code), 150);
}

client.once(GatewayDispatchEvents.Ready, async ({ data }) => {
	report('login', {
		id: data.user.id,
		username: data.user.username,
	});
	console.log(t('login.console', { username: data.user.username }));

	try {
		console.log(t('fetching.quests'));
		await client.fetchQuests(false);

		const questsToRedeem = client.questManager!.filterQuestsValidToRedeem();
		if (questsToRedeem.length > 0) {
			console.log(
				t('redeeming.found', { count: questsToRedeem.length }),
			);
			for (const quest of questsToRedeem) {
				await client.questManager!.redeemQuest(quest);
				await new Promise((resolve) => setTimeout(resolve, 1500));
			}
		}

		const questsValid = client.questManager!.filterQuestsValidToDo();
		report('quests', { total: questsValid.length });
		console.log(
			t('valid.found', { count: questsValid.length }),
		);

		if (questsValid.length === 0) {
			console.log(t('valid.none'));
			report('finish', {});
			await shutdown(0);
			return;
		}

		console.log(t('stage1.header'));
		for (const quest of questsValid) {
			const questName = quest.config.messages.quest_name;
			if (!quest.isEnrolledQuest()) {
				const isAndroid =
					Boolean(quest.config.task_config_v2.tasks.WATCH_VIDEO_ON_MOBILE) &&
					!Boolean(quest.config.task_config_v2.tasks.WATCH_VIDEO);
				console.log(
					t('enrolling', {
						name: questName,
						platform: isAndroid ? 'Android' : 'Desktop',
					}),
				);
				try {
					await client.questManager!.acceptQuest(quest, isAndroid);
					console.log(t('enrolled.success', { name: questName }));
					await new Promise((resolve) => setTimeout(resolve, 2500));
				} catch (err: any) {
					const message = err?.message || String(err);
					if (message.toLowerCase().includes('ratelimit') || err?.status === 429) {
						console.warn(t('ratelimit.discord'));
						console.log(
							t('ratelimit.hint', { name: questName }),
						);
						report('quest:skip', {
							name: questName,
							reason: 'Bị giới hạn API Discord (hãy bấm Nhận trên app Discord)',
						});
					} else {
						console.warn(
							t('enroll.error', { name: questName, message }),
						);
						report('quest:error', { name: questName, message });
					}
				}
			} else {
				console.log(t('already.enrolled', { name: questName }));
			}
		}

		const executableQuests = questsValid.filter((q) => q.isEnrolledQuest());
		if (executableQuests.length === 0) {
			console.log(
				'Không có nhiệm vụ nào sẵn sàng để thực hiện (các nhiệm vụ còn lại chưa được nhận do giới hạn tần suất API của Discord).',
			);
			console.log(
				'👉 Bạn chỉ cần vào Discord bấm "Nhận nhiệm vụ" ("Accept Quest") cho nhiệm vụ cần làm, sau đó bấm "Bắt đầu" lại trên AutoQuest là bot sẽ cày xong ngay!',
			);
			report('finish', {});
			await shutdown(0);
			return;
		}

		console.log(
			t('stage2.header', { count: executableQuests.length }),
		);
		const tasks = executableQuests.map(async (quest, index) => {
			if (index > 0) {
				await new Promise((resolve) => setTimeout(resolve, index * 1500));
			}
			return client.questManager!.doingQuest(quest);
		});

		await Promise.allSettled(tasks);
		report('finish', {});
		console.log(t('all.done'));
		await shutdown(0);

	} catch (err: any) {
		const message = err?.message || String(err);
		report('fatal', { message });
		console.error(t('error.processing', { message }));
		await shutdown(1);
	}
});

process.on('unhandledRejection', (reason) => {
	console.error('[Lỗi] Promise bị từ chối không xử lý:', reason);
});

process.on('uncaughtException', (error) => {
	console.error('Lỗi không mong đợi:', error.message);
});

process.on('SIGINT', () => void shutdown(0));
process.on('SIGTERM', () => void shutdown(0));

client.connect().catch((err: any) => {
	const message = err?.message || String(err);
	report('fatal', { message });
	console.error(t('error.connection', { message }));
	void shutdown(1);
});
