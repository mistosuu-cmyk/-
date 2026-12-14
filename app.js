
const STORAGE_KEY = "wordKeep.v1";
const DB_NAME = "wordKeep";
const DB_STORE = "app";
let dbReady = null;

const foundationalWords = [
  ["hello", "こんにちは", "/həˈloʊ/", "Hello, how are you?", "hello"],
  ["goodbye", "さようなら", "/ˌgʊdˈbaɪ/", "We said goodbye at the station.", "goodbye"],
  ["yes", "はい", "/jes/", "Yes, I understand.", "yes"],
  ["no", "いいえ", "/noʊ/", "No, thank you.", "no"],
  ["please", "お願いします", "/pliːz/", "Please help me.", "please"],
  ["thank", "感謝する", "/θæŋk/", "I thank you for your help.", "thank"],
  ["friend", "友達", "/frend/", "She is my friend.", "friend"],
  ["family", "家族", "/ˈfæməli/", "My family lives nearby.", "family"],
  ["house", "家", "/haʊs/", "Our house has a garden.", "house"],
  ["home", "家・自宅", "/hoʊm/", "I am going home.", "home"],
  ["school", "学校", "/skuːl/", "The children go to school.", "school"],
  ["water", "水", "/ˈwɔːtər/", "Please drink some water.", "water"],
  ["food", "食べ物", "/fuːd/", "This food tastes good.", "food"],
  ["book", "本", "/bʊk/", "I read a book every night.", "book"],
  ["time", "時間", "/taɪm/", "What time is it?", "time"],
  ["day", "日", "/deɪ/", "It was a sunny day.", "day"],
  ["night", "夜", "/naɪt/", "The stars appear at night.", "night"],
  ["year", "年", "/jɪr/", "This year went quickly.", "year"],
  ["people", "人々", "/ˈpiːpəl/", "Many people visited the park.", "people"],
  ["person", "人", "/ˈpɜːrsən/", "One person is waiting outside.", "person"],
  ["woman", "女性", "/ˈwʊmən/", "The woman is my teacher.", "woman"],
  ["man", "男性", "/mæn/", "The man smiled.", "man"],
  ["child", "子供", "/tʃaɪld/", "The child is reading.", "child"],
  ["mother", "母", "/ˈmʌðər/", "My mother makes dinner.", "mother"],
  ["father", "父", "/ˈfɑːðər/", "His father works in Tokyo.", "father"],
  ["boy", "男の子", "/bɔɪ/", "The boy plays soccer.", "boy"],
  ["girl", "女の子", "/gɜːrl/", "The girl has a red bag.", "girl"],
  ["name", "名前", "/neɪm/", "What is your name?", "name"],
  ["good", "良い", "/gʊd/", "It is a good idea.", "good"],
  ["bad", "悪い", "/bæd/", "The weather is bad.", "bad"],
  ["big", "大きい", "/bɪg/", "They live in a big house.", "big"],
  ["small", "小さい", "/smɔːl/", "There is a small cafe nearby.", "small"],
  ["new", "新しい", "/nuː/", "She bought a new car.", "new"],
  ["old", "古い・年上の", "/oʊld/", "This is an old building.", "old"],
  ["hot", "暑い・熱い", "/hɑːt/", "The soup is hot.", "hot"],
  ["cold", "寒い・冷たい", "/koʊld/", "The water is cold.", "cold"],
  ["happy", "幸せな", "/ˈhæpi/", "They are happy together.", "happy"],
  ["sad", "悲しい", "/sæd/", "The sad movie made me cry.", "sad"],
  ["easy", "簡単な", "/ˈiːzi/", "This exercise is easy.", "easy"],
  ["difficult", "難しい", "/ˈdɪfɪkəlt/", "The question is difficult.", "difficult"],
  ["look", "見る", "/lʊk/", "Look at this picture.", "look"],
  ["see", "見る・理解する", "/siː/", "I can see the mountains.", "see"],
  ["say", "言う", "/seɪ/", "She said my name.", "say"],
  ["go", "行く", "/goʊ/", "They go to work by train.", "go"],
  ["come", "来る", "/kʌm/", "Please come here.", "come"],
  ["have", "持っている", "/hæv/", "I have two brothers.", "have"],
  ["make", "作る", "/meɪk/", "We make bread at home.", "make"],
  ["take", "取る・連れて行く", "/teɪk/", "Take the bus to the park.", "take"],
  ["give", "与える", "/gɪv/", "Please give me the book.", "give"],
  ["know", "知っている", "/noʊ/", "I know her name.", "know"],
  ["think", "考える", "/θɪŋk/", "I think about it often.", "think"],
  ["want", "欲しい・～したい", "/wɑːnt/", "I want a cup of tea.", "want"],
  ["need", "必要とする", "/niːd/", "We need some help.", "need"],
  ["eat", "食べる", "/iːt/", "We eat dinner at seven.", "eat"],
  ["drink", "飲む", "/drɪŋk/", "Please drink slowly.", "drink"],
  ["sleep", "眠る", "/sliːp/", "The baby sleeps well.", "sleep"],
  ["work", "働く・仕事", "/wɜːrk/", "I work in Osaka.", "work"],
  ["play", "遊ぶ・演じる", "/pleɪ/", "The children play outside.", "play"],
  ["read", "読む", "/riːd/", "He reads every morning.", "read"],
  ["write", "書く", "/raɪt/", "Write your name here.", "write"],
  ["speak", "話す", "/spiːk/", "She speaks English.", "speak"],
  ["listen", "聞く", "/ˈlɪsən/", "Listen carefully.", "listen"],
  ["run", "走る", "/rʌn/", "The dog runs fast.", "run"],
  ["walk", "歩く", "/wɔːk/", "We walk to the station.", "walk"],
  ["open", "開ける", "/ˈoʊpən/", "Open the window.", "open"],
  ["close", "閉める", "/kloʊz/", "Please close the door.", "close"],
  ["red", "赤", "/red/", "She is wearing a red shirt.", "red"],
  ["blue", "青", "/bluː/", "The sky is blue.", "blue"],
  ["green", "緑", "/griːn/", "Green is my favorite color.", "green"],
  ["black", "黒", "/blæk/", "He bought a black coat.", "black"],
  ["white", "白", "/waɪt/", "The wall is white.", "white"],
  ["one", "1", "/wʌn/", "I have one sister.", "one"],
  ["two", "2", "/tuː/", "We need two tickets.", "two"],
  ["three", "3", "/θriː/", "There are three chairs.", "three"],
  ["morning", "朝", "/ˈmɔːrnɪŋ/", "I exercise in the morning.", "morning"],
  ["afternoon", "午後", "/ˌæftərˈnuːn/", "Meet me in the afternoon.", "afternoon"],
  ["today", "今日", "/təˈdeɪ/", "Today is Monday.", "today"],
  ["tomorrow", "明日", "/təˈmɑːroʊ/", "We will leave tomorrow.", "tomorrow"],
  ["yesterday", "昨日", "/ˈjestərdeɪ/", "It rained yesterday.", "yesterday"],
  ["here", "ここで・ここへ", "/hɪr/", "Sit here, please.", "here"],
  ["there", "そこ・あそこ", "/ðer/", "The station is there.", "there"],
  ["where", "どこ", "/wer/", "Where is the hotel?", "where"],
  ["what", "何", "/wʌt/", "What is this?", "what"],
  ["when", "いつ", "/wen/", "When does the train leave?", "when"],
  ["why", "なぜ", "/waɪ/", "Why are you late?", "why"],
  ["who", "誰", "/huː/", "Who called me?", "who"],
  ["how", "どのように", "/haʊ/", "How does this work?", "how"],
  ["car", "車", "/kɑːr/", "He drives a small car.", "car"],
  ["train", "列車", "/treɪn/", "The train arrives at 8.", "train"],
  ["bus", "バス", "/bʌs/", "I take the bus to work.", "bus"],
  ["station", "駅", "/ˈsteɪʃən/", "The station is near here.", "station"],
  ["store", "店", "/stɔːr/", "The store closes at 10.", "store"],
  ["city", "都市", "/ˈsɪti/", "Tokyo is a large city.", "city"],
  ["country", "国・田舎", "/ˈkʌntri/", "Japan is a beautiful country.", "country"],
  ["money", "お金", "/ˈmʌni/", "I have no money.", "money"],
  ["phone", "電話", "/foʊn/", "Please answer the phone.", "phone"],
  ["computer", "コンピューター", "/kəmˈpjuːtər/", "My computer is slow.", "computer"],
  ["apple", "りんご", "/ˈæpəl/", "She ate an apple.", "apple"],
  ["banana", "バナナ", "/bəˈnænə/", "The banana is ripe.", "banana"],
  ["bread", "パン", "/bred/", "We bought fresh bread.", "bread"],
  ["rice", "ご飯・米", "/raɪs/", "He eats rice every day.", "rice"],
  ["egg", "卵", "/eg/", "I had an egg for breakfast.", "egg"],
  ["milk", "牛乳", "/mɪlk/", "Please add some milk.", "milk"],
  ["coffee", "コーヒー", "/ˈkɔːfi/", "I drink coffee in the morning.", "coffee"],
  ["tea", "お茶", "/tiː/", "Would you like tea?", "tea"],
  ["breakfast", "朝食", "/ˈbrekfəst/", "Breakfast starts at seven.", "breakfast"],
  ["lunch", "昼食", "/lʌntʃ/", "We met for lunch.", "lunch"],
  ["dinner", "夕食", "/ˈdɪnər/", "Dinner is ready.", "dinner"],
  ["restaurant", "レストラン", "/ˈrestrɑːnt/", "The restaurant is crowded.", "restaurant"],
  ["table", "テーブル", "/ˈteɪbəl/", "The keys are on the table.", "table"],
  ["chair", "椅子", "/tʃer/", "Please take a chair.", "chair"],
  ["door", "ドア", "/dɔːr/", "He opened the door.", "door"],
  ["window", "窓", "/ˈwɪndoʊ/", "The window is open.", "window"],
  ["room", "部屋", "/ruːm/", "Our room is small.", "room"],
  ["bed", "ベッド", "/bed/", "She fell asleep in bed.", "bed"],
  ["bath", "風呂・入浴", "/bæθ/", "I take a bath at night.", "bath"],
  ["kitchen", "台所", "/ˈkɪtʃən/", "We cooked in the kitchen.", "kitchen"],
  ["garden", "庭・庭園", "/ˈgɑːrdən/", "There are flowers in the garden.", "garden"],
  ["street", "通り", "/striːt/", "This street is very quiet.", "street"],
  ["road", "道路", "/roʊd/", "The road is busy.", "road"],
  ["park", "公園", "/pɑːrk/", "Children are playing in the park.", "park"],
  ["airport", "空港", "/ˈerpɔːrt/", "We arrived at the airport.", "airport"],
  ["hotel", "ホテル", "/hoʊˈtel/", "Our hotel is near the station.", "hotel"],
  ["building", "建物", "/ˈbɪldɪŋ/", "That building is very old.", "building"],
  ["office", "会社・事務所", "/ˈɔːfɪs/", "I go to the office at nine.", "office"],
  ["shop", "店", "/ʃɑːp/", "The shop sells clothes.", "shop"],
  ["market", "市場", "/ˈmɑːrkɪt/", "We bought vegetables at the market.", "market"],
  ["bank", "銀行", "/bæŋk/", "The bank opens at nine.", "bank"],
  ["hospital", "病院", "/ˈhɑːspɪtəl/", "She works at a hospital.", "hospital"],
  ["doctor", "医者", "/ˈdɑːktər/", "The doctor gave me medicine.", "doctor"],
  ["nurse", "看護師", "/nɜːrs/", "The nurse is very kind.", "nurse"],
  ["medicine", "薬", "/ˈmedɪsən/", "Take the medicine after a meal.", "medicine"],
  ["health", "健康", "/helθ/", "Exercise is good for health.", "health"],
  ["body", "体", "/ˈbɑːdi/", "Cold weather affects the body.", "body"],
  ["hand", "手", "/hænd/", "Raise your hand.", "hand"],
  ["head", "頭", "/hed/", "My head hurts.", "head"],
  ["eye", "目", "/aɪ/", "Her eyes are blue.", "eye"],
  ["ear", "耳", "/ɪr/", "The child covered her ears.", "ear"],
  ["mouth", "口", "/maʊθ/", "Keep your mouth closed.", "mouth"],
  ["leg", "脚", "/leg/", "He hurt his leg.", "leg"],
  ["foot", "足", "/fʊt/", "My foot is sore.", "foot"],
  ["hair", "髪", "/her/", "She has long hair.", "hair"],
  ["shirt", "シャツ", "/ʃɜːrt/", "He bought a white shirt.", "shirt"],
  ["pants", "ズボン", "/pænts/", "These pants are comfortable.", "pants"],
  ["dress", "ドレス・服", "/dres/", "She wore a beautiful dress.", "dress"],
  ["shoe", "靴", "/ʃuː/", "My shoes are new.", "shoe"],
  ["bag", "かばん", "/bæg/", "My bag is under the table.", "bag"],
  ["watch", "時計", "/wɑːtʃ/", "My watch is accurate.", "watch"],
  ["key", "鍵", "/kiː/", "I cannot find my key.", "key"],
  ["pencil", "鉛筆", "/ˈpensəl/", "She writes with a pencil.", "pencil"],
  ["pen", "ペン", "/pen/", "Please lend me a pen.", "pen"],
  ["paper", "紙", "/ˈpeɪpər/", "Write the answer on paper.", "paper"],
  ["picture", "写真・絵", "/ˈpɪktʃər/", "This picture is beautiful.", "picture"],
  ["map", "地図", "/mæp/", "We used a map.", "map"],
  ["letter", "手紙・文字", "/ˈletər/", "I received a letter.", "letter"],
  ["movie", "映画", "/ˈmuːvi/", "They watched a movie.", "movie"],
  ["music", "音楽", "/ˈmjuːzɪk/", "I listen to music.", "music"],
  ["song", "歌", "/sɔːŋ/", "This song is popular.", "song"],
  ["game", "ゲーム", "/geɪm/", "We played a board game.", "game"],
  ["sport", "スポーツ", "/spɔːrt/", "Swimming is my favorite sport.", "sport"],
  ["ball", "ボール", "/bɔːl/", "The children kicked the ball.", "ball"],
  ["team", "チーム", "/tiːm/", "Our team won.", "team"],
  ["teacher", "教師", "/ˈtiːtʃər/", "The teacher is from London.", "teacher"],
  ["student", "学生", "/ˈstuːdənt/", "The student answered correctly.", "student"],
  ["class", "授業・クラス", "/klæs/", "The class begins at ten.", "class"],
  ["lesson", "レッスン", "/ˈlesən/", "We finished the lesson.", "lesson"],
  ["question", "質問", "/ˈkwestʃən/", "Do you have a question?", "question"],
  ["answer", "答え・回答する", "/ˈænsər/", "Please answer the question.", "answer"],
  ["problem", "問題", "/ˈprɑːbləm/", "We solved the problem.", "problem"],
  ["idea", "考え・アイデア", "/aɪˈdiːə/", "That is a good idea.", "idea"],
  ["language", "言語", "/ˈlæŋgwɪdʒ/", "English is a useful language.", "language"],
  ["word", "単語", "/wɜːrd/", "I learned a new word.", "word"],
  ["sentence", "文", "/ˈsentəns/", "Write a complete sentence.", "sentence"],
  ["story", "物語", "/ˈstɔːri/", "He told an interesting story.", "story"],
  ["news", "ニュース", "/nuːz/", "I heard the news this morning.", "news"],
  ["week", "週", "/wiːk/", "She comes once a week.", "week"],
  ["month", "月", "/mʌnθ/", "They stayed for one month.", "month"],
  ["hour", "時間", "/aʊər/", "The trip takes two hours.", "hour"],
  ["minute", "分", "/ˈmɪnɪt/", "Please wait one minute.", "minute"],
  ["second", "秒", "/ˈsekənd/", "The race lasted three seconds.", "second"],
  ["clock", "時計", "/klɑːk/", "The clock stopped.", "clock"],
  ["season", "季節", "/ˈsiːzən/", "Spring is my favorite season.", "season"],
  ["spring", "春", "/sprɪŋ/", "Flowers bloom in spring.", "spring"],
  ["summer", "夏", "/ˈsʌmər/", "It is hot in summer.", "summer"],
  ["autumn", "秋", "/ˈɔːtəm/", "Leaves turn red in autumn.", "autumn"],
  ["winter", "冬", "/ˈwɪntər/", "Winter nights are cold.", "winter"],
  ["weather", "天気", "/ˈweðər/", "The weather is nice.", "weather"],
  ["rain", "雨", "/reɪn/", "Rain is expected tomorrow.", "rain"],
  ["snow", "雪", "/snoʊ/", "Snow covered the road.", "snow"],
  ["wind", "風", "/wɪnd/", "A strong wind is blowing.", "wind"],
  ["sun", "太陽", "/sʌn/", "The sun is shining.", "sun"],
  ["moon", "月", "/muːn/", "The moon is bright.", "moon"],
  ["star", "星", "/stɑːr/", "We saw stars at night.", "star"],
  ["sky", "空", "/skaɪ/", "The sky is clear.", "sky"],
  ["sea", "海", "/siː/", "We swam in the sea.", "sea"],
  ["river", "川", "/ˈrɪvər/", "A river flows through the city.", "river"],
  ["lake", "湖", "/leɪk/", "The lake is deep.", "lake"],
  ["mountain", "山", "/ˈmaʊntən/", "We climbed a mountain.", "mountain"],
  ["forest", "森", "/ˈfɔːrɪst/", "The forest is peaceful.", "forest"],
  ["tree", "木", "/triː/", "A tall tree stands nearby.", "tree"],
  ["flower", "花", "/ˈflaʊər/", "She picked a flower.", "flower"],
  ["animal", "動物", "/ˈænəməl/", "That animal lives in Africa.", "animal"],
  ["dog", "犬", "/dɔːg/", "The dog is barking.", "dog"],
  ["cat", "猫", "/kæt/", "The cat is sleeping.", "cat"],
  ["bird", "鳥", "/bɜːrd/", "A bird is singing.", "bird"],
  ["fish", "魚", "/fɪʃ/", "We caught three fish.", "fish"],
  ["place", "場所", "/pleɪs/", "This is a quiet place.", "place"],
  ["around", "～の周りに", "/əˈraʊnd/", "We walked around the lake.", "around"],
  ["near", "近くの", "/nɪr/", "The station is near our house.", "near"],
  ["far", "遠い", "/fɑːr/", "The airport is far away.", "far"],
  ["left", "左", "/left/", "Turn left at the corner.", "left"],
  ["right", "右・正しい", "/raɪt/", "Take the right road.", "right"],
  ["up", "上へ", "/ʌp/", "Please look up.", "up"],
  ["down", "下へ", "/daʊn/", "Sit down, please.", "down"],
  ["inside", "中に", "/ɪnˈsaɪd/", "Wait inside.", "inside"],
  ["outside", "外に", "/ˌaʊtˈsaɪd/", "The dog is outside.", "outside"],
  ["before", "～の前に", "/bɪˈfɔːr/", "Eat before the movie.", "before"],
  ["after", "～の後に", "/ˈæftər/", "We rested after dinner.", "after"],
  ["always", "いつも", "/ˈɔːlweɪz/", "She always arrives early.", "always"],
  ["often", "しばしば", "/ˈɔːfən/", "They often eat together.", "often"],
  ["sometimes", "時々", "/səmˈtaɪmz/", "I sometimes walk to work.", "sometimes"],
  ["never", "決して～ない", "/ˈnevər/", "We never skip breakfast.", "never"],
  ["usually", "たいてい", "/ˈjuːʒuəli/", "I usually wake up at six.", "usually"],
  ["slow", "遅い・ゆっくり", "/sloʊ/", "Please speak slowly.", "slow"],
  ["fast", "速い", "/fæst/", "The train is fast.", "fast"],
  ["long", "長い", "/lɔːŋ/", "It was a long journey.", "long"],
  ["short", "短い", "/ʃɔːrt/", "Today is a short lesson.", "short"],
  ["high", "高い", "/haɪ/", "The building is very high.", "high"],
  ["low", "低い", "/loʊ/", "Keep your voice low.", "low"],
  ["young", "若い", "/jʌŋ/", "She looks very young.", "young"],
  ["beautiful", "美しい", "/ˈbjuːtɪfəl/", "The view is beautiful.", "beautiful"],
  ["clean", "きれいな", "/kliːn/", "Please keep the room clean.", "clean"],
  ["dirty", "汚れた", "/ˈdɜːrti/", "My shoes are dirty.", "dirty"],
  ["strong", "強い", "/strɔːŋ/", "He has strong hands.", "strong"],
  ["weak", "弱い", "/wiːk/", "I feel weak today.", "weak"],
  ["rich", "裕福な・豊かな", "/rɪtʃ/", "They live in a rich country.", "rich"],
  ["poor", "貧しい", "/pʊr/", "The poor family needed help.", "poor"],
  ["interesting", "興味深い", "/ˈɪntrəstɪŋ/", "The lesson is interesting.", "interesting"],
  ["boring", "退屈な", "/ˈbɔːrɪŋ/", "The lecture was boring.", "boring"],
  ["busy", "忙しい", "/ˈbɪzi/", "I am busy this week.", "busy"],
  ["free", "暇な・無料の", "/friː/", "Are you free tonight?", "free"],
  ["same", "同じ", "/seɪm/", "We have the same bag.", "same"],
  ["different", "違う", "/ˈdɪfrənt/", "This answer is different.", "different"],
  ["early", "早い", "/ˈɜːrli/", "She arrived early.", "early"],
  ["late", "遅い", "/leɪt/", "They were late for class.", "late"],
  ["ready", "準備できている", "/ˈredi/", "Are you ready to leave?", "ready"],
  ["safe", "安全な", "/seɪf/", "Keep away from unsafe areas.", "safe"],
  ["danger", "危険", "/ˈdeɪndʒər/", "The sign warns of danger.", "danger"],
  ["help", "助ける・助け", "/help/", "Can you help me?", "help"],
  ["buy", "買う", "/baɪ/", "I want to buy a bicycle.", "buy"],
  ["sell", "売る", "/sel/", "They sell fruit here.", "sell"],
  ["pay", "支払う", "/peɪ/", "We will pay later.", "pay"],
  ["find", "見つける", "/faɪnd/", "I found my glasses.", "find"],
  ["lose", "なくす・負ける", "/luːz/", "Do not lose your ticket.", "lose"],
  ["keep", "保つ・続ける", "/kiːp/", "Keep this letter safe.", "keep"],
  ["bring", "持って来る", "/brɪŋ/", "Please bring a jacket.", "bring"],
  ["send", "送る", "/send/", "Send me a message.", "send"],
  ["call", "呼ぶ・電話する", "/kɔːl/", "I will call you tomorrow.", "call"],
  ["ask", "尋ねる", "/æsk/", "Ask the teacher for help.", "ask"],
  ["tell", "話す・伝える", "/tel/", "Tell me the truth.", "tell"],
  ["show", "見せる", "/ʃoʊ/", "Show me the map.", "show"],
  ["meet", "会う", "/miːt/", "Let's meet at the station.", "meet"],
  ["feel", "感じる", "/fiːl/", "I feel tired.", "feel"],
  ["remember", "覚えている", "/rɪˈmembər/", "Remember this address.", "remember"],
  ["forget", "忘れる", "/fərˈget/", "Do not forget your keys.", "forget"],
  ["learn", "学ぶ", "/lɜːrn/", "We learn new words.", "learn"],
  ["study", "勉強する", "/ˈstʌdi/", "She studies every evening.", "study"],
  ["teach", "教える", "/tiːtʃ/", "He teaches mathematics.", "teach"],
  ["start", "始める", "/stɑːrt/", "The meeting starts soon.", "start"],
  ["finish", "終える", "/ˈfɪnɪʃ/", "I finished the work.", "finish"],
  ["stop", "止まる・止める", "/stɑːp/", "Stop at the red light.", "stop"],
  ["wait", "待つ", "/weɪt/", "Please wait here.", "wait"],
  ["try", "試す", "/traɪ/", "Try the new restaurant.", "try"],
  ["use", "使う", "/juːz/", "Use this tool carefully.", "use"],
  ["change", "変える・変わる", "/tʃeɪndʒ/", "The weather will change.", "change"],
  ["move", "動く・引っ越す", "/muːv/", "We move to Tokyo.", "move"],
  ["live", "住む・生きる", "/lɪv/", "I live near the park.", "live"],
  ["grow", "成長する", "/groʊ/", "The plants grow quickly.", "grow"],
  ["cook", "料理する", "/kʊk/", "My mother cooks dinner.", "cook"],
  ["wash", "洗う", "/wɑːʃ/", "Wash your hands.", "wash"],
  ["wear", "着る・身につける", "/wer/", "Wear a warm coat.", "wear"],
  ["catch", "捕まえる", "/kætʃ/", "Catch the bus on time.", "catch"],
  ["throw", "投げる", "/θroʊ/", "Throw the ball to me.", "throw"],
  ["carry", "運ぶ", "/ˈkæri/", "Carry the box carefully.", "carry"],
  ["pull", "引く", "/pʊl/", "Pull the door to open it.", "pull"],
  ["push", "押す", "/pʊʃ/", "Push the button.", "push"],
  ["fly", "飛ぶ", "/flaɪ/", "The airplane flies to Osaka.", "fly"],
  ["ride", "乗る", "/raɪd/", "I ride a bicycle.", "ride"],
  ["drive", "運転する", "/draɪv/", "He drives to work.", "drive"],
  ["swim", "泳ぐ", "/swɪm/", "She can swim well.", "swim"],
  ["jump", "跳ぶ", "/dʒʌmp/", "The cat jumped onto the table.", "jump"],
  ["dance", "踊る", "/dæns/", "They dance at the party.", "dance"],
  ["sing", "歌う", "/sɪŋ/", "The children sing a song.", "sing"],
  ["laugh", "笑う", "/læf/", "Everyone laughed.", "laugh"],
  ["cry", "泣く", "/kraɪ/", "The baby started to cry.", "cry"],
  ["smile", "笑顔・微笑む", "/smaɪl/", "She gave me a smile.", "smile"],
  ["love", "愛する", "/lʌv/", "I love my family.", "love"],
  ["like", "好き", "/laɪk/", "I like reading.", "like"],
  ["hate", "嫌う", "/heɪt/", "I hate waiting.", "hate"],
  ["hope", "望む", "/hoʊp/", "I hope you are happy.", "hope"],
  ["wish", "願う", "/wɪʃ/", "I wish you good luck.", "wish"],
  ["believe", "信じる", "/bɪˈliːv/", "I believe you.", "believe"],
  ["decide", "決める", "/dɪˈsaɪd/", "We decided to go.", "decide"],
  ["choose", "選ぶ", "/tʃuːz/", "Choose the better answer.", "choose"],
  ["agree", "賛成する", "/əˈgriː/", "I agree with you.", "agree"]
];

const seedWords = foundationalWords.map(([word, meaning, pronunciation, example, id], index) => ({
  id: `foundation-${id || index}`,
  word,
  meaning,
  pronunciation,
  example,
  interval: 0,
  repetitions: 0,
  goodCount: 0,
  ease: 2.5,
  due: ""
}));

function todayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function openDatabase() {
  if (dbReady) return dbReady;
  dbReady = new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      resolve(null);
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(DB_STORE)) {
        request.result.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbReady;
}

async function readDeviceState() {
  try {
    const db = await openDatabase();
    if (db) {
      const stored = await new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, "readonly");
        const request = transaction.objectStore(DB_STORE).get(STORAGE_KEY);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      if (stored) return stored;
    }
  } catch (error) {
    console.warn("IndexedDBからデータを読み込めませんでした。", error);
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

async function loadState() {
  const stored = await readDeviceState();
  if (stored) {
    const parsed = stored;
    parsed.words = removeDuplicateWords(parsed.words);
    if (!parsed.seedWordsAdded) {
      const existingIds = new Set(parsed.words.map((word) => word.id));
      const existingWords = new Set(parsed.words.map((word) => normalizeWord(word.word)));
      const missingSeedWords = seedWords.filter((word) =>
        !existingIds.has(word.id) && !existingWords.has(normalizeWord(word.word))
      );
      parsed.words = [...missingSeedWords, ...parsed.words];
      parsed.seedWordsAdded = true;
    }
    parsed.progress ||= {};
    parsed.history ||= {};
    parsed.reviewLog ||= {};
    return parsed;
  }
  return {
    words: seedWords,
    progress: {},
    history: {},
    reviewLog: {},
    theme: "light",
    seedWordsAdded: true
  };
}
let state = {
  words: seedWords,
  progress: {},
  history: {},
  reviewLog: {},
  theme: "light",
  seedWordsAdded: true
};
let currentIndex = 0;
let quiz = { mode: "", words: [], index: 0, correct: 0, answered: false };

const $ = (id) => document.getElementById(id);

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  openDatabase().then((db) => {
    if (!db) return;
    const transaction = db.transaction(DB_STORE, "readwrite");
    transaction.objectStore(DB_STORE).put(state, STORAGE_KEY);
  }).catch((error) => {
    console.warn("デバイスへの保存に失敗しました。", error);
  });
}

function reviewableWords() {
  return state.words.filter((word) => !word.excluded);
}

function dueWords() {
  const today = todayKey();
  return reviewableWords().filter((word) => !word.due || word.due <= today);
}

function renderLearn() {
  const due = dueWords();
  const word = due[currentIndex % Math.max(due.length, 1)];
  $("answerArea").hidden = true;
  $("ratingButtons").hidden = true;
  $("revealButton").hidden = false;

  if (!word) {
    const hasReviewableWords = reviewableWords().length > 0;
    $("wordText").textContent = hasReviewableWords ? "お疲れさま" : "復習対象なし";
    $("pronunciationText").textContent = hasReviewableWords
      ? "今日の復習は完了です"
      : "単語帳から復習対象に戻せます";
    $("wordLevel").textContent = hasReviewableWords ? "DONE" : "PAUSED";
    $("revealButton").hidden = true;
  } else {
    $("wordText").textContent = word.word;
    $("pronunciationText").textContent = word.pronunciation || "";
    $("meaningText").textContent = word.meaning;
    $("exampleText").textContent = word.example ? `“${word.example}”` : "";
    $("wordLevel").textContent = word.repetitions ? `復習 ${word.repetitions}` : "NEW";
  }
  renderOverview();
}

function renderReviewLog() {
  const todayRatings = state.reviewLog[todayKey()] || {};
  [
    ["good", "goodRatingList", "goodRatingCount"],
    ["again", "againRatingList", "againRatingCount"],
    ["hard", "hardRatingList", "hardRatingCount"]
  ].forEach(([rating, listId, countId]) => {
    const entries = todayRatings[rating] || [];
    $(countId).textContent = entries.length;
    $(listId).innerHTML = entries.length
      ? entries.map((entry) => `
        <li>
          <div><strong>${escapeHtml(entry.word)}</strong><span>${escapeHtml(entry.meaning)}</span></div>
          <button type="button" data-action="undo-rating" data-rating="${rating}" data-entry-id="${escapeHtml(entry.id || "")}" title="${entry.previousState ? "回答を取り消して、押す前の状態に戻します" : "この記録には押す前の状態が保存されていません"}" ${entry.previousState ? "" : "disabled"}>取り消す</button>
        </li>
      `).join("")
      : `<li class="rating-log-empty">まだありません</li>`;
  });
}

function renderOverview() {
  const today = todayKey();
  const learnedToday = state.progress[today] || 0;
  const percent = learnedToday > 0 ? 100 : 0;
  $("progressValue").textContent = `${learnedToday}語`;
  $("progressRing").style.setProperty("--progress", percent);
  $("dailyCount").textContent = learnedToday;
  $("goalFill").style.width = `${percent}%`;
  $("dueCount").textContent = dueWords().length;
  $("streakCount").textContent = calculateStreak();
  $("todayLabel").textContent = new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(new Date());
}

function calculateStreak() {
  let streak = 0;
  let cursor = new Date();
  while ((state.progress[todayKey(cursor)] || 0) > 0) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function scheduleWord(word, rating) {
  const today = new Date();
  const entryId = crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const previousState = {
    interval: word.interval || 0,
    repetitions: word.repetitions || 0,
    goodCount: word.goodCount || 0,
    due: word.due || "",
    excluded: Boolean(word.excluded),
    lastRatingId: word.lastRatingId || ""
  };
  if (rating === "again") {
    word.interval = 0;
    word.repetitions = 0;
  } else if (rating === "hard") {
    word.due = "";
    word.repetitions += 1;
    word.excluded = true;
  } else {
    word.repetitions += 1;
    word.goodCount = (word.goodCount || 0) + 1;
    word.interval = word.repetitions === 1 ? 1 : word.repetitions === 2 ? 3 : Math.round(word.interval * word.ease);
  }
  if (rating !== "hard") word.due = todayKey(addDays(today, word.interval));
  word.lastRatingId = entryId;
  const dateKey = todayKey(today);
  const todayRatings = state.reviewLog[dateKey] ||= { good: [], again: [], hard: [] };
  const ratedWords = todayRatings[rating] ||= [];
  ratedWords.unshift({ id: entryId, wordId: word.id, word: word.word, meaning: word.meaning, previousState });
  state.progress[todayKey()] = (state.progress[todayKey()] || 0) + 1;
  state.history[todayKey()] = (state.history[todayKey()] || 0) + 1;
  save();
  currentIndex += 1;
  renderLearn();
  renderReviewLog();
  renderStats();
  renderWords();
}

function undoRating(rating, entryId) {
  const dateKey = todayKey();
  const ratings = state.reviewLog[dateKey];
  const entries = ratings?.[rating];
  const entryIndex = entries?.findIndex((entry) => entry.id === entryId) ?? -1;
  if (entryIndex < 0) return;

  const entry = entries[entryIndex];
  if (!entry.previousState) {
    alert("この記録は押す前の状態が保存されていないため、取り消せません。");
    return;
  }

  const word = state.words.find((item) => item.id === entry.wordId);
  if (word && word.lastRatingId !== entry.id) {
    alert("この単語には後から押した回答があります。先に最新の回答を取り消してください。");
    return;
  }

  if (word) Object.assign(word, entry.previousState);
  entries.splice(entryIndex, 1);
  state.progress[dateKey] = Math.max(0, (state.progress[dateKey] || 0) - 1);
  state.history[dateKey] = Math.max(0, (state.history[dateKey] || 0) - 1);

  if (word) {
    const dueIndex = dueWords().findIndex((item) => item.id === word.id);
    if (dueIndex >= 0) currentIndex = dueIndex;
  }

  save();
  renderLearn();
  renderReviewLog();
  renderStats();
  renderWords();
}

function renderWords() {
  const query = $("searchInput").value.trim().toLowerCase();
  const words = state.words.filter((item) =>
    item.word.toLowerCase().includes(query) ||
    item.meaning.toLowerCase().includes(query)
  );
  $("deleteAllButton").disabled = state.words.length === 0;
  updateQuizAvailability();
  $("wordList").innerHTML = words.map((item) => `
    <article class="word-row${item.excluded ? " excluded" : ""}">
      <div class="word-title">
        <strong>${escapeHtml(item.word)}</strong>
        <span class="word-status ${item.goodCount >= 3 ? "mastered" : "unmastered"}">${item.goodCount >= 3 ? "習得済み" : "未習得"}</span>
        ${item.excluded ? `<span class="word-status excluded" title="復習・テストの対象外">対象外</span>` : ""}
      </div>
      <span>${escapeHtml(item.meaning)}</span>
      <div class="row-actions">
        <button type="button" data-action="edit" data-id="${item.id}" aria-label="編集">✎</button>
        <button class="word-exclusion-button" type="button" data-action="toggle-excluded" data-id="${item.id}" aria-label="${item.excluded ? "復習・テスト対象に戻す" : "復習・テストから除外する"}">${item.excluded ? "戻す" : "除外"}</button>
        <button type="button" data-action="delete" data-id="${item.id}" aria-label="削除">×</button>
      </div>
    </article>
  `).join("") || `<p class="panel-label">該当する単語がありません</p>`;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function updateQuizAvailability() {
  const words = reviewableWords();
  const meaningCount = new Set(words.map((word) => normalizeWord(word.meaning))).size;
  const meaningDisabled = meaningCount < 2;
  document.querySelector('[data-quiz-mode="meaning"]').disabled = meaningDisabled;
  document.querySelector('[data-quiz-mode="spelling"]').disabled = words.length === 0;
  $("quizAvailability").textContent = words.length === 0
    ? "テスト対象の単語がありません。単語帳から対象に戻すか、新しい単語を登録してください。"
    : meaningDisabled
      ? "意味の問題には、異なる意味を持つ対象単語が2語以上必要です。"
      : "";
}

function startQuiz(mode) {
  const words = reviewableWords();
  if (!words.length || (mode === "meaning" && new Set(words.map((word) => normalizeWord(word.meaning))).size < 2)) return;
  quiz = { mode, words: shuffle(words), index: 0, correct: 0, answered: false };
  $("quizHome").hidden = true;
  $("quizCard").hidden = false;
  renderQuizQuestion();
}

function resetQuizSession() {
  quiz = { mode: "", words: [], index: 0, correct: 0, answered: false };
  $("quizCard").hidden = true;
  $("quizHome").hidden = false;
}

function renderQuizQuestion() {
  if (quiz.index >= quiz.words.length) {
    $("quizProgress").textContent = "結果";
    $("quizType").textContent = quiz.mode === "meaning" ? "意味を答える" : "スペルを答える";
    $("quizPrompt").textContent = "テスト完了";
    $("quizChoices").hidden = true;
    $("quizSpellingArea").hidden = true;
    $("quizFeedback").textContent = "";
    $("quizNextButton").hidden = true;
    $("quizResult").hidden = false;
    $("quizScore").textContent = `${quiz.words.length}問中 ${quiz.correct}問正解`;
    return;
  }

  const word = quiz.words[quiz.index];
  quiz.answered = false;
  $("quizProgress").textContent = `${quiz.index + 1} / ${quiz.words.length}`;
  $("quizType").textContent = quiz.mode === "meaning" ? "意味を答える" : "スペルを答える";
  $("quizPrompt").textContent = quiz.mode === "meaning" ? word.word : word.meaning;
  $("quizFeedback").textContent = "";
  $("quizNextButton").hidden = true;
  $("quizResult").hidden = true;

  if (quiz.mode === "meaning") {
    const correctMeaning = normalizeWord(word.meaning);
    const alternatives = [...new Map(
      reviewableWords()
        .filter((item) => normalizeWord(item.meaning) !== correctMeaning)
        .map((item) => [normalizeWord(item.meaning), item.meaning])
    ).values()];
    const distractors = shuffle(alternatives).slice(0, 3);
    const choices = shuffle([word.meaning, ...distractors]);
    $("quizChoices").innerHTML = choices.map((meaning) =>
      `<button class="quiz-choice" type="button" data-correct="${normalizeWord(meaning) === correctMeaning}">${escapeHtml(meaning)}</button>`
    ).join("");
    $("quizChoices").hidden = false;
    $("quizSpellingArea").hidden = true;
  } else {
    $("quizChoices").hidden = true;
    $("quizSpellingArea").hidden = false;
    $("spellingInput").value = "";
    $("spellingInput").disabled = false;
    $("submitSpellingButton").disabled = false;
    $("spellingInput").focus();
  }
}

function answerQuiz(isCorrect, correctAnswer) {
  if (quiz.answered) return;
  quiz.answered = true;
  if (isCorrect) quiz.correct += 1;

state.quizStats ||= { correct: 0, total: 0 };

state.quizStats.total += 1;

if (isCorrect) {
  state.quizStats.correct += 1;
}

save();
  $("quizFeedback").textContent = isCorrect
    ? "正解です！"
    : `不正解。正解は「${correctAnswer}」です。`;
  $("quizNextButton").textContent = quiz.index === quiz.words.length - 1 ? "結果を見る" : "次の問題";
  $("quizNextButton").hidden = false;
}

function renderStats() {
  const mastered = state.words.filter((word) => word.goodCount >= 3).length;
  $("totalWords").textContent = state.words.length;
  $("masteredWords").textContent = mastered;
  const total = Object.values(state.history).reduce((sum, value) => sum + value, 0);
  const stats = state.quizStats || {
  correct: 0,
  total: 0
};

$("accuracyValue").textContent =
  stats.total > 0
    ? `${Math.round(stats.correct / stats.total * 100)}%`
    : "—";

  const dates = [];
  let weekTotal = 0;
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = addDays(new Date(), -offset);
    const key = todayKey(date);
    const count = state.history[key] || 0;
    weekTotal += count;
    dates.push({ key, count, label: new Intl.DateTimeFormat("ja-JP", { weekday: "narrow" }).format(date) });
  }
  $("weekTotal").textContent = `${weekTotal}語`;
  const max = Math.max(...dates.map((date) => date.count), 1);
  $("activityChart").innerHTML = dates.map((date) => `
    <div class="bar-wrap" title="${date.key}: ${date.count}語">
      <div class="bar" style="height:${Math.max(4, (date.count / max) * 130)}px"></div>
      <span>${date.label}</span>
    </div>
  `).join("");
}

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function normalizeWord(value) {
  return value.trim().toLocaleLowerCase();
}

function removeDuplicateWords(words) {
  const seen = new Set();
  return words.filter((item) => {
    const normalized = normalizeWord(item.word);
    if (seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

function hasDuplicateWord(word, exceptId = "") {
  const normalized = normalizeWord(word);
  return state.words.some((item) =>
    item.id !== exceptId && normalizeWord(item.word) === normalized
  );
}

function openWordDialog(word = null) {
  $("editId").value = word?.id || "";
  $("dialogTitle").textContent = word ? "単語を編集" : "単語を追加";
  $("wordInput").value = word?.word || "";
  $("meaningInput").value = word?.meaning || "";
  $("pronunciationInput").value = word?.pronunciation || "";
  $("exampleInput").value = word?.example || "";
  $("wordDialog").showModal();
  $("wordInput").focus();
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    $({ learn: "learnView", quiz: "quizView", words: "wordsView", stats: "statsView" }[tab.dataset.view]).classList.add("active");
  });
});

$("revealButton").addEventListener("click", () => {
  $("answerArea").hidden = false;
  $("revealButton").hidden = true;
  $("ratingButtons").hidden = false;
});

$("ratingButtons").addEventListener("click", (event) => {
  const rating = event.target.dataset.rating;
  if (!rating) return;
  const due = dueWords();
  const word = due[currentIndex % Math.max(due.length, 1)];
  if (word) scheduleWord(word, rating);
});
$("ratingLogGrid").addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="undo-rating"]');
  if (button && !button.disabled) undoRating(button.dataset.rating, button.dataset.entryId);
});

$("soundButton").addEventListener("click", () => {
  const due = dueWords();
  const word = due[currentIndex % Math.max(due.length, 1)];
  if (!word || !("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(word.word);
  utterance.lang = "en-US";
  speechSynthesis.speak(utterance);
});

$("addButton").addEventListener("click", () => openWordDialog());
$("generateExampleButton").addEventListener("click", async () => {
  const word = $("wordInput").value.trim();
  const meaning = $("meaningInput").value.trim();
  if (!word || !meaning) {
    alert("例文を作るには、単語と意味を入力してください。");
    return;
  }
  if ($("exampleInput").value.trim() && !confirm("現在の例文を置き換えますか？")) return;
  const button = $("generateExampleButton");
  button.disabled = true;
  button.textContent = "生成中…";
  try {
    const response = await fetch("/api/generate-example", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ word, meaning })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "例文を生成できませんでした。");
    $("exampleInput").value = result.sentence;
  } catch (error) {
    console.error("AI例文の生成に失敗しました。", error);
    alert(error.message || "例文を生成できませんでした。");
  } finally {
    button.disabled = false;
    button.textContent = "例文を自動生成";
  }






});
$("quizHome").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-quiz-mode]");
  if (button && !button.disabled) startQuiz(button.dataset.quizMode);
});
$("quizChoices").addEventListener("click", (event) => {
  const button = event.target.closest(".quiz-choice");
  if (!button || quiz.answered) return;
  $("quizChoices").querySelectorAll(".quiz-choice").forEach((choice) => {
    choice.disabled = true;
    if (choice.dataset.correct === "true") choice.classList.add("correct");
    else if (choice === button) choice.classList.add("incorrect");
  });
  answerQuiz(button.dataset.correct === "true", quiz.words[quiz.index].meaning);
});
$("submitSpellingButton").addEventListener("click", () => {
  if (quiz.answered) return;
  const answer = $("spellingInput").value;
  const word = quiz.words[quiz.index];
  answerQuiz(normalizeWord(answer) === normalizeWord(word.word), word.word);
  $("spellingInput").disabled = true;
  $("submitSpellingButton").disabled = true;
});
$("spellingInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") $("submitSpellingButton").click();
});
$("quizNextButton").addEventListener("click", () => {
  quiz.index += 1;
  renderQuizQuestion();
});
$("quizBackButton").addEventListener("click", () => {
  $("quizCard").hidden = true;
  $("quizHome").hidden = false;
});
$("quizRetryButton").addEventListener("click", () => startQuiz(quiz.mode));
$("deleteAllButton").addEventListener("click", () => {
  const count = state.words.length;
  if (!count || !confirm(`登録されている${count}語をすべて削除しますか？この操作は取り消せません。`)) return;
  state.words = [];
  state.seedWordsAdded = true;
  currentIndex = 0;
  resetQuizSession();
  save();
  renderWords();
  renderLearn();
  renderReviewLog();
  renderStats();
});
$("searchInput").addEventListener("input", renderWords);
$("dialogCloseButton").addEventListener("click", () => $("wordDialog").close());
function downloadState() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `word-keep-${todayKey()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importState(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!Array.isArray(parsed.words) || typeof parsed.progress !== "object" || typeof parsed.history !== "object") {
        throw new Error("Invalid Word Keep backup");
      }
      state = {
        words: removeDuplicateWords(parsed.words),
        progress: parsed.progress,
        history: parsed.history,
        reviewLog: parsed.reviewLog || {},
        theme: parsed.theme === "dark" ? "dark" : "light",
        seedWordsAdded: true
      };
      resetQuizSession();
      save();
      document.body.classList.toggle("dark", state.theme === "dark");
      currentIndex = 0;
      renderWords();
      renderLearn();
      renderReviewLog();
      renderStats();
    } catch (error) {
      alert("有効なWord Keepのバックアップファイルではありません。");
    }
  };
  reader.readAsText(file);
}

$("exportButton").addEventListener("click", downloadState);
$("importInput").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) importState(file);
  event.target.value = "";
});
$("importButton").addEventListener("click", () => $("importInput").click());

$("wordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const id = $("editId").value;
  const values = {
    word: $("wordInput").value.trim(),
    meaning: $("meaningInput").value.trim(),
    pronunciation: $("pronunciationInput").value.trim(),
    example: $("exampleInput").value.trim()
  };
  if (!values.word || !values.meaning) return;

  if (id) {
    if (hasDuplicateWord(values.word, id)) {
      alert(`「${values.word}」はすでに登録されています。`);
      return;
    }
    const word = state.words.find((item) => item.id === id);
    Object.assign(word, values);
  } else {
    if (hasDuplicateWord(values.word)) {
      alert(`「${values.word}」はすでに登録されています。`);
      return;
    }
    state.words.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      ...values,
      interval: 0,
      repetitions: 0,
      goodCount: 0,
      ease: 2.5,
      due: "",
      excluded: false
    });
  }
  save();
  $("wordDialog").close();
  renderWords();
  renderLearn();
  renderReviewLog();
  renderStats();
});

$("wordList").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const word = state.words.find((item) => item.id === button.dataset.id);
  if (!word) return;
  if (button.dataset.action === "edit") openWordDialog(word);
  if (button.dataset.action === "toggle-excluded") {
    word.excluded = !word.excluded;
    if (!word.excluded) word.due = "";
    resetQuizSession();
    save();
    renderWords();
    renderLearn();
    renderStats();
  }
  if (button.dataset.action === "delete" && confirm(`「${word.word}」を削除しますか？`)) {
    state.words = state.words.filter((item) => item.id !== word.id);
    resetQuizSession();
    save();
    renderWords();
    renderLearn();
    renderStats();
  }
});

$("themeButton").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  state.theme = dark ? "dark" : "light";
  save();
});

loadState().then((loadedState) => {
  state = loadedState;
  if (state.theme === "dark") document.body.classList.add("dark");
  save();
  renderWords();
  renderLearn();
  renderReviewLog();
  renderStats();
});
