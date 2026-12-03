const LANG = process.env.LANG || 'vi';

const TRANSLATIONS: Record<string, { vi: string; en: string }> = {
	'fatal.no_token': {
		vi: 'Thieu TOKEN. Hay nhap token trong GUI.',
		en: 'Missing TOKEN. Please enter token in GUI.',
	},
	'login.console': {
		vi: 'Đã đăng nhập: @${username}',
		en: 'Logged in: @${username}',
	},
	'fetching.quests': {
		vi: 'Đang quét danh sách nhiệm vụ trên Discord...',
		en: 'Scanning quest list on Discord...',
	},
	'redeeming.found': {
		vi: 'Tìm thấy ${count} nhiệm vụ đã hoàn thành nhưng chưa nhận thưởng. Đang nhận thưởng...',
		en: 'Found ${count} completed quests not yet claimed. Claiming rewards...',
	},
	'valid.found': {
		vi: 'Tìm thấy ${count} nhiệm vụ hợp lệ có thể thực hiện.',
		en: 'Found ${count} valid quests to perform.',
	},
	'valid.none': {
		vi: 'Không có nhiệm vụ nào cần làm.',
		en: 'No quests need to be done.',
	},
	'stage1.header': {
		vi: '--- [Giai đoạn 1] Kiểm tra & Đăng ký nhiệm vụ ---',
		en: '--- [Stage 1] Check & Enroll Quests ---',
	},
	'enrolling': {
		vi: 'Đang đăng ký nhiệm vụ "${name}" (bản ${platform})...',
		en: 'Enrolling quest "${name}" (${platform} version)...',
	},
	'enrolled.success': {
		vi: 'Đã đăng ký thành công nhiệm vụ "${name}".',
		en: 'Successfully enrolled quest "${name}".',
	},
	'ratelimit.discord': {
		vi: '[Giới hạn Discord] Tài khoản đang bị Discord giới hạn nhận nhiệm vụ mới qua API (còn ~45 phút).',
		en: '[Discord RateLimit] Account is being limited by Discord from receiving new quests via API (~45 minutes remaining).',
	},
	'ratelimit.hint': {
		vi: '💡 Gợi ý: Hãy mở Discord lên bấm "Nhận nhiệm vụ" ("Accept Quest") cho "${name}", bot sẽ tự động làm nhiệm vụ này ngay!',
		en: '💡 Hint: Open Discord and click "Accept Quest" for "${name}", the bot will automatically do this quest right away!',
	},
	'enroll.error': {
		vi: 'Không thể đăng ký nhiệm vụ "${name}": ${message}',
		en: 'Cannot enroll quest "${name}": ${message}',
	},
	'already.enrolled': {
		vi: 'Nhiệm vụ "${name}" đã được nhận trước đó.',
		en: 'Quest "${name}" has already been received previously.',
	},
	'stage2.header': {
		vi: '--- [Giai đoạn 2] Bắt đầu thực hiện ${count} nhiệm vụ ---',
		en: '--- [Stage 2] Starting to perform ${count} quests ---',
	},
	'all.done': {
		vi: 'Đã xử lý xong tất cả nhiệm vụ. Đang đóng kết nối...',
		en: 'All quests processed. Closing connection...',
	},
	'error.processing': {
		vi: 'Lỗi khi xử lý nhiệm vụ: ${message}',
		en: 'Error processing quests: ${message}',
	},
	'error.connection': {
		vi: 'Lỗi kết nối: ${message}',
		en: 'Connection error: ${message}',
	},
	'session.start': {
		vi: '=== Bắt đầu phiên làm nhiệm vụ mới ===',
		en: '=== Starting a new quest session ===',
	},
	'rateLimit.warning': {
		vi: '[RateLimit] Discord giới hạn tần suất yêu cầu: ${method} ${route}. Chờ ${sec}s.',
		en: '[RateLimit] Discord rate limit: ${method} ${route}. Wait ${sec}s.',
	},
	// questManager.ts messages
	'excluded.found': {
		vi: 'Tìm thấy ${count} nhiệm vụ phụ/bổ sung. Đang nạp chi tiết...',
		en: 'Found ${count} additional/sub quests. Loading details...',
	},
	'excluded.loaded': {
		vi: 'Đã nạp nhiệm vụ bổ sung: "${name}".',
		en: 'Loaded additional quest: "${name}".',
	},
	'excluded.load.error': {
		vi: 'Không thể lấy chi tiết nhiệm vụ bổ sung "${id}": ${message}',
		en: 'Cannot get details of additional quest "${id}": ${message}',
	},
	'enroll.timeout': {
		vi: 'Hết thời gian chờ phản hồi đăng ký từ Discord (quá 15 giây).',
		en: 'Timeout waiting for enrollment response from Discord (over 15 seconds).',
	},
	'reward.claimed': {
		vi: 'Đã nhận thưởng cho nhiệm vụ "${name}"!',
		en: 'Reward claimed for quest "${name}"!',
	},
	'reward.captcha': {
		vi: 'Nhiệm vụ "${name}" đã hoàn thành! Discord yêu cầu xác thực captcha để nhận thưởng. Bạn hãy vào app Discord bấm "Nhận phần thưởng" nhé.',
		en: 'Quest "${name}" completed! Discord requires captcha verification to claim reward. Please open Discord app and click "Claim Reward".',
	},
	'reward.claim.error': {
		vi: 'Không thể nhận thưởng cho nhiệm vụ "${name}":',
		en: 'Cannot claim reward for quest "${name}":',
	},
	'enrolling.quest': {
		vi: 'Đang đăng ký nhiệm vụ "${name}" (bản ${platform})...',
		en: 'Enrolling quest "${name}" (${platform} version)...',
	},
	'enrolled.ok': {
		vi: 'Đã đăng ký thành công nhiệm vụ "${name}".',
		en: 'Successfully enrolled quest "${name}".',
	},
	'enrolled.already': {
		vi: 'Nhiệm vụ "${name}" đã được đăng ký từ trước. Tiếp tục thực hiện...',
		en: 'Quest "${name}" has already been enrolled previously. Continuing...',
	},
	'enroll.fail': {
		vi: 'Không thể đăng ký nhiệm vụ "${name}": ${message}',
		en: 'Cannot enroll quest "${name}": ${message}',
	},
	'enrolled.before': {
		vi: 'Đã đăng ký nhiệm vụ "${name}" trước đó.',
		en: 'Quest "${name}" already enrolled previously.',
	},
	'config.unsupported': {
		vi: 'Nhiệm vụ "${name}" không có dạng cấu hình nhiệm vụ được hỗ trợ.',
		en: 'Quest "${name}" has no supported quest configuration type.',
	},
	'stream.unsupported': {
		vi: 'Loại nhiệm vụ này không còn hỗ trợ. Hãy mở app Discord trên máy để hoàn thành: ${name}',
		en: 'This quest type is no longer supported. Please open Discord app on your machine to complete: ${name}',
	},
	'type.unknown': {
		vi: 'Loại nhiệm vụ không xác định. Hãy mở app Discord trên máy để hoàn thành: ${name}',
		en: 'Unknown quest type. Please open Discord app on your machine to complete: ${name}',
	},
	'video.done': {
		vi: 'Đã hoàn thành nhiệm vụ "${name}"!',
		en: 'Completed quest "${name}"!',
	},
	'video.simulating': {
		vi: 'Đang giả lập xem video cho: ${name}.',
		en: 'Simulating video watching for: ${name}.',
	},
	'play.start': {
		vi: 'Bắt đầu giả lập chơi "${app}" cho "${name}" (thời gian: ${minutes} phút)...',
		en: 'Starting to simulate playing "${app}" for "${name}" (duration: ${minutes} minutes)...',
	},
	'play.progress': {
		vi: 'Đã giả lập game "${app}". Tiến độ: ${done}/${needed} phút.',
		en: 'Simulated game "${app}". Progress: ${done}/${needed} minutes.',
	},
	'play.warn': {
		vi: '[Cảnh báo] Lỗi gửi tín hiệu game "${app}" (${count}/5): ${msg}',
		en: '[Warning] Error sending game signal "${app}" (${count}/5): ${msg}',
	},
	'play.stop': {
		vi: 'Dừng nhiệm vụ "${name}" do lỗi gửi tín hiệu quá 5 lần liên tiếp.',
		en: 'Stopping quest "${name}" due to signal error more than 5 consecutive times.',
	},
	'activity.start': {
		vi: 'Bắt đầu giả lập hoạt động "${app}" cho "${name}" (thời gian: ${minutes} phút)...',
		en: 'Starting to simulate activity "${app}" for "${name}" (duration: ${minutes} minutes)...',
	},
	'activity.progress': {
		vi: 'Đã giả lập hoạt động "${app}". Tiến độ: ${done}/${needed} phút.',
		en: 'Simulated activity "${app}". Progress: ${done}/${needed} minutes.',
	},
	'activity.warn': {
		vi: '[Cảnh báo] Lỗi gửi tín hiệu hoạt động "${app}" (${count}/5): ${msg}',
		en: '[Warning] Error sending activity signal "${app}" (${count}/5): ${msg}',
	},
	'activity.stop': {
		vi: 'Dừng hoạt động "${name}" do lỗi tín hiệu quá 5 lần liên tiếp.',
		en: 'Stopping activity "${name}" due to signal error more than 5 consecutive times.',
	},
	'achievement.authorized': {
		vi: 'Đã cấp quyền cho ứng dụng ${name}',
		en: 'Authorized application ${name}',
	},
	'achievement.no_code': {
		vi: 'Không nhận được mã xác thực cho ứng dụng ${name}. Không thể hoàn thành nhiệm vụ.',
		en: 'No authorization code received for application ${name}. Cannot complete quest.',
	},
	'achievement.no_token': {
		vi: 'Không cấp được token từ Discord Says cho ứng dụng ${name}. Không thể hoàn thành nhiệm vụ.',
		en: 'Cannot get token from Discord Says for application ${name}. Cannot complete quest.',
	},
	'achievement.progress.error': {
		vi: 'Không gửi được tiến độ tới Discord Says cho ứng dụng ${name}. Không thể hoàn thành nhiệm vụ.',
		en: 'Cannot send progress to Discord Says for application ${name}. Cannot complete quest.',
	},
	'achievement.deauthorized': {
		vi: 'Đã thu hồi quyền của ứng dụng ${name}',
		en: 'Revoked permissions for application ${name}',
	},
	'achievement.revoke.error': {
		vi: 'Không thể thu hồi quyền của ứng dụng ${name}.',
		en: 'Cannot revoke permissions for application ${name}.',
	},
};

export function t(key: string, params: Record<string, string | number> = {}): string {
	const entry = TRANSLATIONS[key];
	if (!entry) return key;
	let text = LANG === 'en' ? entry.en : entry.vi;
	Object.keys(params).forEach((p) => {
		text = text.replace(new RegExp(`\\$\\{${p}\\}`, 'g'), String(params[p]));
	});
	return text;
}

export function isEn(): boolean {
	return LANG === 'en';
}
