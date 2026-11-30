// Original instructions for Blend In, written for this site. No props needed.
// All finger signals use 0–5; pointing may include yourself when specified.
const rows = {
 easy: {
  point: `
Point at Player 1.|指向1号玩家。|zhǐ xiàng yī hào wán jiā
Point at the player on your left.|指向你左边的玩家。|zhǐ xiàng nǐ zuǒ biān de wán jiā
Point at the player on your right.|指向你右边的玩家。|zhǐ xiàng nǐ yòu biān de wán jiā
Point at yourself.|指向你自己。|zhǐ xiàng nǐ zì jǐ
Point at the player with the highest player number.|指向号码最大的玩家。|zhǐ xiàng hào mǎ zuì dà de wán jiā
Point at Player 2.|指向2号玩家。|zhǐ xiàng èr hào wán jiā
`,
  fingers: `
Hold up three fingers.|举起三根手指。|jǔ qǐ sān gēn shǒu zhǐ
Hold up one finger.|举起一根手指。|jǔ qǐ yī gēn shǒu zhǐ
Hold up five fingers.|举起五根手指。|jǔ qǐ wǔ gēn shǒu zhǐ
Hold up two fingers.|举起两根手指。|jǔ qǐ liǎng gēn shǒu zhǐ
Hold up four fingers.|举起四根手指。|jǔ qǐ sì gēn shǒu zhǐ
Show a closed fist: zero fingers.|握拳，不伸出任何手指。|wò quán bù shēn chū rèn hé shǒu zhǐ
`,
  pose: `
Put one hand on top of your head.|把一只手放在头顶。|bǎ yī zhī shǒu fàng zài tóu dǐng
Fold your arms across your chest.|双臂交叉抱在胸前。|shuāng bì jiāo chā bào zài xiōng qián
Make a big smile.|露出大大的笑容。|lù chū dà dà de xiào róng
Rest your chin on one hand.|用一只手托住下巴。|yòng yī zhī shǒu tuō zhù xià ba
Shrug your shoulders and turn your palms upward.|耸肩，手心朝上。|sǒng jiān shǒu xīn cháo shàng
Put both hands on your cheeks.|把双手放在脸颊上。|bǎ shuāng shǒu fàng zài liǎn jiá shàng
`
 },
 medium: {
  point: `
Point at the person you would choose to plan a picnic. You may choose yourself.|指向你会选来策划野餐的人，可以选自己。|zhǐ xiàng nǐ huì xuǎn lái cè huà yě cān de rén kě yǐ xuǎn zì jǐ
Point at the person most likely to remember everyone's birthday. You may choose yourself.|指向最可能记住大家生日的人，可以选自己。|zhǐ xiàng zuì kě néng jì zhù dà jiā shēng rì de rén kě yǐ xuǎn zì jǐ
Point at the person you would ask to repair a bicycle. You may choose yourself.|指向你会请来修自行车的人，可以选自己。|zhǐ xiàng nǐ huì qǐng lái xiū zì xíng chē de rén kě yǐ xuǎn zì jǐ
Point at the person most likely to sing while cooking. You may choose yourself.|指向最可能边做饭边唱歌的人，可以选自己。|zhǐ xiàng zuì kě néng biān zuò fàn biān chàng gē de rén kě yǐ xuǎn zì jǐ
Point two seats to your left, skipping nobody.|指向你左边第二个座位的玩家，不跳过任何人。|zhǐ xiàng nǐ zuǒ biān dì èr gè zuò wèi de wán jiā bù tiào guò rèn hé rén
Point at the person you would choose to tell a bedtime story. You may choose yourself.|指向你会选来讲睡前故事的人，可以选自己。|zhǐ xiàng nǐ huì xuǎn lái jiǎng shuì qián gù shi de rén kě yǐ xuǎn zì jǐ
`,
  fingers: `
Show how many cups of water you have had today, from zero to five. Show five if you had more.|用零到五根手指表示今天喝了几杯水，超过五杯就举五根。|yòng líng dào wǔ gēn shǒu zhǐ biǎo shì jīn tiān hē le jǐ bēi shuǐ chāo guò wǔ bēi jiù jǔ wǔ gēn
Rate how much you like rainy days: zero means not at all, five means very much.|用零到五根手指表示你多喜欢雨天，零表示完全不喜欢，五表示非常喜欢。|yòng líng dào wǔ gēn shǒu zhǐ biǎo shì nǐ duō xǐ huan yǔ tiān líng biǎo shì wán quán bù xǐ huan wǔ biǎo shì fēi cháng xǐ huan
Show two fingers if you prefer mornings; show four if you prefer evenings. Choose one.|喜欢早晨就举两根手指，喜欢晚上就举四根，必须选一个。|xǐ huan zǎo chen jiù jǔ liǎng gēn shǒu zhǐ xǐ huan wǎn shang jiù jǔ sì gēn bì xū xuǎn yī gè
Show the number of letters in your usual name in English or pinyin, capped at five.|用手指表示你常用名字的英文或拼音字母数，最多举五根。|yòng shǒu zhǐ biǎo shì nǐ cháng yòng míng zi de yīng wén huò pīn yīn zì mǔ shù zuì duō jǔ wǔ gēn
Show one finger if you prefer the seaside; show three if you prefer mountains. Choose one.|喜欢海边就举一根手指，喜欢山里就举三根，必须选一个。|xǐ huan hǎi biān jiù jǔ yī gēn shǒu zhǐ xǐ huan shān lǐ jiù jǔ sān gēn bì xū xuǎn yī gè
Rate how much you enjoy puzzles: zero means not at all, five means very much.|用零到五根手指表示你多喜欢解谜，零表示完全不喜欢，五表示非常喜欢。|yòng líng dào wǔ gēn shǒu zhǐ biǎo shì nǐ duō xǐ huan jiě mí líng biǎo shì wán quán bù xǐ huan wǔ biǎo shì fēi cháng xǐ huan
`,
  pose: `
Freeze as if an invisible wind is blowing toward your face.|摆出迎面有风吹来的定格姿势。|bǎi chū yíng miàn yǒu fēng chuī lái de dìng gé zī shì
Pretend you are holding a tiny sleeping kitten.|假装抱着一只熟睡的小猫。|jiǎ zhuāng bào zhe yī zhī shú shuì de xiǎo māo
Make the face you would make after tasting a very sour lemon.|做出尝到特别酸的柠檬后的表情。|zuò chū cháng dào tè bié suān de níng méng hòu de biǎo qíng
Pretend you are looking through an imaginary pair of binoculars.|假装用一副望远镜观察。|jiǎ zhuāng yòng yī fù wàng yuǎn jìng guān chá
Freeze halfway through an imaginary yawn.|假装打哈欠，打到一半定格。|jiǎ zhuāng dǎ hā qian dǎ dào yī bàn dìng gé
Pretend your hands are holding a very large, light balloon.|假装双手捧着一个很大很轻的气球。|jiǎ zhuāng shuāng shǒu pěng zhe yī gè hěn dà hěn qīng de qì qiú
`
 },
 hard: {
  point: `
Point one seat left if your player number is odd; point one seat right if it is even.|号码是奇数就指向左边一位，偶数就指向右边一位。|hào mǎ shì jī shù jiù zhǐ xiàng zuǒ biān yī wèi ǒu shù jiù zhǐ xiàng yòu biān yī wèi
Point at the lowest-numbered player other than yourself.|指向除自己以外号码最小的玩家。|zhǐ xiàng chú zì jǐ yǐ wài hào mǎ zuì xiǎo de wán jiā
Point at the highest-numbered player other than yourself.|指向除自己以外号码最大的玩家。|zhǐ xiàng chú zì jǐ yǐ wài hào mǎ zuì dà de wán jiā
Point at whoever you think would quietly fix a problem without taking credit. You may choose yourself.|指向你觉得会默默解决问题却不邀功的人，可以选自己。|zhǐ xiàng nǐ jué de huì mò mò jiě jué wèn tí què bù yāo gōng de rén kě yǐ xuǎn zì jǐ
Point two seats right if you prefer sweet food, or two seats left if you prefer salty food. Choose one.|喜欢甜食就指向右边第二位，喜欢咸食就指向左边第二位，必须选一个。|xǐ huan tián shí jiù zhǐ xiàng yòu biān dì èr wèi xǐ huan xián shí jiù zhǐ xiàng zuǒ biān dì èr wèi bì xū xuǎn yī gè
Point at the next higher player number. The highest-numbered player points at Player 1.|指向比自己大一号的玩家，号码最大的人指向1号。|zhǐ xiàng bǐ zì jǐ dà yī hào de wán jiā hào mǎ zuì dà de rén zhǐ xiàng yī hào
`,
  fingers: `
Show the remainder when your player number is divided by three. Zero is a closed fist.|举起的手指数等于你的号码除以三的余数，零就握拳。|jǔ qǐ de shǒu zhǐ shù děng yú nǐ de hào mǎ chú yǐ sān de yú shù líng jiù wò quán
Show one finger for an odd player number, four for an even player number.|号码是奇数就举一根手指，偶数就举四根。|hào mǎ shì jī shù jiù jǔ yī gēn shǒu zhǐ ǒu shù jiù jǔ sì gēn
Add the digits of your player number. Show that many fingers, capped at five.|把自己号码的各位数字相加，用手指表示总和，最多举五根。|bǎ zì jǐ hào mǎ de gè wèi shù zì xiāng jiā yòng shǒu zhǐ biǎo shì zǒng hé zuì duō jǔ wǔ gēn
If you prefer planning, show two fingers on your left hand. If you prefer improvising, show two on your right hand. Choose one.|喜欢计划就用左手举两根手指，喜欢即兴就用右手举两根，必须选一个。|xǐ huan jì huà jiù yòng zuǒ shǒu jǔ liǎng gēn shǒu zhǐ xǐ huan jí xìng jiù yòng yòu shǒu jǔ liǎng gēn bì xū xuǎn yī gè
Rate your patience from zero to five, then show five minus that rating.|给自己的耐心打零到五分，然后举起五减去该分数的手指数。|gěi zì jǐ de nài xīn dǎ líng dào wǔ fēn rán hòu jǔ qǐ wǔ jiǎn qù gāi fēn shù de shǒu zhǐ shù
Show three fingers on your left hand if you prefer reading; show three on your right if you prefer listening. Choose one.|喜欢阅读就用左手举三根手指，喜欢倾听就用右手举三根，必须选一个。|xǐ huan yuè dú jiù yòng zuǒ shǒu jǔ sān gēn shǒu zhǐ xǐ huan qīng tīng jiù yòng yòu shǒu jǔ sān gēn bì xū xuǎn yī gè
`,
  pose: `
Show the expression of someone pretending to understand a confusing explanation.|做出听不懂却假装听懂的表情。|zuò chū tīng bù dǒng què jiǎ zhuāng tīng dǒng de biǎo qíng
Freeze as if you almost dropped an imaginary vase but caught it at the last moment.|假装差点摔了一个花瓶，却在最后一刻接住，并定格。|jiǎ zhuāng chà diǎn shuāi le yī gè huā píng què zài zuì hòu yī kè jiē zhù bìng dìng gé
Smile politely while your hands show that an imaginary box is surprisingly heavy.|礼貌地微笑，同时用双手表现一个箱子意外地重。|lǐ mào de wēi xiào tóng shí yòng shuāng shǒu biǎo xiàn yī gè xiāng zi yì wài de zhòng
Pretend to hide your excitement after finding a missing puzzle piece.|假装找到丢失的拼图块后，努力隐藏兴奋。|jiǎ zhuāng zhǎo dào diū shī de pīn tú kuài hòu nǔ lì yǐn cáng xīng fèn
Pose as someone offering advice while secretly doubting their own idea.|摆出一边给建议、一边怀疑自己想法的姿势。|bǎi chū yī biān gěi jiàn yì yī biān huái yí zì jǐ xiǎng fǎ de zī shì
Pretend to inspect a tiny scratch on an imaginary giant painting.|假装检查一幅巨大画作上的细小划痕。|jiǎ zhuāng jiǎn chá yī fú jù dà huà zuò shàng de xì xiǎo huá hén
`
 }
};
export const blendPrompts = Object.fromEntries(Object.entries(rows).map(([level, types]) => [level,
 Object.entries(types).flatMap(([type, text]) => text.trim().split('\n').map((row, index) => {
  const [en, zh, pinyin] = row.split('|');
  return {id: `${level}-${type}-${index}`, type, en, zh, pinyin};
 }))
]));
