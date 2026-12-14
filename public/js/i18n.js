document.addEventListener('DOMContentLoaded', function () {
	const storageKey = 'siteLanguage';
	const translations = {
		ja: {
			aboutText: '日本、埼玉県出身の音楽プロジェクト。2024年活動開始。',
			contactForm: 'お問い合わせフォーム',
			contactText: 'お問い合わせはこちらからお願いします。（Google フォームへ遷移します。）',
			search_label: '楽曲を検索',
			search_placeholder: '曲名を入力してください。',
			search_no_results: '該当する曲がありません。',
			lyrics_link: '歌詞を表示',
			lyrics_close: '閉じる',
			not_found_message: 'お探しのページは見つかりませんでした。',
			back_to_top: 'トップページに戻る',
			roadmapItem1: '新しいデジタルシングル"After the Romance"リリース。 (2026)',
			roadmapItem2: '複数の新規楽曲の制作。 (進行中)',
			roadmapItem3: '1stアルバム制作。 (予定)',
			roadmapItem5: 'HPに楽曲のセルフライナーノーツを掲載。 (予定)'
		},
		en: {
			aboutText: 'A music project from Saitama Prefecture, Japan. Active since 2024.',
			contactForm: 'Contact form',
			contactText: 'Please contact us here. (You will be redirected to a Google Form.)',
			search_label: 'Search for songs',
			search_placeholder: 'Enter a song title.',
			search_no_results: 'No matching songs found.',
			lyrics_link: 'Show lyrics',
			lyrics_close: 'Close',
			not_found_message: 'The page you are looking for could not be found.',
			back_to_top: 'Back to top',
			roadmapItem1: 'New digital single "After the Romance" released. (2026)',
			roadmapItem2: 'Production of several new songs. (In progress)',
			roadmapItem3: 'Production of 1st album. (Planned)',
			roadmapItem5: 'Self-written liner notes for the songs will be posted on the website. (Planned)',
		}
	};
	const selectorContainer = document.getElementById('language_selector');
	const languageSelector = document.createElement('select');
	const languageIcon = document.createElement('img');

	languageSelector.id = 'language_select';
	languageSelector.setAttribute('aria-label', 'Language');

	[
		{ value: 'ja', text: 'Japanese' },
		{ value: 'en', text: 'English' }
	].forEach(function (language) {
		const option = document.createElement('option');
		option.value = language.value;
		option.textContent = language.text;
		languageSelector.appendChild(option);
	});

	languageIcon.src = './img/svg/language.svg';
	languageIcon.alt = '';
	languageIcon.setAttribute('aria-hidden', 'true');
	selectorContainer.append(languageIcon, languageSelector);

	function applyLanguage(language) {
		document.documentElement.lang = language;

		document.querySelectorAll('[data-i18n]').forEach(function (element) {
			const key = element.dataset.i18n;
			element.textContent = translations[language][key];
		});

		document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
			const key = element.dataset.i18nPlaceholder;
			element.setAttribute('placeholder', translations[language][key]);
		});

		languageSelector.value = language;
	}

	let savedLanguage = null;
	try {
		savedLanguage = localStorage.getItem(storageKey);
	} catch (error) {
		console.warn('言語設定を読み込めませんでした。', error);
	}

	const initialLanguage = Object.prototype.hasOwnProperty.call(translations, savedLanguage)
		? savedLanguage
		: (document.documentElement.lang === 'en' ? 'en' : 'ja');

	applyLanguage(initialLanguage);

	languageSelector.addEventListener('change', function () {
		const language = languageSelector.value;
		applyLanguage(language);

		try {
			localStorage.setItem(storageKey, language);
		} catch (error) {
			console.warn('言語設定を保存できませんでした。', error);
		}
	});
});
