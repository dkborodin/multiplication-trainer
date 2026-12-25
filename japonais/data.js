// Lessons. Every word and every manga line uses only kana already taught.
// kana: [kana, romaji, how a French child says it, how a Russian speaker says it, memory hint FR, hint RU]
const KANA_ROWS = [
[["あ","a","a","а","Un poisson pris à l'hameçon crie « Aaah ! »","Рыбка попалась на крючок и кричит «Ааа!»"],
 ["い","i","i","и","Les deux points du ï, qui ont bien grandi.","Две палочки рядом, как буква И без перекладины."],
 ["う","u","ou","у","Un fantôme penché avec son petit chapeau : « Ouuuh ! »","Привидение в шапочке: «Ууу!»"],
 ["え","e","é","э","Un ninja qui court, le bandeau au vent : « Hé ! »","Ниндзя бежит, повязка на ветру: «Эй!»"],
 ["お","o","o","о","Un golfeur a frappé. Le petit trait, c'est la balle : « Oh ! »","Гольфист ударил, чёрточка справа это мяч: «О!»"]],
[["か","ka","ka","ка","Un karatéka donne un coup de pied, et un bout de planche s'envole.","Каратист бьёт ногой, и щепка отлетает."],
 ["き","ki","ki","ки","On dirait une clé. En anglais, clé se dit « ki ».","Похоже на ключ. По-английски ключ звучит как «ки»."],
 ["く","ku","kou","ку","Le bec ouvert d'un coucou : « Cou-cou ! »","Раскрытый клюв кукушки: «Ку-ку!»"],
 ["け","ke","ké","кэ","Un quai avec sa barrière. « Quai » se dit « ké ».","Кепка висит на вешалке у стены: «ке»."],
 ["こ","ko","ko","ко","Deux cocons couchés l'un au-dessus de l'autre.","Два кота спят друг над другом: «ко»."]],
[["さ","sa","sa","са","Un sabre qui tranche de travers : « Sa ! »","Сабля, которой взмахнули: «Са!»"],
 ["し","shi","chi","си (щи)","La queue d'un chiot, qui remonte au bout : « chi ».","Рыболовный крючок в синем море: «си»."],
 ["す","su","sou","су","Une boucle qui pend sous une barre : « sou ».","Сушка висит на нитке: «су»."],
 ["せ","se","sé","сэ","Une bouche avec une grande dent : « C'est bon ! »","Рот с большим зубом хочет съесть сельдь: «се»."],
 ["そ","so","so","со","Un zigzag qui saute dans tous les sens : « saut ».","Зигзаг, как полёт совы: «со»."]],
[["た","ta","ta","та","Un « t » à gauche, un petit « a » à droite : « ta ».","Слева латинская t, справа будто маленькая a: «та»."],
 ["ち","chi","tchi","ти (чи)","On dirait un 5. Cinq amis éternuent : « Atchi ! »","Похоже на цифру 5. Пятеро чихают: «Апчи!»"],
 ["つ","tsu","tsou","цу","Une grande vague : un tsunami !","Большая волна: цунами!"],
 ["て","te","té","тэ","La lettre T avec un pied tout courbé.","Буква Т с изогнутой ножкой."],
 ["と","to","to","то","Un taureau avec sa corne : « tau ».","Кусок торта со свечкой: «то»."]],
[["な","na","na","на","Une corde bien nouée : « Na ! »","Узел на верёвке: «На, держи!»"],
 ["に","ni","ni","ни","À gauche un tronc, à droite un nid.","Слева иголка, справа две нитки: «ни»."],
 ["ぬ","nu","nou","ну","Des nouilles tout emmêlées : « nou ».","Ну и запуталась лапша: «ну»!"],
 ["ね","ne","né","нэ","Un chat avec sa queue enroulée. Chat se dit « néko ».","Кошка с закрученным хвостом. Кошка по-японски «нэко»."],
 ["の","no","no","но","Un panneau d'interdiction : « No ! »","Круглый нос: «но»."]],
[["は","ha","ha (h soufflé)","ха","Quelqu'un rit à côté d'un poteau : « Ha ha ! »","Кто-то хохочет у столба: «Ха-ха!»"],
 ["ひ","hi","hi (h soufflé)","хи","Un immense sourire : « Hi hi ! »","Огромная улыбка: «Хи-хи!»"],
 ["ふ","fu","fou (tout doux)","фу","Le mont Fuji entre ses nuages.","Гора Фудзи среди облаков."],
 ["へ","he","hé (h soufflé)","хэ","Une petite montagne. L'écho répond : « Hé ! »","Горка. Крикни с неё: «Хэй!»"],
 ["ほ","ho","ho (h soufflé)","хо","は avec un bonnet de père Noël : « Ho ho ho ! »","は в шапке Деда Мороза: «Хо-хо-хо!»"]],
[["ま","ma","ma","ма","Un mât avec deux voiles et une boucle de corde.","Мачта с двумя реями и петлёй каната."],
 ["み","mi","mi","ми","On dirait 21 : « minuit vingt et une ».","Похоже на 21: «Мишке 21 год»."],
 ["む","mu","mou","му","Une vache avec sa queue en boucle : « Mou ! »","Корова с хвостом-колечком: «Му!»"],
 ["め","me","mé","мэ","Un œil maquillé. En japonais, œil se dit justement « mé ».","Накрашенный глаз. Глаз по-японски так и будет: «мэ»."],
 ["も","mo","mo","мо","Un hameçon し avec deux vers, pour pêcher une morue.","Крючок し с двумя червяками, ловим рыбу в море."]],
[["や","ya","ya","я","Un yak avec ses cornes.","Як с рогами. «Як» начинается с «я»."],
 ["ゆ","yu","you","ю","Un poisson qui fait demi-tour : « Youhou ! »","Рыбка крутится, как юла: «ю»."],
 ["よ","yo","yo","ё","Un yo-yo au bout de son fil.","Йо-йо на верёвочке."]],
[["ら","ra","ra (entre r et l)","ра","Un rat assis, une miette au-dessus du nez.","Рак с поднятой клешнёй: «ра»."],
 ["り","ri","ri (entre r et l)","ри","Deux rideaux qui pendent.","Два стебля риса."],
 ["る","ru","rou (entre r et l)","ру","Une route avec un rond-point au bout.","Дорога с петлёй: крути руль!"],
 ["れ","re","ré (entre r et l)","рэ","Quelqu'un repart, la jambe tendue : « ré ».","Река огибает столб и убегает: «рэ»."],
 ["ろ","ro","ro (entre r et l)","ро","Comme る sans le rond-point : un rocher bloque la route.","Как る, но без петли: дорога ровная."]],
[["わ","wa","wa","ва","Un gros ventre tout rond : « Waouh ! »","Большой круглый живот: «Вааа!»"],
 ["を","wo","o","о","Quelqu'un entre dans l'eau : « o ».","Кто-то шагает в холодную воду: «О!»"],
 ["ん","n","n","н","Un « n » écrit à la main.","Рукописная латинская n."]],
[["が","ga","ga","га","か + deux petits traits : « k » devient « g ».","か + две чёрточки: «к» становится «г»."],
 ["ざ","za","dza","дза","さ + deux petits traits : « s » devient « z ».","さ + две чёрточки: «с» становится «дз»."],
 ["だ","da","da","да","た + deux petits traits : « t » devient « d ».","た + две чёрточки: «т» становится «д»."],
 ["ば","ba","ba","ба","は + deux petits traits : « h » devient « b ».","は + две чёрточки: «х» становится «б»."],
 ["ぱ","pa","pa","па","は + un petit rond : « h » devient « p ». Une bulle qui fait « pa ! »","は + кружок: «х» становится «п»."]]
];
// words: [kana, spelling given to the voice, FR, RU, picture name]
const WORD_ROWS = [
[["いえ","家","maison","дом","House"],["あお","青","bleu","синий","Blue circle"],["うえ","上","en haut","наверху","Up arrow"],["え","絵","image","картинка","Framed picture"],["あい","愛","amour","любовь","Red heart"],["いいえ","いいえ","non","нет","Cross mark"]],
[["き","木","arbre","дерево","Deciduous tree"],["かお","顔","visage","лицо","Slightly smiling face"],["あか","赤","rouge","красный","Red circle"],["えき","駅","gare","вокзал","Station"],["こえ","声","voix","голос","Speaking head"],["いか","イカ","calamar","кальмар","Squid"],["いけ","池","étang","пруд","Duck"],["かく","書く","écrire","писать","Pencil"]],
[["すし","寿司","sushi","суши","Sushi"],["かさ","傘","parapluie","зонт","Umbrella"],["いす","椅子","chaise","стул","Chair"],["あさ","朝","matin","утро","Sunrise"],["うし","牛","vache","корова","Cow face"],["おいしい","美味しい","délicieux","вкусно","Face savoring food"],["すき","好き","j'aime","нравится","Smiling face with heart-eyes"],["せかい","世界","monde","мир","Globe showing asia-australia"],["うそ","嘘","mensonge","враньё","Lying face"]],
[["て","手","main","рука","Hand with fingers splayed"],["くつ","靴","chaussure","ботинок","Running shoe"],["つき","月","lune","луна","Crescent moon"],["たこ","タコ","pieuvre","осьминог","Octopus"],["うた","歌","chanson","песня","Musical notes"],["とけい","時計","horloge","часы","Alarm clock"],["いち","一","un (1)","один","Keycap 1"],["たすけて","助けて","au secours","помогите","Ring buoy"]],
[["ねこ","猫","chat","кошка","Cat face"],["いぬ","犬","chien","собака","Dog face"],["さかな","魚","poisson","рыба","Fish"],["きつね","狐","renard","лиса","Fox"],["なに","何","quoi","что","Red question mark"],["なつ","夏","été","лето","Beach with umbrella"],["にく","肉","viande","мясо","Meat on bone"],["きのこ","キノコ","champignon","гриб","Mushroom"]],
[["はな","花","fleur","цветок","Tulip"],["ほし","星","étoile","звезда","Star"],["ふね","船","bateau","корабль","Sailboat"],["ひ","火","feu","огонь","Fire"],["ひと","人","personne","человек","Bust in silhouette"],["はい","はい","oui","да","Check mark button"],["へいき","平気","ça va","всё в порядке","Smiling face with sunglasses"]],
[["みみ","耳","oreille","ухо","Ear"],["うみ","海","mer","море","Water wave"],["あめ","雨","pluie","дождь","Cloud with rain"],["むし","虫","insecte","жук","Lady beetle"],["もも","桃","pêche","персик","Peach"],["め","目","œil","глаз","Eye"],["まち","町","ville","город","Cityscape"],["なまえ","名前","nom","имя","Name badge"]],
[["ゆき","雪","neige","снег","Snowflake"],["やま","山","montagne","гора","Snow-capped mountain"],["ゆめ","夢","rêve","сон, мечта","Thought balloon"],["つよい","強い","fort","сильный","Flexed biceps"],["おはよう","おはよう","bonjour (le matin)","доброе утро","Sun with face"],["おやすみ","おやすみ","bonne nuit","спокойной ночи","Sleeping face"]],
[["とり","鳥","oiseau","птица","Bird"],["さくら","桜","fleur de cerisier","сакура","Cherry blossom"],["そら","空","ciel","небо","Sun behind cloud"],["よる","夜","nuit","ночь","Night with stars"],["くるま","車","voiture","машина","Automobile"],["しろ","城","château","замок","Japanese castle"],["きれい","綺麗","joli","красиво","Sparkles"],["さようなら","さようなら","au revoir","до свидания","Waving hand"]],
[["わに","ワニ","crocodile","крокодил","Crocodile"],["ほん","本","livre","книга","Open book"],["かわいい","可愛い","mignon","милый","Rabbit face"],["にほん","日本","Japon","Япония","Map of japan"],["せんせい","先生","professeur","учитель","Teacher"],["みかん","みかん","mandarine","мандарин","Tangerine"],["こんにちは","こんにちは","bonjour","здравствуйте","Handshake"],["ほんをよむ","本を読む","lire un livre","читать книгу","Books"]],
[["ともだち","友達","ami","друг","People hugging"],["ありがとう","ありがとう","merci","спасибо","Folded hands"],["えがお","笑顔","sourire","улыбка","Beaming face with smiling eyes"],["かばん","かばん","sac","сумка","Backpack"],["だめ","だめ","interdit","нельзя","No entry"],["ぱちぱち","パチパチ","clap clap","хлоп-хлоп","Clapping hands"],["ざわざわ","ザワザワ","brouhaha","гул толпы","Busts in silhouette"]]
];
const EXTRA_KANA = ["がぎぐげご","ざじずぜぞ","だぢづでど","ばびぶべぼ","ぱぴぷぺぽ"];
const EXTRA_ROMAJI = ["ga gi gu ge go","za ji zu ze zo","da ji zu de do","ba bi bu be bo","pa pi pu pe po"];
// notes shown once under a word
const NOTES = {
 "こんにちは":["Ici, は se lit « wa ». C'est l'exception la plus connue du japonais.","Здесь は читается «ва». Это самое известное исключение."],
 "ほんをよむ":["を sert à montrer ce qu'on lit, ce qu'on mange, ce qu'on regarde…","を показывает, что именно мы читаем, едим, смотрим…"],
 "とけい":["« ei » se lit comme un long « é ».","«ei» читается как долгое «э»."],
 "おはよう":["« ou » se lit comme un long « o ».","«ou» читается как долгое «о»."]
};
// manga pages. panel: w = wide; q = she chooses the line. bubble: [kana, voice text, FR, RU, x, y, tail x, tail y, shout]
const PAGES = [
 {t:["Le livre vide","Пустая книга"],p:[
  {w:1,s:"book",c:["Un soir, {n} trouve un vieux manga. Toutes les pages sont vides !","Однажды вечером {n} находит старую мангу. Все страницы пустые!"],b:["え？","え？","Hein ?","Что?",205,46,168,78]},
  {s:"pop",c:["Un petit renard blanc sort du livre.","Из книги выскакивает белый лисёнок."],b:["あ！","あ！","Ah !","А!",40,38,62,66,1]},
  {s:"kon",c:["Il s'appelle Kon. Il regarde partout.","Его зовут Кон. Он озирается."],b:["いえ？","家？","Une maison ?","Дом?",100,36,82,64],q:["あお？","うえ？"]}]},
 {t:["Le train de nuit","Ночной поезд"],p:[
  {w:1,s:"train",c:["Les mots se sont envolés ! Kon sait où les suivre.","Слова улетели! Кон знает, где их искать."],b:["えき！","駅！","La gare !","Вокзал!",92,40,70,72],q:["いか！","かお！"]},
  {s:"redtree",c:["Par la fenêtre, tout défile.","За окном всё мелькает."],b:["あかい き！","赤い木！","Un arbre rouge !","Красное дерево!",75,30,50,74]},
  {s:"ear",c:["Soudain, {n} entend quelqu'un.","Вдруг {n} кого-то слышит."],b:["こえ？","声？","Une voix ?","Голос?",105,34,84,64],q:["いけ？","あか？"]}]},
 {t:["Le pique-nique","Пикник"],p:[
  {w:1,s:"cow",c:["C'est une vache ! Elle partage son repas.","Это корова! Она делится обедом."],b:["すし！","寿司！","Des sushis !","Суши!",150,34,190,62],q:["いす！","うそ！"]},
  {s:"eat",c:["{n} goûte.","{n} пробует."],b:["おいしい！","美味しい！","C'est délicieux !","Как вкусно!",76,30,74,60],q:["うし！","せかい！"]},
  {s:"konlove",c:["Kon en a déjà mangé six.","Кон уже съел шесть штук."],b:["すき！","好き！","J'adore !","Обожаю!",40,34,60,66,1]}]},
 {t:["La voix dans l'eau","Голос из воды"],p:[
  {w:1,s:"octo",c:["La nuit tombe. Quelqu'un est coincé dans les filets.","Наступает ночь. Кто-то запутался в сетях."],b:["たすけて！","助けて！","Au secours !","Помогите!",110,38,160,78,1]},
  {s:"girlsea",c:["{n} se penche.","{n} наклоняется."],b:["たこ？","タコ？","Une pieuvre ?","Осьминог?",102,34,84,62],q:["くつ？","とけい？"]},
  {s:"hand",c:["{n} tend la main à la pieuvre.","{n} протягивает руку осьминогу."],b:["て！","手！","Ta main !","Руку!",42,34,54,66],q:["つき！","うた！"]}]},
 {t:["Le chat pêcheur","Кот-рыбак"],p:[
  {w:1,s:"cat",c:["Au port, quelqu'un vend du poisson.","В порту кто-то продаёт рыбу."],b:["ねこ？","猫？","Un chat ?","Кот?",110,38,82,70],q:["きのこ？","にく？"]},
  {s:"catlook",c:["Le chat regarde Kon de travers.","Кот косится на Кона."],b:["いぬ？","犬？","Un chien ?","Собака?",42,34,62,64]},
  {s:"konangry",c:["Kon est très vexé.","Кон страшно обижен."],b:["きつね！","狐！","Un renard !","Лис!",76,32,76,64,1],q:["さかな！","なつ！"]}]},
 {t:["Sous les étoiles","Под звёздами"],p:[
  {w:1,s:"boat",c:["Pour s'excuser, le chat leur prête son bateau.","В знак извинения кот даёт им свою лодку."],b:["ほし！","星！","Une étoile !","Звезда!",200,44,166,74],q:["はな！","ひ！"]},
  {s:"konworry",c:["Les vagues grandissent.","Волны растут."],b:["へいき？","平気？","Ça va ?","Ты в порядке?",96,32,82,62]},
  {s:"girlbrave",c:["{n} n'a pas peur.","{n} не боится."],b:["はい！","はい！","Oui !","Да!",40,34,58,64],q:["ふね！","いいえ！"]}]},
 {t:["La pêche géante","Гигантский персик"],p:[
  {w:1,s:"storm",c:["Le ciel devient tout noir.","Небо темнеет."],b:["あめ！","雨！","La pluie !","Дождь!",205,44,168,74],q:["むし！","まち！"]},
  {s:"wetkon",c:["Kon déteste être mouillé.","Кон терпеть не может мокнуть."],b:["みみ…","耳…","Mes oreilles…","Мои уши…",42,34,60,62]},
  {s:"peach",c:["Une pêche géante flotte vers eux. Elle parle !","К ним плывёт гигантский персик. И говорит!"],b:["なまえ？","名前？","Ton nom ?","Как тебя зовут?",76,30,76,58],q:["うみ？","もも？"]}]},
 {t:["La montagne blanche","Белая гора"],p:[
  {w:1,s:"snow",c:["La pêche les dépose au pied d'une montagne.","Персик высаживает их у подножия горы."],b:["ゆき！","雪！","La neige !","Снег!",205,42,170,74],q:["ゆめ！","やま！"]},
  {s:"konsleep",c:["Kon n'en peut plus.","Кон совсем устал."],b:["おやすみ…","おやすみ","Bonne nuit…","Спокойной ночи…",76,30,80,66],q:["つよい…","おはよう…"]},
  {s:"morning",c:["Le lendemain, grand soleil.","На следующий день светит солнце."],b:["おはよう！","おはよう！","Bonjour !","Доброе утро!",76,30,72,62]}]},
 {t:["Le château du ciel","Небесный замок"],p:[
  {w:1,s:"castle",c:["Au sommet, au-dessus des nuages…","На вершине, над облаками…"],b:["しろ！","城！","Un château !","Замок!",96,44,72,76],q:["とり！","くるま！"]},
  {s:"sakura",c:["Des pétales volent partout.","Повсюду кружат лепестки."],b:["きれい！","綺麗！","Que c'est joli !","Как красиво!",96,32,82,62],q:["よる！","さようなら！"]},
  {s:"konpoint",c:["Kon montre la grande porte. Les mots perdus sont là !","Кон показывает на ворота. Потерянные слова там!"],b:["これ！","これ！","C'est ça !","Вот оно!",42,34,60,64,1]}]},
 {t:["Le gardien des mots","Хранитель слов"],p:[
  {w:1,s:"croc",c:["Derrière la porte, quelqu'un lit.","За дверью кто-то читает."],b:["こんにちは。","こんにちは","Bonjour.","Здравствуйте.",140,36,186,64]},
  {s:"konshock",c:["Kon recule d'un bond.","Кон отскакивает."],b:["わに？！","ワニ？！","Un crocodile ?!","Крокодил?!",76,30,76,62,1],q:["みかん？！","かわいい？！"]},
  {s:"crocproud",c:["Le crocodile remet ses lunettes.","Крокодил поправляет очки."],b:["せんせい！","先生！","Professeur !","Учитель!",76,30,76,60],q:["にほん！","ほん！"]},
  {w:1,s:"read",c:["Pour ouvrir le coffre à mots, il faut réussir une chose.","Чтобы открыть сундук со словами, нужно сделать одно дело."],b:["ほんをよむ！","本を読む！","Lire un livre !","Прочитать книгу!",195,40,150,72]}]},
 {t:["La dernière page","Последняя страница"],p:[
  {w:1,s:"clap",c:["{n} lit tout, sans aide. Le crocodile applaudit !","{n} читает всё без подсказок. Крокодил хлопает!"],b:["ぱちぱち","パチパチ","Clap clap","Хлоп-хлоп",150,34,196,64]},
  {s:"thanks",c:["Il rend tous les mots au manga.","Он возвращает манге все слова."],b:["ありがとう！","ありがとう！","Merci !","Спасибо!",76,30,74,60],q:["さようなら！","こんにちは！"]},
  {s:"hug",c:["Kon saute dans ses bras.","Кон прыгает в объятия."],b:["ともだち！","友達！","Amis !","Друзья!",76,28,96,66],q:["かばん！","だめ！"]},
  {w:1,s:"end",c:["Le manga est de nouveau plein de mots. Et maintenant, {n} sait les lire. Fin !","Манга снова полна слов. И теперь {n} умеет их читать. Конец!"],b:["おやすみ、こん。","おやすみ、コン。","Bonne nuit, Kon.","Спокойной ночи, Кон.",205,42,168,76]}]}
];
// the word that follows each sign when it is spoken: "ka... kasa". Only signs already taught
const ANCHOR = {};
KANA_ROWS.forEach((r, c) => r.forEach(([k]) => {
  const w = [...WORD_ROWS[c], ...WORD_ROWS.slice(0, c).reverse().flat()].map(x => x[0]).filter(x => x.length > 1);
  ANCHOR[k] = w.find(x => x[0] === k) || w.find(x => x.includes(k));
}));
