// Three rounds expansion: 500 new prompts at each difficulty.
// English | Simplified Chinese | tone-marked pinyin. Keep phrases and their
// contextual readings together; character-by-character transliteration loses
// polyphones (e.g. 系安全带, 海参, 内省) and neutral tones.
const rows = {
 easy: `
black|黑色|hēi sè
white|白色|bái sè
golden|金色|jīn sè
silver-coloured|银色|yín sè
triangle|三角形|sān jiǎo xíng
star shape|星形|xīng xíng
heart shape|心形|xīn xíng
cube|正方体|zhèng fāng tǐ
sphere|球体|qiú tǐ
cone|圆锥体|yuán zhuī tǐ
ten|十|shí
hundred|一百|yī bǎi
thousand|一千|yī qiān
half|一半|yī bàn
pair|一双|yī shuāng
dozen|一打|yī dá
first|第一|dì yī
last|最后|zuì hòu
middle|中间|zhōng jiān
corner|角落|jiǎo luò
Monday|星期一|xīng qī yī
Tuesday|星期二|xīng qī èr
Wednesday|星期三|xīng qī sān
Thursday|星期四|xīng qī sì
Friday|星期五|xīng qī wǔ
Saturday|星期六|xīng qī liù
Sunday|星期日|xīng qī rì
midnight|午夜|wǔ yè
tonight|今晚|jīn wǎn
last night|昨晚|zuó wǎn
breakfast|早餐|zǎo cān
lunch|午餐|wǔ cān
dinner|晚餐|wǎn cān
snack|零食|líng shí
picnic|野餐|yě cān
menu|菜单|cài dān
lunchbox|饭盒|fàn hé
drinking straw|吸管|xī guǎn
napkin|餐巾|cān jīn
toothpick|牙签|yá qiān
salt|盐|yán
cooking oil|食用油|shí yòng yóu
ice cube|冰块|bīng kuài
boiled egg|水煮蛋|shuǐ zhǔ dàn
fried egg|煎蛋|jiān dàn
scrambled eggs|炒鸡蛋|chǎo jī dàn
mashed potatoes|土豆泥|tǔ dòu ní
French fries|薯条|shǔ tiáo
fish fingers|鱼柳条|yú liǔ tiáo
chicken wing|鸡翅|jī chì
chicken leg|鸡腿|jī tuǐ
meatball|肉丸|ròu wán
fish ball|鱼丸|yú wán
tofu|豆腐|dòu fu
seaweed|海带|hǎi dài
bean sprout|豆芽|dòu yá
garlic bread|蒜香面包|suàn xiāng miàn bāo
rice noodle|米粉|mǐ fěn
egg tart|蛋挞|dàn tà
steamed egg|蒸蛋|zhēng dàn
lollipop|棒棒糖|bàng bàng táng
jelly|果冻|guǒ dòng
marshmallow|棉花软糖|mián huā ruǎn táng
chewing gum|口香糖|kǒu xiāng táng
raisin|葡萄干|pú tao gān
dried mango|芒果干|máng guǒ gān
sunflower seed|葵花籽|kuí huā zǐ
pumpkin seed|南瓜籽|nán guā zǐ
pistachio|开心果|kāi xīn guǒ
chestnut|栗子|lì zi
kiwi fruit|猕猴桃|mí hóu táo
dragon fruit|火龙果|huǒ lóng guǒ
passion fruit|百香果|bǎi xiāng guǒ
fig|无花果|wú huā guǒ
date fruit|椰枣|yē zǎo
persimmon|柿子|shì zi
pomegranate|石榴|shí liu
guava|番石榴|fān shí liu
cantaloupe|哈密瓜|hā mì guā
durian|榴莲|liú lián
leek|韭葱|jiǔ cōng
green bean|四季豆|sì jì dòu
bell pepper|甜椒|tián jiāo
chilli pepper|辣椒|là jiāo
beetroot|甜菜根|tián cài gēn
turnip|芜菁|wú jīng
yam|山药|shān yào
taro|芋头|yù tou
lotus root|莲藕|lián ǒu
okra|秋葵|qiū kuí
washing hands|洗手|xǐ shǒu
taking a bath|洗澡|xǐ zǎo
taking a shower|淋浴|lín yù
drying hair|吹干头发|chuī gān tóu fa
cutting nails|剪指甲|jiǎn zhǐ jiǎ
shaving|刮胡子|guā hú zi
putting on socks|穿袜子|chuān wà zi
buttoning a shirt|扣衬衫纽扣|kòu chèn shān niǔ kòu
hanging up clothes|晾衣服|liàng yī fu
folding clothes|叠衣服|dié yī fu
making the bed|铺床|pū chuáng
changing a light bulb|换灯泡|huàn dēng pào
opening a door|开门|kāi mén
closing a window|关窗|guān chuāng
locking a door|锁门|suǒ mén
ringing a doorbell|按门铃|àn mén líng
knocking on a door|敲门|qiāo mén
turning on a light|开灯|kāi dēng
turning off a light|关灯|guān dēng
opening a drawer|拉开抽屉|lā kāi chōu ti
peeling a banana|剥香蕉|bāo xiāng jiāo
peeling an orange|剥橘子|bāo jú zi
slicing bread|切面包|qiē miàn bāo
chopping vegetables|切菜|qiē cài
cracking an egg|打鸡蛋|dǎ jī dàn
stirring soup|搅拌汤|jiǎo bàn tāng
pouring milk|倒牛奶|dào niú nǎi
spreading butter|抹黄油|mǒ huáng yóu
washing fruit|洗水果|xǐ shuǐ guǒ
setting the table|摆餐具|bǎi cān jù
blowing bubbles|吹泡泡|chuī pào pào
building a sandcastle|堆沙堡|duī shā bǎo
making a snowman|堆雪人|duī xuě rén
throwing a snowball|扔雪球|rēng xuě qiú
rolling a ball|滚球|gǔn qiú
catching a ball|接球|jiē qiú
kicking a ball|踢球|tī qiú
bouncing a ball|拍球|pāi qiú
throwing a frisbee|扔飞盘|rēng fēi pán
playing hide-and-seek|玩捉迷藏|wán zhuō mí cáng
clapping|鼓掌|gǔ zhǎng
waving hello|挥手打招呼|huī shǒu dǎ zhāo hu
shaking hands|握手|wò shǒu
hugging|拥抱|yōng bào
bowing|鞠躬|jū gōng
nodding|点头|diǎn tóu
shaking your head|摇头|yáo tóu
shrugging|耸肩|sǒng jiān
winking|眨一只眼|zhǎ yī zhī yǎn
blinking|眨眼|zhǎ yǎn
yawning|打哈欠|dǎ hā qian
coughing|咳嗽|ké sou
snoring|打鼾|dǎ hān
hiccupping|打嗝|dǎ gé
stretching|伸懒腰|shēn lǎn yāo
tiptoeing|踮脚走|diǎn jiǎo zǒu
limping|跛行|bǒ xíng
balancing on one leg|单脚站立|dān jiǎo zhàn lì
squatting|蹲下|dūn xià
kneeling|跪下|guì xià
sitting down|坐下|zuò xià
standing up|站起来|zhàn qǐ lái
lying down|躺下|tǎng xià
turning around|转身|zhuǎn shēn
leaning against a wall|靠墙|kào qiáng
crossing your arms|抱着胳膊|bào zhe gē bo
raising your hand|举手|jǔ shǒu
pointing|指向|zhǐ xiàng
saluting|敬礼|jìng lǐ
giving a thumbs-up|竖起大拇指|shù qǐ dà mǔ zhǐ
whispering|说悄悄话|shuō qiāo qiāo huà
shouting|大喊|dà hǎn
listening|倾听|qīng tīng
looking around|环顾四周|huán gù sì zhōu
smelling a flower|闻花香|wén huā xiāng
tasting food|尝食物|cháng shí wù
touching your toes|摸脚趾|mō jiǎo zhǐ
covering your ears|捂耳朵|wǔ ěr duo
covering your eyes|捂眼睛|wǔ yǎn jing
holding your breath|屏住呼吸|bǐng zhù hū xī
packing a bag|收拾行李|shōu shi xíng li
pulling a suitcase|拉行李箱|lā xíng li xiāng
waiting in line|排队|pái duì
buying a ticket|买票|mǎi piào
crossing the road|过马路|guò mǎ lù
hailing a taxi|招出租车|zhāo chū zū chē
getting on a bus|上公交车|shàng gōng jiāo chē
getting off a train|下火车|xià huǒ chē
wearing a seat belt|系安全带|jì ān quán dài
checking the time|看时间|kàn shí jiān
pushing a shopping trolley|推购物车|tuī gòu wù chē
paying with cash|付现金|fù xiàn jīn
counting coins|数硬币|shǔ yìng bì
wrapping a gift|包礼物|bāo lǐ wù
posting a letter|寄信|jì xìn
answering the phone|接电话|jiē diàn huà
charging a phone|给手机充电|gěi shǒu jī chōng diàn
looking for keys|找钥匙|zhǎo yào shi
cleaning a window|擦窗户|cā chuāng hu
taking out rubbish|倒垃圾|dào lā jī
broomstick|扫帚柄|sào zhou bǐng
bucket|水桶|shuǐ tǒng
sponge|海绵|hǎi mián
dishcloth|洗碗布|xǐ wǎn bù
rubbish bin|垃圾桶|lā jī tǒng
rubbish bag|垃圾袋|lā jī dài
feather duster|鸡毛掸子|jī máo dǎn zi
rubber gloves|橡胶手套|xiàng jiāo shǒu tào
clothes peg|晾衣夹|liàng yī jiā
clothes hanger|衣架|yī jià
soap dish|肥皂盒|féi zào hé
toothbrush|牙刷|yá shuā
toothpaste|牙膏|yá gāo
comb|梳子|shū zi
hairbrush|发刷|fà shuā
hair dryer|吹风机|chuī fēng jī
razor|剃须刀|tì xū dāo
nail clippers|指甲剪|zhǐ jiǎ jiǎn
bath mat|浴室地垫|yù shì dì diàn
shower cap|浴帽|yù mào
toilet|马桶|mǎ tǒng
washbasin|洗脸盆|xǐ liǎn pén
bathtub|浴缸|yù gāng
tap|水龙头|shuǐ lóng tóu
shower head|淋浴喷头|lín yù pēn tóu
toilet paper|卫生纸|wèi shēng zhǐ
tissue|纸巾|zhǐ jīn
cotton bud|棉签|mián qiān
handkerchief|手帕|shǒu pà
wet wipe|湿巾|shī jīn
alarm clock|闹钟|nào zhōng
wall clock|挂钟|guà zhōng
wristwatch|手表|shǒu biǎo
light bulb|灯泡|dēng pào
light switch|电灯开关|diàn dēng kāi guān
doorbell|门铃|mén líng
door handle|门把手|mén bǎ shǒu
key|钥匙|yào shi
keyhole|锁孔|suǒ kǒng
window sill|窗台|chuāng tái
stair step|台阶|tái jiē
handrail|扶手|fú shǒu
chimney|烟囱|yān cōng
fireplace|壁炉|bì lú
brick|砖|zhuān
tile|瓷砖|cí zhuān
ladder|梯子|tī zi
rope|绳子|shéng zi
chain|链条|liàn tiáo
hook|挂钩|guà gōu
scissors|剪刀|jiǎn dāo
sewing needle|缝衣针|féng yī zhēn
thread|线|xiàn
thimble|顶针|dǐng zhēn
pin|大头针|dà tóu zhēn
safety pin|安全别针|ān quán bié zhēn
rubber band|橡皮筋|xiàng pí jīn
string|细绳|xì shéng
ribbon|丝带|sī dài
shoelace|鞋带|xié dài
mittens|连指手套|lián zhǐ shǒu tào
earmuffs|耳罩|ěr zhào
rain boots|雨靴|yǔ xuē
slipper sock|地板袜|dì bǎn wà
waistcoat|马甲|mǎ jiǎ
hood|兜帽|dōu mào
collar|衣领|yī lǐng
cuff|袖口|xiù kǒu
underpants|内裤|nèi kù
vest|背心|bèi xīn
sunglasses|太阳镜|tài yáng jìng
reading glasses|老花镜|lǎo huā jìng
eye mask|眼罩|yǎn zhào
face mask|口罩|kǒu zhào
hair clip|发夹|fà jiā
hair tie|发圈|fà quān
wig|假发|jiǎ fà
bead|珠子|zhū zi
pendant|吊坠|diào zhuì
anklet|脚链|jiǎo liàn
pillowcase|枕套|zhěn tào
duvet cover|被套|bèi tào
bedside table|床头柜|chuáng tóu guì
bunk bed|双层床|shuāng céng chuáng
cot|婴儿床|yīng ér chuáng
rocking chair|摇椅|yáo yǐ
folding chair|折叠椅|zhé dié yǐ
beanbag chair|豆袋椅|dòu dài yǐ
footstool|脚凳|jiǎo dèng
coat rack|衣帽架|yī mào jià
shopping bag|购物袋|gòu wù dài
paper bag|纸袋|zhǐ dài
plastic bag|塑料袋|sù liào dài
cardboard box|纸箱|zhǐ xiāng
basket|篮子|lán zi
jar|罐子|guàn zi
bottle|瓶子|píng zi
lid|盖子|gài zi
cork|软木塞|ruǎn mù sāi
tin can|锡罐|xī guàn
kettle|烧水壶|shāo shuǐ hú
toaster|烤面包机|kǎo miàn bāo jī
chopping board|砧板|zhēn bǎn
baking tray|烤盘|kǎo pán
oven glove|烤箱手套|kǎo xiāng shǒu tào
pot lid|锅盖|guō gài
spatula|锅铲|guō chǎn
teaspoon|茶匙|chá chí
egg cup|鸡蛋杯|jī dàn bēi
sugar bowl|糖罐|táng guàn
salt shaker|盐瓶|yán píng
pepper shaker|胡椒瓶|hú jiāo píng
butter knife|黄油刀|huáng yóu dāo
bread knife|面包刀|miàn bāo dāo
bottle opener|开瓶器|kāi píng qì
can opener|开罐器|kāi guàn qì
peeler|削皮器|xiāo pí qì
grater|擦丝器|cā sī qì
ice cube tray|冰格|bīng gé
thermos|保温瓶|bǎo wēn píng
pencil sharpener|卷笔刀|juǎn bǐ dāo
schoolbag|书包|shū bāo
blackboard|黑板|hēi bǎn
whiteboard|白板|bái bǎn
school bell|校铃|xiào líng
desk drawer|课桌抽屉|kè zhuō chōu ti
book cover|书封面|shū fēng miàn
bookmark|书签|shū qiān
page|书页|shū yè
exercise book|练习本|liàn xí běn
globe|地球仪|dì qiú yí
school uniform|校服|xiào fú
classroom|教室|jiào shì
canteen|食堂|shí táng
school bus|校车|xiào chē
homework|家庭作业|jiā tíng zuò yè
lesson|课|kè
exam|考试|kǎo shì
school holiday|学校假期|xué xiào jià qī
recess|课间休息|kè jiān xiū xi
swing|秋千|qiū qiān
slide|滑梯|huá tī
seesaw|跷跷板|qiāo qiāo bǎn
climbing frame|攀爬架|pān pá jià
sandpit|沙坑|shā kēng
trampoline|蹦床|bèng chuáng
hula hoop|呼啦圈|hū la quān
treasure hunt|寻宝游戏|xún bǎo yóu xì
hopscotch|跳房子|tiào fáng zi
marble|弹珠|dàn zhū
yo-yo|悠悠球|yōu yōu qiú
spinning top|陀螺|tuó luó
building block|积木|jī mù
puppet|木偶|mù ǒu
water pistol|水枪|shuǐ qiāng
bubble wand|泡泡棒|pào pào bàng
balloon|气球|qì qiú
party hat|派对帽|pài duì mào
party blower|派对吹龙|pài duì chuī lóng
confetti|彩纸屑|cǎi zhǐ xiè
birthday candle|生日蜡烛|shēng rì là zhú
greeting card|贺卡|hè kǎ
wrapping paper|包装纸|bāo zhuāng zhǐ
gift box|礼盒|lǐ hé
birthday wish|生日愿望|shēng rì yuàn wàng
firework|烟花|yān huā
sparkler|仙女棒|xiān nǚ bàng
lantern|灯笼|dēng long
paper fan|纸扇|zhǐ shàn
red envelope|红包|hóng bāo
kitten|小猫|xiǎo māo
puppy|小狗|xiǎo gǒu
calf|小牛|xiǎo niú
foal|小马驹|xiǎo mǎ jū
piglet|小猪|xiǎo zhū
duckling|小鸭|xiǎo yā
chick|小鸡|xiǎo jī
baby sheep|小羊羔|xiǎo yáng gāo
gosling|小鹅|xiǎo é
tadpole|蝌蚪|kē dǒu
paw|爪子|zhuǎ zi
tail|尾巴|wěi ba
wing|翅膀|chì bǎng
feather|羽毛|yǔ máo
beak|鸟喙|niǎo huì
horn|角|jiǎo
hoof|蹄子|tí zi
fur|毛皮|máo pí
fin|鱼鳍|yú qí
fish scale|鱼鳞|yú lín
nest|鸟窝|niǎo wō
eggshell|蛋壳|dàn ké
beehive|蜂巢|fēng cháo
spider web|蜘蛛网|zhī zhū wǎng
kennel|狗窝|gǒu wō
fish tank|鱼缸|yú gāng
birdcage|鸟笼|niǎo lóng
leash|牵引绳|qiān yǐn shéng
pet collar|宠物项圈|chǒng wù xiàng quān
pet food|宠物粮|chǒng wù liáng
bat|蝙蝠|biān fú
otter|水獭|shuǐ tǎ
raccoon|浣熊|huàn xióng
badger|獾|huān
skunk|臭鼬|chòu yòu
porcupine|豪猪|háo zhū
mole|鼹鼠|yǎn shǔ
beaver|河狸|hé lí
chipmunk|花栗鼠|huā lì shǔ
guinea pig|豚鼠|tún shǔ
flamingo|火烈鸟|huǒ liè niǎo
ostrich|鸵鸟|tuó niǎo
pelican|鹈鹕|tí hú
puffin|海鹦|hǎi yīng
kingfisher|翠鸟|cuì niǎo
rooster|公鸡|gōng jī
hen|母鸡|mǔ jī
quail|鹌鹑|ān chún
magpie|喜鹊|xǐ què
robin|知更鸟|zhī gēng niǎo
jellyfish|水母|shuǐ mǔ
starfish|海星|hǎi xīng
seahorse|海马|hǎi mǎ
goldfish|金鱼|jīn yú
eel|鳗鱼|mán yú
stingray|魟鱼|hóng yú
clownfish|小丑鱼|xiǎo chǒu yú
swordfish|剑鱼|jiàn yú
flying fish|飞鱼|fēi yú
hermit crab|寄居蟹|jì jū xiè
grasshopper|蚱蜢|zhà měng
cricket insect|蟋蟀|xī shuài
firefly|萤火虫|yíng huǒ chóng
praying mantis|螳螂|táng láng
cicada|蝉|chán
wasp|黄蜂|huáng fēng
termite|白蚁|bái yǐ
centipede|蜈蚣|wú gōng
scorpion|蝎子|xiē zi
silkworm|蚕|cán
cactus|仙人掌|xiān rén zhǎng
pine tree|松树|sōng shù
willow|柳树|liǔ shù
maple tree|枫树|fēng shù
palm tree|棕榈树|zōng lǘ shù
oak tree|橡树|xiàng shù
apple tree|苹果树|píng guǒ shù
cherry blossom|樱花|yīng huā
dandelion|蒲公英|pú gōng yīng
daisy|雏菊|chú jú
pine cone|松果|sōng guǒ
acorn|橡子|xiàng zi
fallen leaf|落叶|luò yè
tree stump|树桩|shù zhuāng
log|原木|yuán mù
firewood|柴火|chái huo
hay|干草|gān cǎo
straw|稻草|dào cǎo
flowerpot|花盆|huā pén
watering can|浇水壶|jiāo shuǐ hú
sunrise|日出|rì chū
sunset|日落|rì luò
sunshine|阳光|yáng guāng
moonlight|月光|yuè guāng
shadow|影子|yǐng zi
raindrop|雨滴|yǔ dī
snowflake|雪花|xuě huā
icicle|冰柱|bīng zhù
puddle|水坑|shuǐ kēng
frost|霜|shuāng
thunder|雷声|léi shēng
breeze|微风|wēi fēng
storm|暴风雨|bào fēng yǔ
hail|冰雹|bīng báo
snowstorm|暴风雪|bào fēng xuě
rainy day|雨天|yǔ tiān
sunny day|晴天|qíng tiān
cloudy day|阴天|yīn tiān
weather forecast|天气预报|tiān qì yù bào
thermometer|温度计|wēn dù jì
sky|天空|tiān kōng
horizon|地平线|dì píng xiàn
cave|山洞|shān dòng
beach sand|海沙|hǎi shā
seashell|贝壳|bèi ké
pebble|鹅卵石|é luǎn shí
rock pool|潮池|cháo chí
wave|海浪|hǎi làng
shore|岸边|àn biān
hilltop|山顶|shān dǐng
uncle|叔叔|shū shu
aunt|阿姨|ā yí
cousin|表亲|biǎo qīn
niece|侄女|zhí nǚ
nephew|侄子|zhí zi
husband|丈夫|zhàng fu
wife|妻子|qī zi
son|儿子|ér zi
daughter|女儿|nǚ ér
twins|双胞胎|shuāng bāo tāi
hungry|饿的|è de
thirsty|渴的|kě de
tired|累的|lèi de
sleepy|困的|kùn de
bored|无聊的|wú liáo de
surprised|惊讶的|jīng yà de
proud|自豪的|zì háo de
shy|害羞的|hài xiū de
lonely|孤独的|gū dú de
nervous|紧张的|jǐn zhāng de
`,
 medium: `
paramedic|急救员|jí jiù yuán
pharmacist|药剂师|yào jì shī
physiotherapist|物理治疗师|wù lǐ zhì liáo shī
optician|验光师|yàn guāng shī
midwife|助产士|zhù chǎn shì
radiographer|放射技师|fàng shè jì shī
anaesthetist|麻醉师|má zuì shī
nutritionist|营养师|yíng yǎng shī
psychologist|心理学家|xīn lǐ xué jiā
speech therapist|言语治疗师|yán yǔ zhì liáo shī
plumber|水管工|shuǐ guǎn gōng
electrician|电工|diàn gōng
carpenter|木匠|mù jiàng
bricklayer|砌砖工|qì zhuān gōng
roofer|屋顶工|wū dǐng gōng
welder|焊工|hàn gōng
locksmith|锁匠|suǒ jiàng
mechanic|机修工|jī xiū gōng
window cleaner|擦窗工|cā chuāng gōng
chimney sweep|烟囱清扫工|yān cōng qīng sǎo gōng
baker|面包师|miàn bāo shī
butcher|肉贩|ròu fàn
fishmonger|鱼贩|yú fàn
greengrocer|蔬果商|shū guǒ shāng
florist|花店店员|huā diàn diàn yuán
tailor|裁缝|cái feng
cobbler|修鞋匠|xiū xié jiàng
jeweller|珠宝商|zhū bǎo shāng
watchmaker|钟表匠|zhōng biǎo jiàng
potter|陶工|táo gōng
librarian|图书管理员|tú shū guǎn lǐ yuán
archivist|档案管理员|dàng àn guǎn lǐ yuán
curator|策展人|cè zhǎn rén
translator|翻译者|fān yì zhě
interpreter|口译员|kǒu yì yuán
proofreader|校对员|jiào duì yuán
illustrator|插画师|chā huà shī
cartoonist|漫画家|màn huà jiā
animator|动画师|dòng huà shī
choreographer|编舞师|biān wǔ shī
auctioneer|拍卖师|pāi mài shī
estate agent|房产中介|fáng chǎn zhōng jiè
insurance agent|保险代理人|bǎo xiǎn dài lǐ rén
receptionist|接待员|jiē dài yuán
secretary|秘书|mì shū
recruiter|招聘专员|zhāo pìn zhuān yuán
event planner|活动策划师|huó dòng cè huà shī
publicist|宣传员|xuān chuán yuán
consultant|顾问|gù wèn
entrepreneur|创业者|chuàng yè zhě
lifeguard|救生员|jiù shēng yuán
park ranger|公园巡护员|gōng yuán xún hù yuán
zookeeper|动物饲养员|dòng wù sì yǎng yuán
marine biologist|海洋生物学家|hǎi yáng shēng wù xué jiā
beekeeper|养蜂人|yǎng fēng rén
shepherd|牧羊人|mù yáng rén
farrier|马蹄铁匠|mǎ tí tiě jiàng
dog trainer|训犬师|xùn quǎn shī
wildlife photographer|野生动物摄影师|yě shēng dòng wù shè yǐng shī
judge|法官|fǎ guān
lawyer|律师|lǜ shī
prosecutor|检察官|jiǎn chá guān
court clerk|法庭书记员|fǎ tíng shū jì yuán
prison officer|狱警|yù jǐng
customs officer|海关关员|hǎi guān guān yuán
border guard|边防卫士|biān fáng wèi shì
forensic scientist|法医科学家|fǎ yī kē xué jiā
private investigator|私家侦探|sī jiā zhēn tàn
astronaut|宇航员|yǔ háng yuán
astronomer|天文学家|tiān wén xué jiā
meteorologist|气象学家|qì xiàng xué jiā
geologist|地质学家|dì zhì xué jiā
surveyor|测量员|cè liáng yuán
cartographer|制图师|zhì tú shī
urban planner|城市规划师|chéng shì guī huà shī
air traffic controller|空中交通管制员|kōng zhōng jiāo tōng guǎn zhì yuán
train conductor|列车长|liè chē zhǎng
ship captain|船长|chuán zhǎng
scriptwriter|编剧|biān jù
stunt performer|特技演员|tè jì yǎn yuán
stage manager|舞台监督|wǔ tái jiān dū
costume designer|服装设计师|fú zhuāng shè jì shī
makeup artist|化妆师|huà zhuāng shī
sound engineer|音响师|yīn xiǎng shī
lighting technician|灯光师|dēng guāng shī
cinematographer|电影摄影师|diàn yǐng shè yǐng shī
casting director|选角导演|xuǎn jué dǎo yǎn
film critic|影评人|yǐng píng rén
ventriloquist|腹语表演者|fù yǔ biǎo yǎn zhě
magician|魔术师|mó shù shī
juggler|杂耍演员|zá shuǎ yǎn yuán
acrobat|杂技演员|zá jì yǎn yuán
tightrope walker|走钢丝者|zǒu gāng sī zhě
mime artist|默剧演员|mò jù yǎn yuán
comedian|喜剧演员|xǐ jù yǎn yuán
opera singer|歌剧演员|gē jù yǎn yuán
puppeteer|木偶戏演员|mù ǒu xì yǎn yuán
storyteller|讲故事的人|jiǎng gù shi de rén
artichoke|洋蓟|yáng jì
asparagus|芦笋|lú sǔn
Brussels sprout|抱子甘蓝|bào zǐ gān lán
cauliflower|花椰菜|huā yē cài
fennel|茴香|huí xiāng
kohlrabi|苤蓝|piě lan
parsnip|欧防风|ōu fáng fēng
watercress|西洋菜|xī yáng cài
endive|苦苣|kǔ jù
bok choy|小白菜|xiǎo bái cài
Chinese chives|韭菜|jiǔ cài
winter melon|冬瓜|dōng guā
bitter melon|苦瓜|kǔ guā
sponge gourd|丝瓜|sī guā
water chestnut|荸荠|bí jì
bamboo shoot|竹笋|zhú sǔn
snow pea|荷兰豆|hé lán dòu
edamame|毛豆|máo dòu
mustard greens|芥菜|jiè cài
shiitake mushroom|香菇|xiāng gū
enoki mushroom|金针菇|jīn zhēn gū
oyster mushroom|平菇|píng gū
wood ear mushroom|木耳|mù ěr
porcini|牛肝菌|niú gān jùn
chanterelle|鸡油菌|jī yóu jùn
truffle|松露|sōng lù
morel|羊肚菌|yáng dǔ jùn
king oyster mushroom|杏鲍菇|xìng bào gū
shimeji mushroom|蟹味菇|xiè wèi gū
quinoa|藜麦|lí mài
couscous|古斯米|gǔ sī mǐ
polenta|玉米糊|yù mǐ hú
rye|黑麦|hēi mài
sorghum|高粱|gāo liáng
glutinous rice|糯米|nuò mǐ
wild rice|菰米|gū mǐ
brown rice|糙米|cāo mǐ
semolina|粗粒小麦粉|cū lì xiǎo mài fěn
tapioca|木薯淀粉|mù shǔ diàn fěn
black bean|黑豆|hēi dòu
broad bean|蚕豆|cán dòu
soybean|黄豆|huáng dòu
adzuki bean|红豆|hóng dòu
split pea|豌豆瓣|wān dòu bàn
black-eyed pea|眉豆|méi dòu
butter bean|利马豆|lì mǎ dòu
tempeh|天贝|tiān bèi
tofu skin|豆腐皮|dòu fǔ pí
fermented bean curd|腐乳|fǔ rǔ
sardine|沙丁鱼|shā dīng yú
anchovy|凤尾鱼|fèng wěi yú
mackerel|鲭鱼|qīng yú
herring|鲱鱼|fēi yú
trout|鳟鱼|zūn yú
halibut|大比目鱼|dà bǐ mù yú
haddock|黑线鳕|hēi xiàn xuě
carp|鲤鱼|lǐ yú
catfish|鲶鱼|nián yú
tilapia|罗非鱼|luó fēi yú
sea cucumber|海参|hǎi shēn
abalone|鲍鱼|bào yú
sea urchin|海胆|hǎi dǎn
razor clam|蛏子|chēng zi
whelk|海螺|hǎi luó
cockle|鸟蛤|niǎo gé
king crab|帝王蟹|dì wáng xiè
mantis shrimp|皮皮虾|pí pí xiā
caviar|鱼子酱|yú zǐ jiàng
fish roe|鱼卵|yú luǎn
cardamom|小豆蔻|xiǎo dòu kòu
nutmeg|肉豆蔻|ròu dòu kòu
saffron|藏红花|zàng hóng huā
turmeric|姜黄|jiāng huáng
paprika|红椒粉|hóng jiāo fěn
bay leaf|月桂叶|yuè guì yè
oregano|牛至|niú zhì
sage herb|鼠尾草|shǔ wěi cǎo
dill|莳萝|shí luó
tarragon|龙蒿|lóng hāo
sesame paste|芝麻酱|zhī ma jiàng
oyster sauce|蚝油|háo yóu
fish sauce|鱼露|yú lù
hoisin sauce|海鲜酱|hǎi xiān jiàng
chilli bean paste|豆瓣酱|dòu bàn jiàng
shrimp paste|虾酱|xiā jiàng
pesto|青酱|qīng jiàng
hummus|鹰嘴豆泥|yīng zuǐ dòu ní
wasabi|山葵酱|shān kuí jiàng
sourdough|酸种面包|suān zhǒng miàn bāo
focaccia|佛卡夏面包|fó kǎ xià miàn bāo
ciabatta|恰巴塔面包|qià bā tǎ miàn bāo
brioche|布里欧面包|bù lǐ ōu miàn bāo
pita bread|皮塔饼|pí tǎ bǐng
naan|印度烤饼|yìn dù kǎo bǐng
chapati|印度薄饼|yìn dù báo bǐng
cornbread|玉米面包|yù mǐ miàn bāo
crumpet|英式松饼|yīng shì sōng bǐng
scone|司康饼|sī kāng bǐng
baklava|巴克拉瓦酥饼|bā kè lā wǎ sū bǐng
tiramisu|提拉米苏|tí lā mǐ sū
panna cotta|意式奶冻|yì shì nǎi dòng
crème brûlée|焦糖布丁|jiāo táng bù dīng
churro|西班牙油条|xī bān yá yóu tiáo
cannoli|意式奶油卷|yì shì nǎi yóu juǎn
pavlova|帕夫洛娃蛋糕|pà fū luò wá dàn gāo
strudel|果馅酥卷|guǒ xiàn sū juǎn
shortbread|黄油酥饼|huáng yóu sū bǐng
brownie|布朗尼|bù lǎng ní
paella|西班牙海鲜饭|xī bān yá hǎi xiān fàn
risotto|意式烩饭|yì shì huì fàn
lasagne|千层面|qiān céng miàn
ravioli|意式馄饨|yì shì hún tun
gnocchi|意式土豆团|yì shì tǔ dòu tuán
spaghetti|意大利细面|yì dà lì xì miàn
penne|意大利通心粉|yì dà lì tōng xīn fěn
fusilli|螺旋意面|luó xuán yì miàn
carbonara|培根蛋酱意面|péi gēn dàn jiàng yì miàn
bolognese sauce|博洛尼亚肉酱|bó luò ní yà ròu jiàng
bibimbap|韩式拌饭|hán shì bàn fàn
kimchi|泡菜|pào cài
bulgogi|韩式烤牛肉|hán shì kǎo niú ròu
laksa|叻沙|lè shā
pho|越南河粉|yuè nán hé fěn
pad thai|泰式炒河粉|tài shì chǎo hé fěn
satay|沙爹串|shā diē chuàn
rendang|仁当牛肉|rén dāng niú ròu
nasi goreng|印尼炒饭|yìn ní chǎo fàn
congee with century egg|皮蛋粥|pí dàn zhōu
Peking duck pancake|烤鸭饼|kǎo yā bǐng
scallion pancake|葱油饼|cōng yóu bǐng
sesame ball|芝麻球|zhī ma qiú
turnip cake|萝卜糕|luó bo gāo
pineapple bun|菠萝包|bō luó bāo
barbecue pork bun|叉烧包|chā shāo bāo
soup dumpling|小笼包|xiǎo lóng bāo
pan-fried dumpling|锅贴|guō tiē
rice noodle roll|肠粉|cháng fěn
hand-pulled noodles|拉面|lā miàn
pickling|腌渍|yān zì
blanching|焯水|chāo shuǐ
braising|焖烧|mèn shāo
smoking food|烟熏食物|yān xūn shí wù
marinating|腌制入味|yān zhì rù wèi
kneading dough|揉面|róu miàn
proofing dough|醒面|xǐng miàn
caramelising|焦糖化|jiāo táng huà
flambéing|火焰烹调|huǒ yàn pēng tiáo
basting|淋汁|lín zhī
zesting|刨果皮|páo guǒ pí
deboning|剔骨|tī gǔ
filleting fish|给鱼去骨切片|gěi yú qù gǔ qiē piàn
trussing poultry|捆扎禽肉|kǔn zā qín ròu
tempering chocolate|巧克力调温|qiǎo kè lì tiáo wēn
whipping cream|打发奶油|dǎ fā nǎi yóu
folding batter|翻拌面糊|fān bàn miàn hú
caulking gun|填缝胶枪|tián fèng jiāo qiāng
spirit level|水平尺|shuǐ píng chǐ
tape measure|卷尺|juǎn chǐ
utility knife|美工刀|měi gōng dāo
chisel|凿子|záo zi
crowbar|撬棍|qiào gùn
clamp|夹钳|jiā qián
bench vice|台虎钳|tái hǔ qián
plane tool|刨子|bào zi
file tool|锉刀|cuò dāo
sandpaper|砂纸|shā zhǐ
paint roller|油漆滚筒|yóu qī gǔn tǒng
paint scraper|油漆刮刀|yóu qī guā dāo
putty knife|腻子刀|nì zi dāo
wallpaper|墙纸|qiáng zhǐ
grout|填缝料|tián fèng liào
sealant|密封胶|mì fēng jiāo
wood stain|木材着色剂|mù cái zhuó sè jì
varnish|清漆|qīng qī
primer paint|底漆|dǐ qī
soldering iron|电烙铁|diàn lào tiě
multimeter|万用表|wàn yòng biǎo
socket wrench|套筒扳手|tào tǒng bān shǒu
Allen key|内六角扳手|nèi liù jiǎo bān shǒu
torque wrench|扭矩扳手|niǔ jǔ bān shǒu
ratchet|棘轮|jí lún
hacksaw|钢锯|gāng jù
jigsaw tool|曲线锯|qū xiàn jù
angle grinder|角磨机|jiǎo mó jī
heat gun|热风枪|rè fēng qiāng
wheelbarrow|独轮手推车|dú lún shǒu tuī chē
spade|铁锹|tiě qiāo
rake|耙子|pá zi
hoe|锄头|chú tou
garden fork|园艺叉|yuán yì chā
trowel|小铲子|xiǎo chǎn zi
pruning shears|修枝剪|xiū zhī jiǎn
hedge trimmer|绿篱修剪机|lǜ lí xiū jiǎn jī
lawnmower|割草机|gē cǎo jī
leaf blower|吹叶机|chuī yè jī
greenhouse|温室|wēn shì
compost bin|堆肥箱|duī féi xiāng
raised garden bed|高架菜床|gāo jià cài chuáng
trellis|植物攀爬架|zhí wù pān pá jià
irrigation hose|灌溉软管|guàn gài ruǎn guǎn
sprinkler|洒水器|sǎ shuǐ qì
seed tray|育苗盘|yù miáo pán
mulch|覆盖物|fù gài wù
fertiliser|肥料|féi liào
crawl space|爬行空间|pá xíng kōng jiān
attic|阁楼|gé lóu
basement|地下室|dì xià shì
loft|顶层空间|dǐng céng kōng jiān
pantry|食品储藏室|shí pǐn chǔ cáng shì
utility room|家务间|jiā wù jiān
conservatory|玻璃暖房|bō li nuǎn fáng
porch|门廊|mén láng
patio|露台|lù tái
veranda|游廊|yóu láng
skylight|天窗|tiān chuāng
gutter|檐沟|yán gōu
downpipe|落水管|luò shuǐ guǎn
insulation|隔热层|gé rè céng
double glazing|双层玻璃|shuāng céng bō li
floorboard|地板条|dì bǎn tiáo
skirting board|踢脚线|tī jiǎo xiàn
door hinge|门铰链|mén jiǎo liàn
doorstop|门挡|mén dǎng
deadbolt|门闩锁|mén shuān suǒ
smoke detector|烟雾报警器|yān wù bào jǐng qì
fire extinguisher|灭火器|miè huǒ qì
fire blanket|灭火毯|miè huǒ tǎn
first-aid kit|急救箱|jí jiù xiāng
bandage|绷带|bēng dài
plaster cast|石膏固定|shí gāo gù dìng
crutch|拐杖|guǎi zhàng
wheelchair|轮椅|lún yǐ
stretcher|担架|dān jià
splint|夹板|jiā bǎn
stethoscope|听诊器|tīng zhěn qì
blood pressure cuff|血压袖带|xuè yā xiù dài
hearing aid|助听器|zhù tīng qì
contact lens|隐形眼镜|yǐn xíng yǎn jìng
dental brace|牙套|yá tào
denture|假牙|jiǎ yá
inhaler|吸入器|xī rù qì
syringe|注射器|zhù shè qì
eye drops|眼药水|yǎn yào shuǐ
ice pack|冰袋|bīng dài
sprained ankle|脚踝扭伤|jiǎo huái niǔ shāng
sunburn|晒伤|shài shāng
bruise|瘀青|yū qīng
blister|水泡|shuǐ pào
splinter|扎入皮肤的木刺|zhā rù pí fū de mù cì
nosebleed|流鼻血|liú bí xuè
hay fever|花粉症|huā fěn zhèng
motion sickness|晕动症|yùn dòng zhèng
sore throat|喉咙痛|hóu lóng tòng
treadmill|跑步机|pǎo bù jī
rowing machine|划船机|huá chuán jī
exercise bike|健身车|jiàn shēn chē
pull-up bar|单杠|dān gàng
balance beam|平衡木|píng héng mù
gymnastics rings|吊环|diào huán
pommel horse|鞍马|ān mǎ
parallel bars|双杠|shuāng gàng
vaulting table|跳马台|tiào mǎ tái
climbing wall|攀岩墙|pān yán qiáng
fencing|击剑|jī jiàn
archery|射箭|shè jiàn
triathlon|铁人三项|tiě rén sān xiàng
pentathlon|五项全能|wǔ xiàng quán néng
decathlon|十项全能|shí xiàng quán néng
steeplechase|障碍赛跑|zhàng ài sài pǎo
race walking|竞走|jìng zǒu
shot put|铅球|qiān qiú
discus throw|铁饼|tiě bǐng
javelin throw|标枪|biāo qiāng
hammer throw|链球|liàn qiú
curling|冰壶|bīng hú
ice hockey|冰球|bīng qiú
figure skating|花样滑冰|huā yàng huá bīng
speed skating|速度滑冰|sù dù huá bīng
ski jumping|跳台滑雪|tiào tái huá xuě
snowboarding|单板滑雪|dān bǎn huá xuě
bobsleigh|雪橇车运动|xuě qiāo chē yùn dòng
biathlon|冬季两项|dōng jì liǎng xiàng
snorkelling|浮潜|fú qián
water polo|水球|shuǐ qiú
synchronised swimming|花样游泳|huā yàng yóu yǒng
wakeboarding|尾波滑水|wěi bō huá shuǐ
water skiing|滑水|huá shuǐ
kitesurfing|风筝冲浪|fēng zheng chōng làng
white-water rafting|激流漂流|jī liú piāo liú
canyoning|峡谷探险|xiá gǔ tàn xiǎn
abseiling|绳降|shéng jiàng
bouldering|抱石攀岩|bào shí pān yán
rugby|橄榄球|gǎn lǎn qiú
lacrosse|长曲棍球|cháng qū gùn qiú
field hockey|曲棍球|qū gùn qiú
netball|无板篮球|wú bǎn lán qiú
handball|手球|shǒu qiú
dodgeball|躲避球|duǒ bì qiú
kickball|踢球游戏|tī qiú yóu xì
ultimate frisbee|极限飞盘|jí xiàn fēi pán
bowls|草地滚球|cǎo dì gǔn qiú
bocce|意式滚球|yì shì gǔn qiú
croquet|槌球|chuí qiú
snooker|斯诺克|sī nuò kè
billiards|台球|tái qiú
darts|飞镖|fēi biāo
bowling|保龄球|bǎo líng qiú
mini golf|迷你高尔夫|mí nǐ gāo ěr fū
disc golf|飞盘高尔夫|fēi pán gāo ěr fū
orienteering|定向越野|dìng xiàng yuè yě
geocaching|地理寻宝|dì lǐ xún bǎo
roller derby|轮滑阻拦赛|lún huá zǔ lán sài
bargaining|讨价还价|tǎo jià huán jià
window shopping|逛橱窗|guàng chú chuāng
price tag|价签|jià qiān
barcode|条形码|tiáo xíng mǎ
checkout counter|结账柜台|jié zhàng guì tái
fitting room|试衣间|shì yī jiān
clearance sale|清仓甩卖|qīng cāng shuǎi mài
outlet store|折扣店|zhé kòu diàn
flea market|跳蚤市场|tiào zǎo shì chǎng
car boot sale|后备箱集市|hòu bèi xiāng jí shì
layover|中途停留|zhōng tú tíng liú
connecting flight|转机航班|zhuǎn jī háng bān
departure lounge|候机室|hòu jī shì
arrival hall|到达大厅|dào dá dà tīng
baggage carousel|行李转盘|xíng li zhuàn pán
lost property office|失物招领处|shī wù zhāo lǐng chù
currency exchange|货币兑换|huò bì duì huàn
duty-free shop|免税店|miǎn shuì diàn
boarding gate|登机口|dēng jī kǒu
jet lag|时差反应|shí chā fǎn yìng
carry-on luggage|随身行李|suí shēn xíng li
checked baggage|托运行李|tuō yùn xíng li
excess baggage|超重行李|chāo zhòng xíng li
aisle seat|过道座位|guò dào zuò wèi
window seat|靠窗座位|kào chuāng zuò wèi
emergency exit|紧急出口|jǐn jí chū kǒu
life jacket|救生衣|jiù shēng yī
oxygen mask|氧气面罩|yǎng qì miàn zhào
seat pocket|座椅口袋|zuò yǐ kǒu dài
tray table|小桌板|xiǎo zhuō bǎn
passport control|护照检查|hù zhào jiǎn chá
security screening|安检|ān jiǎn
metal detector|金属探测器|jīn shǔ tàn cè qì
customs declaration|海关申报|hǎi guān shēn bào
arrival card|入境卡|rù jìng kǎ
visa application|签证申请|qiān zhèng shēn qǐng
travel insurance|旅行保险|lǚ xíng bǎo xiǎn
vaccination certificate|疫苗接种证明|yì miáo jiē zhòng zhèng míng
embassy|大使馆|dà shǐ guǎn
consulate|领事馆|lǐng shì guǎn
lighthouse|灯塔|dēng tǎ
windmill|风车磨坊|fēng chē mò fáng
watermill|水磨坊|shuǐ mò fáng
drawbridge|吊桥|diào qiáo
moat|护城河|hù chéng hé
castle|城堡|chéng bǎo
fortress|要塞|yào sài
watchtower|瞭望塔|liào wàng tǎ
pagoda|宝塔|bǎo tǎ
temple|寺庙|sì miào
monastery|修道院|xiū dào yuàn
cathedral|大教堂|dà jiào táng
mosque|清真寺|qīng zhēn sì
synagogue|犹太教堂|yóu tài jiào táng
shrine|神龛|shén kān
mausoleum|陵墓|líng mù
amphitheatre|露天剧场|lù tiān jù chǎng
colosseum|斗兽场|dòu shòu chǎng
aqueduct|引水渠|yǐn shuǐ qú
archway|拱门|gǒng mén
stalactite|钟乳石|zhōng rǔ shí
stalagmite|石笋|shí sǔn
geyser|间歇泉|jiàn xiē quán
hot spring|温泉|wēn quán
glacier|冰川|bīng chuān
iceberg|冰山|bīng shān
fjord|峡湾|xiá wān
lagoon|潟湖|xì hú
estuary|河口|hé kǒu
delta|三角洲|sān jiǎo zhōu
mangrove|红树林|hóng shù lín
coral reef|珊瑚礁|shān hú jiāo
rainforest|热带雨林|rè dài yǔ lín
savanna|稀树草原|xī shù cǎo yuán
tundra|苔原|tái yuán
wetland|湿地|shī dì
marsh|沼泽|zhǎo zé
peat bog|泥炭沼泽|ní tàn zhǎo zé
salt flat|盐滩|yán tān
oasis|绿洲|lǜ zhōu
avalanche|雪崩|xuě bēng
landslide|山体滑坡|shān tǐ huá pō
sinkhole|天坑|tiān kēng
drought|干旱|gān hàn
flood|洪水|hóng shuǐ
tsunami|海啸|hǎi xiào
tornado|龙卷风|lóng juǎn fēng
typhoon|台风|tái fēng
dust storm|沙尘暴|shā chén bào
heatwave|热浪|rè làng
`,
 hard: `
serendipity|机缘巧合|jī yuán qiǎo hé
schadenfreude|幸灾乐祸|xìng zāi lè huò
wistfulness|惆怅|chóu chàng
ennui|倦怠|juàn dài
trepidation|惶恐|huáng kǒng
exasperation|恼怒|nǎo nù
disillusionment|幻灭|huàn miè
vindication|昭雪|zhāo xuě
vulnerability|脆弱性|cuì ruò xìng
insecurity|不安全感|bù ān quán gǎn
self-awareness|自我意识|zì wǒ yì shí
introspection|内省|nèi xǐng
metacognition|元认知|yuán rèn zhī
self-efficacy|自我效能感|zì wǒ xiào néng gǎn
self-esteem|自尊|zì zūn
self-actualisation|自我实现|zì wǒ shí xiàn
identity crisis|身份危机|shēn fèn wēi jī
impostor syndrome|冒名顶替综合征|mào míng dǐng tì zōng hé zhēng
perfectionism|完美主义|wán měi zhǔ yì
procrastination|拖延|tuō yán
learned helplessness|习得性无助|xí dé xìng wú zhù
emotional regulation|情绪调节|qíng xù tiáo jié
attachment theory|依恋理论|yī liàn lǐ lùn
separation anxiety|分离焦虑|fēn lí jiāo lǜ
emotional contagion|情绪感染|qíng xù gǎn rǎn
compassion fatigue|同情疲劳|tóng qíng pí láo
burnout|职业倦怠|zhí yè juàn dài
rumination|反刍思维|fǎn chú sī wéi
hypervigilance|过度警觉|guò dù jǐng jué
dissociation|解离|jiě lí
availability heuristic|可得性启发法|kě dé xìng qǐ fā fǎ
representativeness heuristic|代表性启发法|dài biǎo xìng qǐ fā fǎ
loss aversion|损失厌恶|sǔn shī yàn wù
endowment effect|禀赋效应|bǐng fù xiào yìng
framing effect|框架效应|kuàng jià xiào yìng
Dunning–Kruger effect|邓宁克鲁格效应|dèng níng kè lǔ gé xiào yìng
optimism bias|乐观偏差|lè guān piān chā
negativity bias|负面偏差|fù miàn piān chā
status quo bias|现状偏差|xiàn zhuàng piān chā
selection bias|选择偏差|xuǎn zé piān chā
sampling bias|抽样偏差|chōu yàng piān chā
publication bias|发表偏差|fā biǎo piān chā
observer effect|观察者效应|guān chá zhě xiào yìng
placebo effect|安慰剂效应|ān wèi jì xiào yìng
nocebo effect|反安慰剂效应|fǎn ān wèi jì xiào yìng
expectancy effect|期望效应|qī wàng xiào yìng
false consensus effect|虚假共识效应|xū jiǎ gòng shí xiào yìng
bystander effect|旁观者效应|páng guān zhě xiào yìng
diffusion of responsibility|责任分散|zé rèn fēn sàn
social loafing|社会惰化|shè huì duò huà
deindividuation|去个体化|qù gè tǐ huà
ingroup favouritism|内群体偏爱|nèi qún tǐ piān ài
outgroup homogeneity|外群体同质性|wài qún tǐ tóng zhì xìng
fundamental attribution error|基本归因错误|jī běn guī yīn cuò wù
self-serving bias|自利偏差|zì lì piān chā
just-world hypothesis|公正世界假说|gōng zhèng shì jiè jiǎ shuō
moral licensing|道德许可|dào dé xǔ kě
catharsis|宣泄|xuān xiè
transference|移情|yí qíng
countertransference|反移情|fǎn yí qíng
reaction formation|反向形成|fǎn xiàng xíng chéng
avoidance coping|回避应对|huí bì yìng duì
exposure therapy|暴露疗法|bào lù liáo fǎ
systematic desensitisation|系统脱敏|xì tǒng tuō mǐn
neuroplasticity|神经可塑性|shén jīng kě sù xìng
neurotransmitter|神经递质|shén jīng dì zhì
synapse|突触|tū chù
myelination|髓鞘形成|suǐ qiào xíng chéng
action potential|动作电位|dòng zuò diàn wèi
circadian rhythm|昼夜节律|zhòu yè jié lǜ
homeostasis|稳态|wěn tài
proprioception|本体感觉|běn tǐ gǎn jué
interoception|内感受|nèi gǎn shòu
synesthesia|联觉|lián jué
phenomenology|现象学|xiàn xiàng xué
hermeneutics|诠释学|quán shì xué
structuralism|结构主义|jié gòu zhǔ yì
poststructuralism|后结构主义|hòu jié gòu zhǔ yì
pragmatism|实用主义|shí yòng zhǔ yì
positivism|实证主义|shí zhèng zhǔ yì
falsifiability|可证伪性|kě zhèng wěi xìng
fallibilism|可错论|kě cuò lùn
instrumentalism|工具主义|gōng jù zhǔ yì
solipsism|唯我论|wéi wǒ lùn
panpsychism|泛心论|fàn xīn lùn
emergentism|涌现论|yǒng xiàn lùn
essentialism|本质主义|běn zhì zhǔ yì
nominalism|唯名论|wéi míng lùn
conceptualism|概念论|gài niàn lùn
foundationalism|基础主义|jī chǔ zhǔ yì
coherentism|融贯论|róng guàn lùn
infinitism|无限论|wú xiàn lùn
internalism|内在主义|nèi zài zhǔ yì
externalism|外在主义|wài zài zhǔ yì
moral relativism|道德相对主义|dào dé xiāng duì zhǔ yì
moral realism|道德实在论|dào dé shí zài lùn
ethical egoism|伦理利己主义|lún lǐ lì jǐ zhǔ yì
care ethics|关怀伦理|guān huái lún lǐ
contractualism|契约主义|qì yuē zhǔ yì
distributive justice|分配正义|fēn pèi zhèng yì
retributive justice|报应正义|bào yìng zhèng yì
restorative justice|恢复性正义|huī fù xìng zhèng yì
procedural justice|程序正义|chéng xù zhèng yì
intergenerational justice|代际正义|dài jì zhèng yì
categorical imperative|绝对命令|jué duì mìng lìng
social contract|社会契约|shè huì qì yuē
veil of ignorance|无知之幕|wú zhī zhī mù
trolley problem|电车难题|diàn chē nán tí
prisoner’s dilemma|囚徒困境|qiú tú kùn jìng
ship of Theseus|忒修斯之船|tè xiū sī zhī chuán
brain in a vat|缸中之脑|gāng zhōng zhī nǎo
Chinese room argument|中文房间论证|zhōng wén fáng jiān lùn zhèng
Gettier problem|盖梯尔问题|gài tī ěr wèn tí
is–ought problem|是应当问题|shì yīng dāng wèn tí
Occam’s razor|奥卡姆剃刀|ào kǎ mǔ tì dāo
burden of proof|举证责任|jǔ zhèng zé rèn
principle of charity|宽容原则|kuān róng yuán zé
reductio ad absurdum|归谬法|guī miù fǎ
modus ponens|肯定前件式|kěn dìng qián jiàn shì
modus tollens|否定后件式|fǒu dìng hòu jiàn shì
syllogism|三段论|sān duàn lùn
tautology|重言式|chóng yán shì
logical equivalence|逻辑等价|luó ji děng jià
counterexample|反例|fǎn lì
ad hominem|人身攻击|rén shēn gōng jī
appeal to authority|诉诸权威|sù zhū quán wēi
appeal to ignorance|诉诸无知|sù zhū wú zhī
appeal to emotion|诉诸情感|sù zhū qíng gǎn
bandwagon fallacy|从众谬误|cóng zhòng miù wù
genetic fallacy|起源谬误|qǐ yuán miù wù
composition fallacy|合成谬误|hé chéng miù wù
division fallacy|分割谬误|fēn gē miù wù
equivocation|偷换概念|tōu huàn gài niàn
special pleading|特殊辩护|tè shū biàn hù
red herring|转移话题|zhuǎn yí huà tí
moving the goalposts|移动门槛|yí dòng mén kǎn
cherry-picking evidence|选择性取证|xuǎn zé xìng qǔ zhèng
loaded question|诱导性问题|yòu dǎo xìng wèn tí
affirming the consequent|肯定后件|kěn dìng hòu jiàn
denying the antecedent|否定前件|fǒu dìng qián jiàn
false cause|虚假因果|xū jiǎ yīn guǒ
hasty generalisation|草率概括|cǎo shuài gài kuò
appeal to tradition|诉诸传统|sù zhū chuán tǒng
constitutionalism|宪政主义|xiàn zhèng zhǔ yì
separation of powers|权力分立|quán lì fēn lì
checks and balances|制衡|zhì héng
rule of law|法治|fǎ zhì
judicial review|司法审查|sī fǎ shěn chá
due process|正当程序|zhèng dàng chéng xù
presumption of innocence|无罪推定|wú zuì tuī dìng
habeas corpus|人身保护令|rén shēn bǎo hù lìng
double jeopardy|一事不再理|yī shì bù zài lǐ
statute of limitations|诉讼时效|sù sòng shí xiào
proportional representation|比例代表制|bǐ lì dài biǎo zhì
first-past-the-post|相对多数制|xiāng duì duō shù zhì
ranked-choice voting|排序选择投票|pái xù xuǎn zé tóu piào
gerrymandering|选区操纵|xuǎn qū cāo zòng
filibuster|冗长辩论阻挠|rǒng cháng biàn lùn zǔ náo
quorum|法定人数|fǎ dìng rén shù
veto|否决权|fǒu jué quán
impeachment|弹劾|tán hé
coalition government|联合政府|lián hé zhèng fǔ
vote of no confidence|不信任投票|bù xìn rèn tóu piào
populism|民粹主义|mín cuì zhǔ yì
nationalism|民族主义|mín zú zhǔ yì
cosmopolitanism|世界主义|shì jiè zhǔ yì
multilateralism|多边主义|duō biān zhǔ yì
unilateralism|单边主义|dān biān zhǔ yì
isolationism|孤立主义|gū lì zhǔ yì
interventionism|干预主义|gān yù zhǔ yì
non-alignment|不结盟|bù jié méng
soft power|软实力|ruǎn shí lì
balance of power|均势|jūn shì
civil society|公民社会|gōng mín shè huì
grassroots movement|草根运动|cǎo gēn yùn dòng
civil disobedience|公民不服从|gōng mín bù fú cóng
direct action|直接行动|zhí jiē xíng dòng
political mobilisation|政治动员|zhèng zhì dòng yuán
agenda setting|议程设置|yì chéng shè zhì
public deliberation|公共审议|gōng gòng shěn yì
participatory budgeting|参与式预算|cān yù shì yù suàn
transparency|透明度|tòu míng dù
whistleblowing|揭弊|jiē bì
patronage|政治庇护|zhèng zhì bì hù
clientelism|侍从主义|shì cóng zhǔ yì
nepotism|裙带关系|qún dài guān xì
cronyism|任人唯亲|rèn rén wéi qīn
rent-seeking|寻租|xún zū
regulatory capture|监管俘获|jiān guǎn fú huò
state capture|国家俘获|guó jiā fú huò
kleptocracy|盗贼统治|dào zéi tǒng zhì
plutocracy|财阀统治|cái fá tǒng zhì
gerontocracy|老人政治|lǎo rén zhèng zhì
social stratification|社会分层|shè huì fēn céng
social mobility|社会流动|shè huì liú dòng
social capital|社会资本|shè huì zī běn
cultural capital|文化资本|wén huà zī běn
symbolic capital|符号资本|fú hào zī běn
habitus|惯习|guàn xí
anomie|失范|shī fàn
alienation|异化|yì huà
intersectionality|交叉性|jiāo chā xìng
positionality|位置性|wèi zhì xìng
gentrification|绅士化|shēn shì huà
suburbanisation|郊区化|jiāo qū huà
urban sprawl|城市蔓延|chéng shì màn yán
spatial inequality|空间不平等|kōng jiān bù píng děng
residential segregation|居住隔离|jū zhù gé lí
demographic transition|人口转变|rén kǒu zhuǎn biàn
population ageing|人口老龄化|rén kǒu lǎo líng huà
dependency ratio|抚养比|fǔ yǎng bǐ
brain drain|人才外流|rén cái wài liú
diaspora|离散群体|lí sàn qún tǐ
cultural diffusion|文化扩散|wén huà kuò sàn
acculturation|文化适应|wén huà shì yìng
syncretism|文化融合|wén huà róng hé
ethnocentrism|民族中心主义|mín zú zhōng xīn zhǔ yì
cultural relativism|文化相对主义|wén huà xiāng duì zhǔ yì
orientalism|东方主义|dōng fāng zhǔ yì
othering|他者化|tā zhě huà
commodification|商品化|shāng pǐn huà
reification|物化|wù huà
hegemony|霸权|bà quán
supply shock|供给冲击|gōng jǐ chōng jī
demand shock|需求冲击|xū qiú chōng jī
stagflation|滞胀|zhì zhàng
disinflation|通胀放缓|tōng zhàng fàng huǎn
hyperinflation|恶性通货膨胀|è xìng tōng huò péng zhàng
deflationary spiral|通缩螺旋|tōng suō luó xuán
liquidity trap|流动性陷阱|liú dòng xìng xiàn jǐng
debt overhang|债务积压|zhài wù jī yā
balance-sheet recession|资产负债表衰退|zī chǎn fù zhài biǎo shuāi tuì
output gap|产出缺口|chǎn chū quē kǒu
moral hazard|道德风险|dào dé fēng xiǎn
adverse selection|逆向选择|nì xiàng xuǎn zé
information asymmetry|信息不对称|xìn xī bù duì chēng
principal–agent problem|委托代理问题|wěi tuō dài lǐ wèn tí
signalling|信号传递|xìn hào chuán dì
screening mechanism|筛选机制|shāi xuǎn jī zhì
transaction cost|交易成本|jiāo yì chéng běn
search cost|搜寻成本|sōu xún chéng běn
switching cost|转换成本|zhuǎn huàn chéng běn
network effect|网络效应|wǎng luò xiào yìng
price discrimination|价格歧视|jià gé qí shì
predatory pricing|掠夺性定价|lüè duó xìng dìng jià
price ceiling|价格上限|jià gé shàng xiàn
price floor|价格下限|jià gé xià xiàn
deadweight loss|无谓损失|wú wèi sǔn shī
consumer surplus|消费者剩余|xiāo fèi zhě shèng yú
producer surplus|生产者剩余|shēng chǎn zhě shèng yú
market clearing|市场出清|shì chǎng chū qīng
price discovery|价格发现|jià gé fā xiàn
market failure|市场失灵|shì chǎng shī líng
mixed strategy|混合策略|hùn hé cè lüè
dominant strategy|占优策略|zhàn yōu cè lüè
allocative efficiency|配置效率|pèi zhì xiào lǜ
zero-sum game|零和博弈|líng hé bó yì
positive-sum game|正和博弈|zhèng hé bó yì
coordination game|协调博弈|xié tiáo bó yì
ultimatum game|最后通牒博弈|zuì hòu tōng dié bó yì
credible commitment|可信承诺|kě xìn chéng nuò
backward induction|逆向归纳|nì xiàng guī nà
mechanism design|机制设计|jī zhì shè jì
compound interest|复利|fù lì
discount rate|贴现率|tiē xiàn lǜ
net present value|净现值|jìng xiàn zhí
internal rate of return|内部收益率|nèi bù shōu yì lǜ
yield curve|收益率曲线|shōu yì lǜ qū xiàn
credit spread|信用利差|xìn yòng lì chā
risk premium|风险溢价|fēng xiǎn yì jià
duration risk|久期风险|jiǔ qī fēng xiǎn
counterparty risk|交易对手风险|jiāo yì duì shǒu fēng xiǎn
systemic risk|系统性风险|xì tǒng xìng fēng xiǎn
securitisation|证券化|zhèng quàn huà
collateral|抵押品|dǐ yā pǐn
margin call|追加保证金通知|zhuī jiā bǎo zhèng jīn tōng zhī
short selling|卖空|mài kōng
market maker|做市商|zuò shì shāng
bid–ask spread|买卖价差|mǎi mài jià chā
order book|订单簿|dìng dān bù
limit order|限价单|xiàn jià dān
stop-loss order|止损单|zhǐ sǔn dān
circuit breaker|熔断机制|róng duàn jī zhì
venture capital|风险投资|fēng xiǎn tóu zī
private equity|私募股权|sī mù gǔ quán
initial public offering|首次公开募股|shǒu cì gōng kāi mù gǔ
leveraged buyout|杠杆收购|gàng gǎn shōu gòu
hostile takeover|敌意收购|dí yì shōu gòu
poison pill|毒丸计划|dú wán jì huà
share buyback|股份回购|gǔ fèn huí gòu
stock split|股票拆分|gǔ piào chāi fēn
dividend yield|股息率|gǔ xī lǜ
earnings per share|每股收益|měi gǔ shōu yì
probability distribution|概率分布|gài lǜ fēn bù
normal distribution|正态分布|zhèng tài fēn bù
binomial distribution|二项分布|èr xiàng fēn bù
Poisson distribution|泊松分布|bó sōng fēn bù
exponential distribution|指数分布|zhǐ shù fēn bù
uniform distribution|均匀分布|jūn yún fēn bù
power law|幂律|mì lǜ
heavy tail|重尾|zhòng wěi
skewness|偏度|piān dù
kurtosis|峰度|fēng dù
confidence interval|置信区间|zhì xìn qū jiān
credible interval|可信区间|kě xìn qū jiān
statistical significance|统计显著性|tǒng jì xiǎn zhù xìng
effect size|效应量|xiào yìng liàng
statistical power|统计功效|tǒng jì gōng xiào
null hypothesis|零假设|líng jiǎ shè
alternative hypothesis|备择假设|bèi zé jiǎ shè
type I error|第一类错误|dì yī lèi cuò wù
type II error|第二类错误|dì èr lèi cuò wù
multiple testing|多重检验|duō chóng jiǎn yàn
Bayesian inference|贝叶斯推断|bèi yè sī tuī duàn
prior probability|先验概率|xiān yàn gài lǜ
posterior probability|后验概率|hòu yàn gài lǜ
likelihood|似然|sì rán
maximum likelihood estimation|极大似然估计|jí dà sì rán gū jì
least squares|最小二乘法|zuì xiǎo èr chéng fǎ
linear regression|线性回归|xiàn xìng huí guī
logistic regression|逻辑回归|luó ji huí guī
multicollinearity|多重共线性|duō chóng gòng xiàn xìng
heteroskedasticity|异方差性|yì fāng chā xìng
randomised controlled trial|随机对照试验|suí jī duì zhào shì yàn
double-blind study|双盲研究|shuāng máng yán jiū
longitudinal study|纵向研究|zòng xiàng yán jiū
cross-sectional study|横断面研究|héng duàn miàn yán jiū
cohort study|队列研究|duì liè yán jiū
case-control study|病例对照研究|bìng lì duì zhào yán jiū
meta-analysis|荟萃分析|huì cuì fēn xī
systematic review|系统综述|xì tǒng zōng shù
replication crisis|可重复性危机|kě chóng fù xìng wēi jī
preregistration|预注册|yù zhù cè
endogeneity|内生性|nèi shēng xìng
instrumental variable|工具变量|gōng jù biàn liàng
difference-in-differences|双重差分|shuāng chóng chā fēn
regression discontinuity|断点回归|duàn diǎn huí guī
propensity score|倾向得分|qīng xiàng dé fēn
counterfactual|反事实|fǎn shì shí
causal diagram|因果图|yīn guǒ tú
mediating variable|中介变量|zhōng jiè biàn liàng
moderating variable|调节变量|tiáo jié biàn liàng
ecological fallacy|生态谬误|shēng tài miù wù
algorithmic complexity|算法复杂度|suàn fǎ fù zá dù
recursion|递归|dì guī
memoisation|记忆化|jì yì huà
dynamic programming|动态规划|dòng tài guī huà
greedy algorithm|贪心算法|tān xīn suàn fǎ
divide and conquer|分治法|fēn zhì fǎ
backtracking|回溯|huí sù
heuristic search|启发式搜索|qǐ fā shì sōu suǒ
hash collision|哈希碰撞|hā xī pèng zhuàng
garbage collection|垃圾回收|lā jī huí shōu
deadlock|死锁|sǐ suǒ
race condition|竞态条件|jìng tài tiáo jiàn
mutual exclusion|互斥|hù chì
semaphore|信号量|xìn hào liàng
thread starvation|线程饥饿|xiàn chéng jī è
priority inversion|优先级反转|yōu xiān jí fǎn zhuǎn
context switch|上下文切换|shàng xià wén qiē huàn
memory leak|内存泄漏|nèi cún xiè lòu
buffer overflow|缓冲区溢出|huǎn chōng qū yì chū
stack overflow|栈溢出|zhàn yì chū
fault tolerance|容错|róng cuò
redundancy|冗余|rǒng yú
load balancing|负载均衡|fù zài jūn héng
distributed consensus|分布式共识|fēn bù shì gòng shí
eventual consistency|最终一致性|zuì zhōng yī zhì xìng
strong consistency|强一致性|qiáng yī zhì xìng
idempotence|幂等性|mì děng xìng
atomicity|原子性|yuán zǐ xìng
serialisability|可串行化|kě chuàn xíng huà
database normalisation|数据库规范化|shù jù kù guī fàn huà
public-key cryptography|公钥密码学|gōng yuè mì mǎ xué
digital signature|数字签名|shù zì qiān míng
hash function|哈希函数|hā xī hán shù
zero-knowledge proof|零知识证明|líng zhī shí zhèng míng
differential privacy|差分隐私|chā fēn yǐn sī
homomorphic encryption|同态加密|tóng tài jiā mì
forward secrecy|前向保密|qián xiàng bǎo mì
key exchange|密钥交换|mì yuè jiāo huàn
certificate authority|证书颁发机构|zhèng shū bān fā jī gòu
threat model|威胁模型|wēi xié mó xíng
phishing|网络钓鱼|wǎng luò diào yú
social engineering|社会工程攻击|shè huì gōng chéng gōng jī
ransomware|勒索软件|lè suǒ ruǎn jiàn
rootkit|隐匿工具包|yǐn nì gōng jù bāo
SQL injection|数据库注入攻击|shù jù kù zhù rù gōng jī
cross-site scripting|跨站脚本攻击|kuà zhàn jiǎo běn gōng jī
denial-of-service attack|拒绝服务攻击|jù jué fú wù gōng jī
privilege escalation|权限提升|quán xiàn tí shēng
sandboxing|沙箱隔离|shā xiāng gé lí
machine learning|机器学习|jī qì xué xí
supervised learning|监督学习|jiān dū xué xí
unsupervised learning|无监督学习|wú jiān dū xué xí
reinforcement learning|强化学习|qiáng huà xué xí
transfer learning|迁移学习|qiān yí xué xí
federated learning|联邦学习|lián bāng xué xí
overfitting|过拟合|guò nǐ hé
underfitting|欠拟合|qiàn nǐ hé
regularisation|正则化|zhèng zé huà
cross-validation|交叉验证|jiāo chā yàn zhèng
gradient descent|梯度下降|tī dù xià jiàng
backpropagation|反向传播|fǎn xiàng chuán bō
activation function|激活函数|jī huó hán shù
loss function|损失函数|sǔn shī hán shù
attention mechanism|注意力机制|zhù yì lì jī zhì
embedding|嵌入表示|qiàn rù biǎo shì
latent space|潜在空间|qián zài kōng jiān
dimensionality reduction|降维|jiàng wéi
clustering|聚类|jù lèi
feature engineering|特征工程|tè zhēng gōng chéng
photosynthesis|光合作用|guāng hé zuò yòng
cellular respiration|细胞呼吸|xì bāo hū xī
mitosis|有丝分裂|yǒu sī fēn liè
meiosis|减数分裂|jiǎn shù fēn liè
apoptosis|细胞凋亡|xì bāo diāo wáng
autophagy|自噬|zì shì
stem cell|干细胞|gàn xì bāo
epigenetics|表观遗传学|biǎo guān yí chuán xué
gene expression|基因表达|jī yīn biǎo dá
protein synthesis|蛋白质合成|dàn bái zhì hé chéng
DNA replication|脱氧核糖核酸复制|tuō yǎng hé táng hé suān fù zhì
gene editing|基因编辑|jī yīn biān jí
horizontal gene transfer|水平基因转移|shuǐ píng jī yīn zhuǎn yí
genetic recombination|遗传重组|yí chuán chóng zǔ
chromosomal crossover|染色体交叉互换|rǎn sè tǐ jiāo chā hù huàn
allele|等位基因|děng wèi jī yīn
genotype|基因型|jī yīn xíng
phenotype|表型|biǎo xíng
speciation|物种形成|wù zhǒng xíng chéng
convergent evolution|趋同进化|qū tóng jìn huà
divergent evolution|趋异进化|qū yì jìn huà
coevolution|协同进化|xié tóng jìn huà
sexual selection|性选择|xìng xuǎn zé
founder effect|奠基者效应|diàn jī zhě xiào yìng
population bottleneck|种群瓶颈|zhǒng qún píng jǐng
adaptive radiation|适应辐射|shì yìng fú shè
punctuated equilibrium|间断平衡|jiàn duàn píng héng
vestigial structure|退化结构|tuì huà jié gòu
trophic cascade|营养级联|yíng yǎng jí lián
keystone species|关键物种|guān jiàn wù zhǒng
indicator species|指示物种|zhǐ shì wù zhǒng
invasive species|入侵物种|rù qīn wù zhǒng
ecological niche|生态位|shēng tài wèi
carrying capacity|环境容纳量|huán jìng róng nà liàng
ecological succession|生态演替|shēng tài yǎn tì
biomagnification|生物放大|shēng wù fàng dà
bioaccumulation|生物积累|shēng wù jī lěi
eutrophication|富营养化|fù yíng yǎng huà
carbon sequestration|碳封存|tàn fēng cún
carbon footprint|碳足迹|tàn zú jì
carbon sink|碳汇|tàn huì
carbon neutrality|碳中和|tàn zhōng hé
carbon leakage|碳泄漏|tàn xiè lòu
albedo|反照率|fǎn zhào lǜ
greenhouse effect|温室效应|wēn shì xiào yìng
positive feedback loop|正反馈回路|zhèng fǎn kuì huí lù
negative feedback loop|负反馈回路|fù fǎn kuì huí lù
tipping point|临界点|lín jiè diǎn
quantum entanglement|量子纠缠|liàng zǐ jiū chán
quantum superposition|量子叠加|liàng zǐ dié jiā
wave–particle duality|波粒二象性|bō lì èr xiàng xìng
uncertainty principle|不确定性原理|bù què dìng xìng yuán lǐ
quantum tunnelling|量子隧穿|liàng zǐ suì chuān
photoelectric effect|光电效应|guāng diàn xiào yìng
Doppler effect|多普勒效应|duō pǔ lè xiào yìng
time dilation|时间膨胀|shí jiān péng zhàng
length contraction|长度收缩|cháng dù shōu suō
gravitational lensing|引力透镜|yǐn lì tòu jìng
nuclear fission|核裂变|hé liè biàn
nuclear fusion|核聚变|hé jù biàn
radioactive decay|放射性衰变|fàng shè xìng shuāi biàn
half-life|半衰期|bàn shuāi qī
chain reaction|链式反应|liàn shì fǎn yìng
critical mass|临界质量|lín jiè zhì liàng
binding energy|结合能|jié hé néng
mass defect|质量亏损|zhì liàng kuī sǔn
isotope|同位素|tóng wèi sù
antimatter|反物质|fǎn wù zhì
superconductivity|超导性|chāo dǎo xìng
superfluidity|超流性|chāo liú xìng
ferromagnetism|铁磁性|tiě cí xìng
paramagnetism|顺磁性|shùn cí xìng
diamagnetism|抗磁性|kàng cí xìng
piezoelectricity|压电效应|yā diàn xiào yìng
thermoelectric effect|热电效应|rè diàn xiào yìng
electromagnetic induction|电磁感应|diàn cí gǎn yìng
eddy current|涡流|wō liú
magnetic hysteresis|磁滞|cí zhì
chemical equilibrium|化学平衡|huà xué píng héng
activation energy|活化能|huó huà néng
catalysis|催化|cuī huà
reaction rate|反应速率|fǎn yìng sù lǜ
stoichiometry|化学计量|huà xué jì liàng
electrolysis|电解|diàn jiě
electroplating|电镀|diàn dù
crystallisation|结晶|jié jīng
distillation|蒸馏|zhēng liú
chromatography|色谱分析|sè pǔ fēn xī
`,
};
export const threeRoundExpansion = Object.fromEntries(Object.entries(rows).map(([level, text]) => [
 level, text.trim().split('\n').map(row => {
  const [en, zh, pinyin] = row.split('|');
  return {en, zh, pinyin};
 })
]));
