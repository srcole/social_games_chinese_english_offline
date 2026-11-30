// Original category prompts. Letter pools are curated per category rather than
// drawing arbitrary alphabet letters. English and pinyin use separate pools.
// English | Simplified Chinese | pinyin | English initials | pinyin initials
const rows = {
 easy: `
Animals|动物|dòng wù|BCS|GHM
Fruit|水果|shuǐ guǒ|BMP|LPT
Vegetables|蔬菜|shū cài|BCP|BCX
Things in a kitchen|厨房里的东西|chú fáng lǐ de dōng xi|BCS|DGW
Clothing|衣物|yī wù|BHS|KMW
Things in a bedroom|卧室里的东西|wò shì lǐ de dōng xi|BCP|CDZ
Things at school|学校里的东西|xué xiào lǐ de dōng xi|BPS|BJS
Foods you can eat for breakfast|早餐食物|zǎo cān shí wù|BEP|BDJ
Drinks|饮料|yǐn liào|CLT|CNS
Vehicles|交通工具|jiāo tōng gōng jù|BCT|GHQ
Things in a park|公园里的东西|gōng yuán lǐ de dōng xi|BFS|CHS
Body parts|身体部位|shēn tǐ bù wèi|AEH|JST
Jobs people do|职业|zhí yè|BCF|CGY
Things you wear outside|外出穿戴的东西|wài chū chuān dài de dōng xi|BCS|MSY
Things at the beach|海滩上的东西|hǎi tān shàng de dōng xi|BFS|HST
Sweet foods|甜食|tián shí|BCP|BDT
Things in a living room|客厅里的东西|kè tīng lǐ de dōng xi|CLS|DCS
Actions you do every day|每天做的动作|měi tiān zuò de dòng zuò|DRW|CHX
Things that make a sound|会发出声音的东西|huì fā chū shēng yīn de dōng xi|BDS|DGQ
Things you can carry in a bag|能放在包里的东西|néng fàng zài bāo lǐ de dōng xi|BKP|BQS
`,
 medium: `
Musical instruments|乐器|yuè qì|CDT|DGH
Sports and physical games|体育运动|tǐ yù yùn dòng|BCS|HLQ
Tools for making or repairing things|制作或维修工具|zhì zuò huò wéi xiū gōng jù|HPS|CJL
Things at an airport|机场里的东西|jī chǎng lǐ de dōng xi|BPS|ADH
Cooking methods|烹饪方法|pēng rèn fāng fǎ|BPS|CJZ
Herbs and spices|香草和香料|xiāng cǎo hé xiāng liào|BCS|BDH
Things you take camping|露营用品|lù yíng yòng pǐn|BMS|CDS
Types of transport without an engine|无发动机的交通工具|wú fā dòng jī de jiāo tōng gōng jù|BCR|HMZ
Places where people work|工作场所|gōng zuò chǎng suǒ|BFS|BCG
Things found in a hospital|医院里的东西|yī yuàn lǐ de dōng xi|BMS|BCD
Ways to communicate|沟通方式|gōu tōng fāng shì|LST|DSX
Things used for art or crafts|美术或手工用品|měi shù huò shǒu gōng yòng pǐn|BCP|BJS
Landforms and bodies of water|地形和水域|dì xíng hé shuǐ yù|BCL|HPS
Things in a garden shed|园艺棚里的东西|yuán yì péng lǐ de dōng xi|HPS|CJS
Foods made mainly from flour|主要用面粉做的食物|zhǔ yào yòng miàn fěn zuò de shí wù|BCP|BMJ
Things people collect|收藏品|shōu cáng pǐn|BCS|MSY
Objects used in a celebration|庆祝活动用品|qìng zhù huó dòng yòng pǐn|BCF|CLQ
Ways to exercise without equipment|不用器材的锻炼方式|bù yòng qì cái de duàn liàn fāng shì|JLS|FPY
Things you might rent|可以租用的东西|kě yǐ zū yòng de dōng xi|BCH|CFZ
Materials used to make things|制作物品的材料|zhì zuò wù pǐn de cái liào|CGS|BMS
`,
 hard: `
Feelings people might try to hide|人们可能隐藏的情绪|rén men kě néng yǐn cáng de qíng xù|AEJ|HJK
Qualities of a good leader|优秀领导者的品质|yōu xiù lǐng dǎo zhě de pǐn zhì|CIP|BCJ
Reasons a plan might fail|计划失败的原因|jì huà shī bài de yuán yīn|LMP|GJZ
Ways people persuade others|说服他人的方式|shuō fú tā rén de fāng shì|ERS|BJL
Scientific processes|科学过程|kē xué guò chéng|CDE|FJZ
Concepts in economics|经济学概念|jīng jì xué gài niàn|CDS|CGX
Literary techniques|文学手法|wén xué shǒu fǎ|AMS|BNY
Ideas discussed in philosophy|哲学中讨论的观念|zhé xué zhōng tǎo lùn de guān niàn|FJT|CDZ
Ways societies make decisions|社会决策方式|shè huì jué cè fāng shì|CDV|GTX
Environmental challenges|环境挑战|huán jìng tiǎo zhàn|DOP|STW
Things that affect memory|影响记忆的因素|yǐng xiǎng jì yì de yīn sù|ASS|JSY
Skills used to resolve disagreements|化解分歧的技能|huà jiě fēn qí de jì néng|CEL|GQT
Qualities that build trust|建立信任的品质|jiàn lì xìn rèn de pǐn zhì|CHR|CKZ
Reasons people move to a new place|人们搬家的原因|rén men bān jiā de yuán yīn|EFW|GJX
Methods of doing research|研究方法|yán jiū fāng fǎ|EIS|DFS
Things that can be measured|可以测量的事物|kě yǐ cè liáng de shì wù|DPT|CSW
Examples of cooperation in nature|自然界的合作现象|zì rán jiè de hé zuò xiàn xiàng|BCP|GHQ
Things that influence a buying decision|影响购物决定的因素|yǐng xiǎng gòu wù jué dìng de yīn sù|PQR|FJZ
Problems a community might solve|社区可能需要解决的问题|shè qū kě néng xū yào jiě jué de wèn tí|LPT|LTW
Things that change over generations|代际变化的事物|dài jì biàn huà de shì wù|FLT|FJY
`
};
export const circleCategories = Object.fromEntries(Object.entries(rows).map(([level, text]) => [level,
 text.trim().split('\n').map((row, index) => {
  const [en, zh, pinyin, englishLetters, pinyinLetters] = row.split('|');
  return {id: `${level}-${index}`, en, zh, pinyin, englishLetters: [...new Set(englishLetters)], pinyinLetters: [...new Set(pinyinLetters)]};
 })
]));
