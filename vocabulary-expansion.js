// Each group contains five related concepts. All ten distinct pairings are playable.
// Keep groups and their order stable: saved recent selections refer to pair IDs.
// Format: English | Simplified Chinese | tone-marked pinyin.
const groups = {
  easy: [
    // Fruit
    `apple|苹果|píng guǒ;orange|橙子|chéng zi;peach|桃子|táo zi;grape|葡萄|pú tao;strawberry|草莓|cǎo méi`,
    // Vegetables
    `carrot|胡萝卜|hú luó bo;potato|土豆|tǔ dòu;tomato|西红柿|xī hóng shì;cucumber|黄瓜|huáng guā;cabbage|卷心菜|juǎn xīn cài`,
    // Snacks
    `biscuit|饼干|bǐng gān;chocolate|巧克力|qiǎo kè lì;sweet|糖果|táng guǒ;popcorn|爆米花|bào mǐ huā;crisps|薯片|shǔ piàn`,
    // Drinks
    `water|水|shuǐ;lemonade|柠檬水|níng méng shuǐ;cola|可乐|kě lè;hot chocolate|热巧克力|rè qiǎo kè lì;soy milk|豆浆|dòu jiāng`,
    // Breakfast
    `toast|吐司|tǔ sī;porridge|粥|zhōu;egg|鸡蛋|jī dàn;pancake|薄煎饼|báo jiān bǐng;cereal|早餐麦片|zǎo cān mài piàn`,
    // Meals
    `pizza|比萨饼|bǐ sà bǐng;hamburger|汉堡包|hàn bǎo bāo;sandwich|三明治|sān míng zhì;hot dog|热狗|rè gǒu;fried rice|炒饭|chǎo fàn`,
    // Kitchen utensils
    `spoon|勺子|sháo zi;fork|叉子|chā zi;chopsticks|筷子|kuài zi;knife|刀|dāo;ladle|汤勺|tāng sháo`,
    // Tableware
    `bowl|碗|wǎn;plate|盘子|pán zi;cup|杯子|bēi zi;mug|马克杯|mǎ kè bēi;teapot|茶壶|chá hú`,
    // Farm animals
    `cow|奶牛|nǎi niú;sheep|绵羊|mián yáng;goat|山羊|shān yáng;pig|猪|zhū;horse|马|mǎ`,
    // Wild animals
    `lion|狮子|shī zi;tiger|老虎|lǎo hǔ;bear|熊|xióng;wolf|狼|láng;fox|狐狸|hú li`,
    // Small animals
    `rabbit|兔子|tù zi;mouse|老鼠|lǎo shǔ;hamster|仓鼠|cāng shǔ;squirrel|松鼠|sōng shǔ;hedgehog|刺猬|cì wei`,
    // Birds
    `parrot|鹦鹉|yīng wǔ;pigeon|鸽子|gē zi;sparrow|麻雀|má què;crow|乌鸦|wū yā;owl|猫头鹰|māo tóu yīng`,
    // Sea animals
    `shark|鲨鱼|shā yú;whale|鲸鱼|jīng yú;dolphin|海豚|hǎi tún;octopus|章鱼|zhāng yú;crab|螃蟹|páng xiè`,
    // Bugs
    `ant|蚂蚁|mǎ yǐ;bee|蜜蜂|mì fēng;butterfly|蝴蝶|hú dié;fly|苍蝇|cāng ying;mosquito|蚊子|wén zi`,
    // Clothing
    `T-shirt|T恤|T xù;sweater|毛衣|máo yī;jacket|夹克|jiá kè;dress|连衣裙|lián yī qún;skirt|裙子|qún zi`,
    // Footwear
    `trainers|运动鞋|yùn dòng xié;boots|靴子|xuē zi;sandals|凉鞋|liáng xié;slippers|拖鞋|tuō xié;high heels|高跟鞋|gāo gēn xié`,
    // Things worn on the head
    `cap|鸭舌帽|yā shé mào;sun hat|遮阳帽|zhē yáng mào;woolly hat|毛线帽|máo xiàn mào;helmet|头盔|tóu kuī;crown|王冠|wáng guān`,
    // Furniture
    `table|桌子|zhuō zi;desk|书桌|shū zhuō;stool|凳子|dèng zi;bench|长椅|cháng yǐ;armchair|扶手椅|fú shǒu yǐ`,
    // Rooms
    `kitchen|厨房|chú fáng;bedroom|卧室|wò shì;bathroom|浴室|yù shì;living room|客厅|kè tīng;dining room|餐厅|cān tīng`,
    // School supplies
    `pencil|铅笔|qiān bǐ;pen|钢笔|gāng bǐ;crayon|蜡笔|là bǐ;marker|马克笔|mǎ kè bǐ;chalk|粉笔|fěn bǐ`,
    // Paper items
    `notebook|笔记本|bǐ jì běn;diary|日记本|rì jì běn;calendar|日历|rì lì;postcard|明信片|míng xìn piàn;letter|信|xìn`,
    // Toys
    `ball|球|qiú;kite|风筝|fēng zheng;doll|娃娃|wá wa;teddy bear|泰迪熊|tài dí xióng;toy car|玩具车|wán jù chē`,
    // Ball sports
    `football|足球|zú qiú;basketball|篮球|lán qiú;volleyball|排球|pái qiú;tennis|网球|wǎng qiú;table tennis|乒乓球|pīng pāng qiú`,
    // Outdoor activities
    `running|跑步|pǎo bù;swimming|游泳|yóu yǒng;cycling|骑自行车|qí zì xíng chē;walking|散步|sàn bù;climbing|攀爬|pān pá`,
    // Vehicles
    `car|汽车|qì chē;taxi|出租车|chū zū chē;lorry|卡车|kǎ chē;van|面包车|miàn bāo chē;ambulance|救护车|jiù hù chē`,
    // On the water
    `boat|小船|xiǎo chuán;ship|轮船|lún chuán;raft|木筏|mù fá;canoe|独木舟|dú mù zhōu;sailboat|帆船|fān chuán`,
    // Sky and weather
    `cloud|云|yún;fog|雾|wù;rainbow|彩虹|cǎi hóng;lightning|闪电|shǎn diàn;wind|风|fēng`,
    // Plants
    `tree|树|shù;flower|花|huā;grass|草|cǎo;bush|灌木|guàn mù;bamboo|竹子|zhú zi`,
    // Face
    `eye|眼睛|yǎn jing;ear|耳朵|ěr duo;nose|鼻子|bí zi;mouth|嘴巴|zuǐ ba;eyebrow|眉毛|méi mao`,
    // Everyday feelings
    `happy|开心|kāi xīn;sad|难过|nán guò;angry|生气|shēng qì;scared|害怕|hài pà;excited|兴奋|xīng fèn`
  ],
  medium: [
    // Cooking methods
    `steaming|清蒸|qīng zhēng;stir-frying|煸炒|biān chǎo;deep-frying|油炸|yóu zhá;grilling|烧烤|shāo kǎo;stewing|炖煮|dùn zhǔ`,
    // Seasonings
    `soy sauce|酱油|jiàng yóu;vinegar|醋|cù;sesame oil|香油|xiāng yóu;chilli sauce|辣椒酱|là jiāo jiàng;mustard|芥末|jiè mo`,
    // Herbs and spices
    `ginger|姜|jiāng;garlic|大蒜|dà suàn;coriander|香菜|xiāng cài;spring onion|葱|cōng;black pepper|黑胡椒|hēi hú jiāo`,
    // Desserts
    `pudding|布丁|bù dīng;cheesecake|芝士蛋糕|zhī shì dàn gāo;fruit tart|水果挞|shuǐ guǒ tà;doughnut|甜甜圈|tián tián quān;waffle|华夫饼|huá fū bǐng`,
    // Chinese dishes
    `hotpot|火锅|huǒ guō;roast duck|烤鸭|kǎo yā;mapo tofu|麻婆豆腐|má pó dòu fu;wonton|馄饨|hún tun;spring roll|春卷|chūn juǎn`,
    // Appliances
    `microwave|微波炉|wēi bō lú;oven|烤箱|kǎo xiāng;air fryer|空气炸锅|kōng qì zhá guō;rice cooker|电饭煲|diàn fàn bāo;pressure cooker|高压锅|gāo yā guō`,
    // Cleaning equipment
    `broom|扫帚|sào zhou;mop|拖把|tuō bǎ;vacuum cleaner|吸尘器|xī chén qì;dustpan|簸箕|bò ji;scrubbing brush|板刷|bǎn shuā`,
    // Toiletries
    `shampoo|洗发水|xǐ fà shuǐ;conditioner|护发素|hù fà sù;shower gel|沐浴露|mù yù lù;hand soap|洗手液|xǐ shǒu yè;face wash|洗面奶|xǐ miàn nǎi`,
    // Fabrics
    `cotton|棉布|mián bù;silk|丝绸|sī chóu;wool|羊毛|yáng máo;linen|亚麻布|yà má bù;denim|牛仔布|niú zǎi bù`,
    // Accessories
    `necklace|项链|xiàng liàn;bracelet|手链|shǒu liàn;ring|戒指|jiè zhi;earrings|耳环|ěr huán;brooch|胸针|xiōng zhēn`,
    // Bags and cases
    `handbag|手提包|shǒu tí bāo;briefcase|公文包|gōng wén bāo;wallet|钱包|qián bāo;purse|零钱包|líng qián bāo;pencil case|铅笔盒|qiān bǐ hé`,
    // Places to shop
    `supermarket|超市|chāo shì;convenience store|便利店|biàn lì diàn;department store|百货商店|bǎi huò shāng diàn;shopping centre|购物中心|gòu wù zhōng xīn;market stall|市场摊位|shì chǎng tān wèi`,
    // Public places
    `museum|博物馆|bó wù guǎn;art gallery|美术馆|měi shù guǎn;aquarium|水族馆|shuǐ zú guǎn;zoo|动物园|dòng wù yuán;botanical garden|植物园|zhí wù yuán`,
    // Transport hubs
    `airport|机场|jī chǎng;railway station|火车站|huǒ chē zhàn;bus station|汽车站|qì chē zhàn;underground station|地铁站|dì tiě zhàn;ferry terminal|渡轮码头|dù lún mǎ tóu`,
    // Travel documents
    `boarding pass|登机牌|dēng jī pái;visa|签证|qiān zhèng;train ticket|火车票|huǒ chē piào;driving licence|驾驶证|jià shǐ zhèng;travel permit|通行证|tōng xíng zhèng`,
    // Landforms
    `valley|山谷|shān gǔ;canyon|峡谷|xiá gǔ;cliff|悬崖|xuán yá;hill|山丘|shān qiū;mountain peak|山峰|shān fēng`,
    // Water features
    `lake|湖泊|hú pō;pond|池塘|chí táng;stream|小溪|xiǎo xī;waterfall|瀑布|pù bù;spring|泉水|quán shuǐ`,
    // Camping equipment
    `tent|帐篷|zhàng peng;sleeping bag|睡袋|shuì dài;camping mat|防潮垫|fáng cháo diàn;camp stove|野营炉|yě yíng lú;camping lantern|露营灯|lù yíng dēng`,
    // Adventure activities
    `hiking|徒步旅行|tú bù lǚ xíng;skiing|滑雪|huá xuě;surfing|冲浪|chōng làng;diving|潜水|qián shuǐ;paragliding|滑翔伞运动|huá xiáng sǎn yùn dòng`,
    // Musical instruments
    `piano|钢琴|gāng qín;accordion|手风琴|shǒu fēng qín;flute|长笛|cháng dí;trumpet|小号|xiǎo hào;drum|鼓|gǔ`,
    // Film genres
    `comedy|喜剧片|xǐ jù piàn;horror film|恐怖片|kǒng bù piàn;documentary|纪录片|jì lù piàn;animation|动画片|dòng huà piàn;science fiction film|科幻片|kē huàn piàn`,
    // Creative hobbies
    `photography|摄影|shè yǐng;calligraphy|书法|shū fǎ;pottery|陶艺|táo yì;knitting|编织|biān zhī;origami|折纸|zhé zhǐ`,
    // Professions
    `architect|建筑师|jiàn zhù shī;engineer|工程师|gōng chéng shī;designer|设计师|shè jì shī;programmer|程序员|chéng xù yuán;accountant|会计|kuài jì`,
    // Media jobs
    `journalist|记者|jì zhě;editor|编辑|biān jí;presenter|主持人|zhǔ chí rén;director|导演|dǎo yǎn;producer|制片人|zhì piàn rén`,
    // Classroom subjects
    `mathematics|数学|shù xué;physics|物理|wù lǐ;chemistry|化学|huà xué;biology|生物|shēng wù;geography|地理|dì lǐ`,
    // Office events
    `meeting|会议|huì yì;interview|面试|miàn shì;presentation|演示|yǎn shì;training session|培训课|péi xùn kè;performance review|绩效评估|jì xiào píng gū`,
    // Digital devices
    `laptop|笔记本电脑|bǐ jì běn diàn nǎo;tablet|平板电脑|píng bǎn diàn nǎo;smartphone|智能手机|zhì néng shǒu jī;smartwatch|智能手表|zhì néng shǒu biǎo;e-reader|电子阅读器|diàn zǐ yuè dú qì`,
    // Computer accessories
    `keyboard|键盘|jiàn pán;computer mouse|鼠标|shǔ biāo;touchpad|触控板|chù kòng bǎn;webcam|网络摄像头|wǎng luò shè xiàng tóu;microphone|麦克风|mài kè fēng`,
    // Celebrations
    `wedding|婚礼|hūn lǐ;birthday party|生日聚会|shēng rì jù huì;graduation ceremony|毕业典礼|bì yè diǎn lǐ;anniversary|周年纪念日|zhōu nián jì niàn rì;housewarming party|乔迁聚会|qiáo qiān jù huì`,
    // Exercise equipment
    `dumbbell|哑铃|yǎ líng;barbell|杠铃|gàng líng;resistance band|弹力带|tán lì dài;skipping rope|跳绳|tiào shéng;yoga mat|瑜伽垫|yú jiā diàn`
  ],
  hard: [
    // Ethical values
    `integrity|正直|zhèng zhí;honesty|诚实|chéng shí;loyalty|忠诚|zhōng chéng;fairness|公正|gōng zhèng;accountability|问责|wèn zé`,
    // Ways of knowing
    `scepticism|怀疑主义|huái yí zhǔ yì;empiricism|经验主义|jīng yàn zhǔ yì;rationalism|理性主义|lǐ xìng zhǔ yì;idealism|唯心主义|wéi xīn zhǔ yì;materialism|唯物主义|wéi wù zhǔ yì`,
    // Political systems
    `democracy|民主制|mín zhǔ zhì;monarchy|君主制|jūn zhǔ zhì;oligarchy|寡头政治|guǎ tóu zhèng zhì;dictatorship|独裁制|dú cái zhì;theocracy|神权政治|shén quán zhèng zhì`,
    // Governance concepts
    `sovereignty|主权|zhǔ quán;autonomy|自治|zì zhì;legitimacy|合法性|hé fǎ xìng;authority|权威|quán wēi;jurisdiction|管辖权|guǎn xiá quán`,
    // Economic indicators
    `inflation|通货膨胀|tōng huò péng zhàng;deflation|通货紧缩|tōng huò jǐn suō;recession|经济衰退|jīng jì shuāi tuì;stagnation|经济停滞|jīng jì tíng zhì;economic recovery|经济复苏|jīng jì fù sū`,
    // Market structures
    `monopoly|垄断|lǒng duàn;oligopoly|寡头垄断|guǎ tóu lǒng duàn;perfect competition|完全竞争|wán quán jìng zhēng;monopolistic competition|垄断竞争|lǒng duàn jìng zhēng;monopsony|买方垄断|mǎi fāng lǒng duàn`,
    // Financial concepts
    `liquidity|流动性|liú dòng xìng;solvency|偿付能力|cháng fù néng lì;profitability|盈利能力|yíng lì néng lì;volatility|波动性|bō dòng xìng;leverage|杠杆|gàng gǎn`,
    // Legal concepts
    `liability|法律责任|fǎ lǜ zé rèn;negligence|过失|guò shī;intent|故意|gù yì;consent|同意|tóng yì;duress|胁迫|xié pò`,
    // Courtroom decisions
    `acquittal|无罪判决|wú zuì pàn jué;conviction|有罪判决|yǒu zuì pàn jué;appeal|上诉|shàng sù;arbitration|仲裁|zhòng cái;mediation|调解|tiáo jiě`,
    // Research reasoning
    `hypothesis|假说|jiǎ shuō;theory|理论|lǐ lùn;axiom|公理|gōng lǐ;conjecture|猜想|cāi xiǎng;theorem|定理|dìng lǐ`,
    // Relationships in data
    `correlation|相关性|xiāng guān xìng;causation|因果关系|yīn guǒ guān xì;confounding|混杂|hùn zá;interaction|交互作用|jiāo hù zuò yòng;independence|独立性|dú lì xìng`,
    // Statistical concepts
    `variance|方差|fāng chā;standard deviation|标准差|biāo zhǔn chā;median|中位数|zhōng wèi shù;arithmetic mean|算术平均数|suàn shù píng jūn shù;mode|众数|zhòng shù`,
    // Cognitive biases
    `confirmation bias|确认偏误|què rèn piān wù;survivorship bias|幸存者偏差|xìng cún zhě piān chā;anchoring effect|锚定效应|máo dìng xiào yìng;halo effect|光环效应|guāng huán xiào yìng;hindsight bias|后见之明偏误|hòu jiàn zhī míng piān wù`,
    // Complex emotions
    `resentment|怨恨|yuàn hèn;envy|羡慕|xiàn mù;jealousy|嫉妒|jí dù;remorse|悔恨|huǐ hèn;shame|羞耻|xiū chǐ`,
    // Dispositions
    `resilience|韧性|rèn xìng;assertiveness|自信果断|zì xìn guǒ duàn;humility|谦逊|qiān xùn;altruism|利他主义|lì tā zhǔ yì;stoicism|坚忍|jiān rěn`,
    // Social processes
    `assimilation|同化|tóng huà;integration|融合|róng hé;segregation|隔离|gé lí;marginalisation|边缘化|biān yuán huà;polarisation|两极分化|liǎng jí fēn huà`,
    // Cultural processes
    `globalisation|全球化|quán qiú huà;urbanisation|城市化|chéng shì huà;industrialisation|工业化|gōng yè huà;modernisation|现代化|xiàn dài huà;secularisation|世俗化|shì sú huà`,
    // Literary devices
    `allegory|寓言式表达|yù yán shì biǎo dá;symbolism|象征手法|xiàng zhēng shǒu fǎ;irony|反讽|fǎn fěng;foreshadowing|伏笔|fú bǐ;personification|拟人|nǐ rén`,
    // Narrative structures
    `flashback|倒叙|dào xù;chronological narration|顺叙|shùn xù;parallel narrative|平行叙事|píng xíng xù shì;stream of consciousness|意识流|yì shí liú;unreliable narration|不可靠叙述|bù kě kào xù shù`,
    // Art movements
    `impressionism|印象主义|yìn xiàng zhǔ yì;expressionism|表现主义|biǎo xiàn zhǔ yì;surrealism|超现实主义|chāo xiàn shí zhǔ yì;cubism|立体主义|lì tǐ zhǔ yì;realism|现实主义|xiàn shí zhǔ yì`,
    // Evolutionary processes
    `natural selection|自然选择|zì rán xuǎn zé;genetic drift|遗传漂变|yí chuán piāo biàn;mutation|突变|tū biàn;gene flow|基因流|jī yīn liú;adaptation|适应|shì yìng`,
    // Ecological relationships
    `mutualism|互利共生|hù lì gòng shēng;parasitism|寄生|jì shēng;predation|捕食|bǔ shí;competition|竞争|jìng zhēng;commensalism|偏利共生|piān lì gòng shēng`,
    // Environmental processes
    `erosion|侵蚀|qīn shí;weathering|风化|fēng huà;sedimentation|沉积|chén jī;desertification|荒漠化|huāng mò huà;salinisation|盐碱化|yán jiǎn huà`,
    // Geological events
    `subduction|俯冲|fǔ chōng;continental drift|大陆漂移|dà lù piāo yí;volcanic eruption|火山喷发|huǒ shān pēn fā;tectonic uplift|构造抬升|gòu zào tái shēng;seafloor spreading|海底扩张|hǎi dǐ kuò zhāng`,
    // Astronomy
    `nebula|星云|xīng yún;galaxy|星系|xīng xì;star cluster|星团|xīng tuán;supernova|超新星|chāo xīn xīng;black hole|黑洞|hēi dòng`,
    // Physical phenomena
    `refraction|折射|zhé shè;diffraction|衍射|yǎn shè;reflection|反射|fǎn shè;interference|干涉|gān shè;dispersion|色散|sè sàn`,
    // Chemical processes
    `oxidation|氧化|yǎng huà;reduction|还原|huán yuán;hydrolysis|水解|shuǐ jiě;neutralisation|中和|zhōng hé;polymerisation|聚合|jù hé`,
    // Computing concepts
    `encryption|加密|jiā mì;authentication|身份验证|shēn fèn yàn zhèng;authorisation|授权|shòu quán;anonymisation|匿名化|nì míng huà;obfuscation|混淆|hùn xiáo`,
    // Linguistics
    `phonology|音系学|yīn xì xué;morphology|形态学|xíng tài xué;syntax|句法学|jù fǎ xué;semantics|语义学|yǔ yì xué;pragmatics|语用学|yǔ yòng xué`,
    // Strategic concepts
    `deterrence|威慑|wēi shè;containment|遏制|è zhì;appeasement|绥靖|suí jìng;escalation|升级|shēng jí;de-escalation|降级|jiàng jí`
  ]
};

export const additionalPairs = Object.fromEntries(
  Object.entries(groups).map(([level, entries]) => [level, entries.flatMap(group => {
    const words = group.split(';');
    return words.flatMap((word, index) => words.slice(index + 1).map(other => [word, other]));
  })])
);
