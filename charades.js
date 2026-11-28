import { vocabulary } from './vocabulary.js';

// A curated deck of things and actions that friends can mime.
const rows = [
 'cat|猫|māo','dog|狗|gǒu','elephant|大象|dà xiàng','monkey|猴子|hóu zi','rabbit|兔子|tù zi','penguin|企鹅|qǐ é','snake|蛇|shé','frog|青蛙|qīng wā','bird|鸟|niǎo','fish|鱼|yú',
 'brushing teeth|刷牙|shuā yá','washing your face|洗脸|xǐ liǎn','combing your hair|梳头|shū tóu','sleeping|睡觉|shuì jiào','waking up|起床|qǐ chuáng','eating noodles|吃面条|chī miàn tiáo','drinking water|喝水|hē shuǐ','cooking|做饭|zuò fàn','washing dishes|洗碗|xǐ wǎn','sweeping|扫地|sǎo dì',
 'swimming|游泳|yóu yǒng','running|跑步|pǎo bù','dancing|跳舞|tiào wǔ','singing|唱歌|chàng gē','playing basketball|打篮球|dǎ lán qiú','playing football|踢足球|tī zú qiú','playing tennis|打网球|dǎ wǎng qiú','riding a bicycle|骑自行车|qí zì xíng chē','skiing|滑雪|huá xuě','boxing|拳击|quán jī',
 'playing guitar|弹吉他|tán jí tā','playing piano|弹钢琴|tán gāng qín','playing drums|打鼓|dǎ gǔ','taking a photo|拍照|pāi zhào','reading a book|看书|kàn shū','writing|写字|xiě zì','painting|画画|huà huà','fishing|钓鱼|diào yú','driving|开车|kāi chē','flying a kite|放风筝|fàng fēng zheng',
 'opening an umbrella|撑伞|chēng sǎn','climbing a mountain|爬山|pá shān','walking a dog|遛狗|liù gǒu','sneezing|打喷嚏|dǎ pēn tì','crying|哭|kū','laughing|笑|xiào','robot|机器人|jī qì rén','doctor|医生|yī shēng','hairdresser|理发师|lǐ fà shī','waiter|服务员|fú wù yuán',
 'putting on shoes|穿鞋|chuān xié','tying shoelaces|系鞋带|jì xié dài','lifting weights|举重|jǔ zhòng','jumping rope|跳绳|tiào shéng','rowing a boat|划船|huá chuán','ice skating|滑冰|huá bīng','carrying a baby|抱婴儿|bào yīng ér','watering flowers|浇花|jiāo huā','opening a present|拆礼物|chāi lǐ wù','blowing out candles|吹蜡烛|chuī là zhú'
];
const originalWords = rows.map(row => { const [en, zh, pinyin] = row.split('|'); return {en, zh, pinyin}; });
// Spy pairs reuse words. Keep each bilingual prompt once, including all levels.
const promptKey = word => `${word.en.trim().toLowerCase()}|${word.zh.trim()}`;
export const charadesWords = [...new Map([
 ...originalWords,
 ...Object.values(vocabulary).flatMap(pairs => pairs.flatMap(pair => pair.words))
].map(word => [promptKey(word), word])).values()];
export function createCharades(language = 'both', random = Math.random) {
 const deck = [...charadesWords];
 for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
 return {settings: {language}, deck, index: 0, correct: 0, passed: 0, answers: [], deadline: null};
}
export function markCharades(round, correct, now = Date.now()) {
 if (round.deadline === null || now >= round.deadline || round.index >= round.deck.length) return false;
 round.answers.push({word: round.deck[round.index++], correct});
 round[correct ? 'correct' : 'passed']++;
 return true;
}
