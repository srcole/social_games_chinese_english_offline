import { threePools } from './three-round.js';

// Original Word Detour card combinations, authored for this site. These use
// ordinary vocabulary from our bilingual library, not a commercial card set.
// Target | five forbidden concepts (the selected setting uses the first 3 or all 5).
const rows = {
 easy: `
penguin|snow|bird|swimming|cold|iceberg
pillow|bed|sleeping|soft|head|blanket
banana|yellow|monkey|fruit peel|sweet-tasting|tree
rainbow|rain|sunshine|sky|red|cloud
bicycle|cycling|wheel|road|helmet|pedal
pizza|cheese|tomato|oven|circle|lunch
umbrella|rain|wet|opening an umbrella|handle|cloud
snowman|snow|carrot|winter|cold|making a snowman
birthday cake|candle|birthday party|sweet-tasting|blowing out candles|birthday wish
butterfly|caterpillar|wing|flower|insect|flying
toothbrush|toothpaste|tooth|brushing teeth|bathroom|mouth
library|book|reading a book|librarian|quiet|bookshelf
sunflower|sun|yellow|flower|sunflower seed|garden
firefighter|fire extinguisher|water|ladder|helmet|fire
kangaroo|jump|pocket|tail|animal|baby
mirror|reflection|face|bathroom|glass|looking
sandcastle|sand|beach|bucket|castle|building a sandcastle
popcorn|corn|cinema|snack|salt|bowl
alarm clock|waking up|morning|hour|bell|bed
sunglasses|eye|sunshine|wearing|summer|glasses
giraffe|neck|long|zoo|leaf|animal
ice cream|cold|sweet-tasting|milk|cone|summer
key|door|lock|keyhole|locking a door|metal
backpack|schoolbag|back|pocket|packing a bag|shoulder
watermelon|green|red|seed|summer|fruit
helicopter|pilot|sky|flying|aircraft|rotor
soap|washing hands|water|bubble|clean|bathroom
ladder|climbing|roof|step|high|wall
postcard|letter|post office|holiday|stamp|writing
teddy bear|toy|bear|soft|child|hugging
`,
 medium: `
lighthouse|ship|shore|light|sea|tower
passport|airport|country|visa|identity card|travel
accordion|music|keyboard|bellows|instrument|squeezing
hotpot|soup|cooking|table|spicy|chopsticks
microwave|kitchen|heating|food|oven|electricity
parachute|sky|falling|pilot|cloth|jump
volcano|mountain|lava|hot|eruption|smoke
compass|north|map|direction|needle|hiking
boomerang|throwing|returning|wood|curve|catching a ball
greenhouse|plant|glass|warm|garden|growing
auctioneer|auction|money|selling|bidding|hammer
orchestra|music|conductor|violin|concert|instrument
archaeologist|history|digging|old|fossil|museum
chess|king|queen|board|strategy|piece
beehive|bee|honey|nest|queen bee|wax
glacier|ice|mountain|cold|melting|valley
stethoscope|doctor|heart|listening|chest|hospital
sourdough|bread|yeast|sour|baking|flour
windmill|wind|rotating|flour|field|blade
jigsaw puzzle|piece|picture|fitting|table|shape
lifeguard|swimming|rescue|beach|whistle|water
submarine|sea|underwater|ship|diving|periscope
courtroom|judge|lawyer|trial|evidence|jury
marathon|running|race|distance|finish line|medal
calligraphy|writing|paintbrush|ink|paper|character
snowboarding|snow|board|skiing|mountain|winter
drawbridge|castle|moat|bridge|lifting|gate
terrarium|glass|plant|container|soil|miniature
espresso|coffee|cup|strong|caffeine|machine
origami|paper|folding|crane|shape|craft
`,
 hard: `
nostalgia|memory|past|homesickness|childhood|longing
compromise|agreement|negotiation|argument|middle|sacrifice
intuition|feeling|instinct|reason|knowing|guessing
empathy|feeling|understanding|sympathy|other people|perspective
irony|opposite|expectation|humour|saying|meaning
scarcity|shortage|resource|rare|demand|supply
resilience|recovery|difficulty|strength|failure|adaptation
confirmation bias|belief|evidence|agreeing|ignoring|opinion
procrastination|delay|tomorrow|deadline|task|laziness
serendipity|coincidence|luck|discovery|unexpected|happy
altruism|helping|selfless|giving|benefit|other people
opportunity cost|choice|alternative|sacrifice|benefit|decision
cognitive dissonance|belief|contradiction|behaviour|discomfort|conflict
metaphor|comparison|figurative|meaning|simile|language
entropy|disorder|energy|heat|physics|system
sovereignty|country|power|independence|authority|border
accountability|responsibility|answering|consequences|transparency|blame
perseverance|persistence|difficulty|effort|giving up|goal
ambiguity|meaning|unclear|interpretation|doubt|language
reciprocity|returning|giving|exchange|favour|mutual
paradox|contradiction|logic|truth|impossible|statement
innovation|new|idea|invention|change|creativity
sunk cost|money|past|spent|decision|loss
herd mentality|crowd|following|groupthink|conformity|independence
equilibrium|balance|force|change|stable|equal
foreshadowing|future|clue|story|hint|prediction
alienation|isolation|society|belonging|distance|estrangement
sustainability|future|environment|resource|lasting|balance
meritocracy|ability|achievement|power|fairness|competition
survivorship bias|success|failure|selection|evidence|missing
`
};
const words = new Map(Object.values(threePools).flat().map(word => [word.en.toLowerCase(), word]));
// Additional common vocabulary needed by these original cards.
const extraRows = `
wheel|轮子|lún zi
queen bee|蜂王|fēng wáng
sandcastle|沙堡|shā bǎo
pedal|踏板|tà bǎn
handle|把手|bǎ shǒu
snowman|雪人|xuě rén
birthday cake|生日蛋糕|shēng rì dàn gāo
insect|昆虫|kūn chóng
flying|飞行|fēi xíng
quiet|安静|ān jìng
fire|火|huǒ
animal|动物|dòng wù
face|脸|liǎn
glass|玻璃|bō li
looking|看|kàn
bell|铃铛|líng dang
wearing|穿戴|chuān dài
glasses|眼镜|yǎn jìng
cone|圆锥|yuán zhuī
lock|锁|suǒ
metal|金属|jīn shǔ
fruit|水果|shuǐ guǒ
aircraft|飞行器|fēi xíng qì
rotor|旋翼|xuán yì
soap|肥皂|féi zào
bubble|泡泡|pào pao
step|阶梯|jiē tī
high|高|gāo
holiday|假日|jià rì
stamp|邮票|yóu piào
toy|玩具|wán jù
light|光|guāng
tower|塔|tǎ
travel|旅行|lǚ xíng
music|音乐|yīn yuè
bellows|风箱|fēng xiāng
instrument|乐器|yuè qì
squeezing|挤压|jǐ yā
spicy|辣|là
heating|加热|jiā rè
food|食物|shí wù
electricity|电|diàn
parachute|降落伞|jiàng luò sǎn
falling|下落|xià luò
cloth|布料|bù liào
volcano|火山|huǒ shān
mountain|山|shān
lava|熔岩|róng yán
eruption|喷发|pēn fā
smoke|烟|yān
compass|指南针|zhǐ nán zhēn
north|北|běi
direction|方向|fāng xiàng
needle|针|zhēn
boomerang|回旋镖|huí xuán biāo
throwing|投掷|tóu zhì
returning|返回|fǎn huí
wood|木头|mù tou
curve|曲线|qū xiàn
plant|植物|zhí wù
growing|生长|shēng zhǎng
auction|拍卖|pāi mài
money|钱|qián
selling|出售|chū shòu
bidding|竞价|jìng jià
conductor|指挥家|zhǐ huī jiā
concert|音乐会|yīn yuè huì
archaeologist|考古学家|kǎo gǔ xué jiā
digging|挖掘|wā jué
old|古老|gǔ lǎo
fossil|化石|huà shí
king|国王|guó wáng
queen|王后|wáng hòu
board|板|bǎn
strategy|策略|cè lüè
piece|块|kuài
wax|蜡|là
ice|冰|bīng
heart|心脏|xīn zàng
chest|胸部|xiōng bù
baking|烘焙|hōng bèi
windmill|风车|fēng chē
rotating|旋转|xuán zhuǎn
blade|叶片|yè piàn
picture|图画|tú huà
fitting|拼合|pīn hé
shape|形状|xíng zhuàng
rescue|救援|jiù yuán
underwater|水下|shuǐ xià
periscope|潜望镜|qián wàng jìng
courtroom|法庭|fǎ tíng
trial|审判|shěn pàn
jury|陪审团|péi shěn tuán
race|比赛|bǐ sài
distance|距离|jù lí
finish line|终点线|zhōng diǎn xiàn
ink|墨水|mò shuǐ
paper|纸|zhǐ
character|汉字|hàn zì
lifting|抬起|tái qǐ
terrarium|生态玻璃箱|shēng tài bō li xiāng
container|容器|róng qì
miniature|微型|wēi xíng
strong|浓烈|nóng liè
caffeine|咖啡因|kā fēi yīn
machine|机器|jī qì
folding|折叠|zhé dié
crane|鹤|hè
craft|手工艺|shǒu gōng yì
memory|记忆|jì yì
past|过去|guò qù
childhood|童年|tóng nián
longing|思念|sī niàn
agreement|协议|xié yì
argument|争论|zhēng lùn
sacrifice|牺牲|xī shēng
feeling|感觉|gǎn jué
instinct|本能|běn néng
reason|理性|lǐ xìng
knowing|知晓|zhī xiǎo
guessing|猜测|cāi cè
understanding|理解|lǐ jiě
other people|他人|tā rén
opposite|相反|xiāng fǎn
expectation|预期|yù qī
saying|说法|shuō fǎ
meaning|含义|hán yì
resource|资源|zī yuán
rare|稀少|xī shǎo
demand|需求|xū qiú
supply|供给|gōng jǐ
recovery|恢复|huī fù
difficulty|困难|kùn nan
strength|力量|lì liàng
failure|失败|shī bài
belief|信念|xìn niàn
agreeing|赞同|zàn tóng
ignoring|忽视|hū shì
opinion|观点|guān diǎn
delay|推迟|tuī chí
deadline|截止期限|jié zhǐ qī xiàn
task|任务|rèn wu
laziness|懒惰|lǎn duò
luck|运气|yùn qi
discovery|发现|fā xiàn
unexpected|意外|yì wài
helping|帮助|bāng zhù
selfless|无私|wú sī
giving|给予|jǐ yǔ
benefit|利益|lì yì
choice|选择|xuǎn zé
alternative|替代选项|tì dài xuǎn xiàng
decision|决定|jué dìng
behaviour|行为|xíng wéi
discomfort|不适|bù shì
conflict|冲突|chōng tū
comparison|比较|bǐ jiào
figurative|比喻的|bǐ yù de
language|语言|yǔ yán
disorder|无序|wú xù
energy|能量|néng liàng
heat|热量|rè liàng
system|系统|xì tǒng
power|权力|quán lì
border|边界|biān jiè
responsibility|责任|zé rèn
answering|回答|huí dá
consequences|后果|hòu guǒ
blame|责备|zé bèi
persistence|坚持|jiān chí
effort|努力|nǔ lì
giving up|放弃|fàng qì
goal|目标|mù biāo
ambiguity|歧义|qí yì
unclear|不明确|bù míng què
interpretation|解读|jiě dú
doubt|疑问|yí wèn
exchange|交换|jiāo huàn
favour|恩惠|ēn huì
mutual|相互|xiāng hù
logic|逻辑|luó ji
truth|真相|zhēn xiàng
impossible|不可能|bù kě néng
statement|陈述|chén shù
new|新的|xīn de
idea|想法|xiǎng fǎ
change|变化|biàn huà
creativity|创造力|chuàng zào lì
spent|已花费|yǐ huā fèi
loss|损失|sǔn shī
herd mentality|从众心理|cóng zhòng xīn lǐ
crowd|人群|rén qún
following|跟随|gēn suí
equilibrium|均衡|jūn héng
balance|平衡|píng héng
force|力|lì
stable|稳定|wěn dìng
equal|相等|xiāng děng
future|未来|wèi lái
story|故事|gù shi
hint|提示|tí shì
prediction|预测|yù cè
isolation|孤立|gū lì
society|社会|shè huì
belonging|归属感|guī shǔ gǎn
estrangement|疏离|shū lí
sustainability|可持续性|kě chí xù xìng
environment|环境|huán jìng
lasting|持久|chí jiǔ
ability|能力|néng lì
achievement|成就|chéng jiù
success|成功|chéng gōng
selection|筛选|shāi xuǎn
missing|缺失|quē shī
`;
for (const row of extraRows.trim().split('\n')) {
 const [en, zh, pinyin] = row.split('|');
 if (!words.has(en)) words.set(en, {en, zh, pinyin});
}
export const detourCards = Object.fromEntries(Object.entries(rows).map(([level, text]) => [level,
 text.trim().split('\n').map((row, index) => {
  const entries = row.split('|').map(en => {
   const word = words.get(en.toLowerCase());
   if (!word) throw new Error(`Missing Word Detour word: ${en}`);
   return word;
  });
  return {id: `${level}-${index}`, target: entries[0], forbidden: entries.slice(1)};
 })
]));
