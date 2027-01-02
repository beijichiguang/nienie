import asyncio
import os
import edge_tts

BASE_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "audio")

# Four distinct, natural neural voice profiles
VOICE_PROFILES = {
    "boy": {
        "zh": "zh-CN-YunxiaNeural",      # Cute, lively little boy voice
        "zh_rate": "-4%",
        "zh_pitch": "+0Hz",
        "en": "en-US-AnaNeural",         # Natural child English voice
        "en_rate": "-6%",
        "en_pitch": "-4Hz",
    },
    "girl": {
        "zh": "zh-CN-XiaoyiNeural",      # Lively, sweet cartoon little girl voice
        "zh_rate": "-4%",
        "zh_pitch": "+0Hz",
        "en": "en-US-AnaNeural",         # Sweet natural child English voice
        "en_rate": "-8%",
        "en_pitch": "+0Hz",
    },
    "adult": {
        "zh": "zh-CN-XiaoxiaoNeural",    # Warm, gentle storybook adult female narrator
        "zh_rate": "-4%",
        "zh_pitch": "+0Hz",
        "en": "en-US-AvaNeural",         # Caring, expressive natural adult female English
        "en_rate": "-8%",
        "en_pitch": "+0Hz",
    },
    "adult_male": {
        "zh": "zh-CN-YunxiNeural",       # Warm, sunny, friendly adult male narrator
        "zh_rate": "-4%",
        "zh_pitch": "+0Hz",
        "en": "en-US-AndrewNeural",      # Warm, authentic natural adult male English
        "en_rate": "-8%",
        "en_pitch": "+0Hz",
    },
}

ITEMS = [
    ("excavator", "挖掘机", "Excavator", "挖掘机，长长的手臂会挖土，咔嚓咔嚓真厉害！"),
    ("mixer", "搅拌车", "Mixer truck", "搅拌车，大肚子转呀转，把水泥搅得匀匀的！"),
    ("crane", "吊车", "Crane", "吊车，高高伸出长吊臂，帮大家把重物吊起来！"),
    ("firetruck", "消防车", "Fire truck", "消防车，呜哇呜哇，红色消防车去帮忙灭火啦！"),
    ("car", "小汽车", "Car", "小汽车，嘀嘀嘀，四个轮子跑得快，带宝宝去兜风！"),
    ("airplane", "飞机", "Airplane", "小飞机，张开大翅膀，嗖的一声飞到云朵上面！"),
    ("strawberry", "草莓", "Strawberry", "小草莓，红彤彤的戴着绿帽子，咬一口酸酸甜甜！"),
    ("watermelon", "西瓜", "Watermelon", "大西瓜，绿绿的外皮红红的瓤，吃起来甜丝丝！"),
    ("apple", "苹果", "Apple", "红苹果，圆圆滚滚亮晶晶，咬起来脆脆响！"),
    ("sunflower", "向日葵", "Sunflower", "向日葵，金黄色的花瓣像小太阳，最喜欢晒太阳啦！"),
    ("cactus", "仙人掌", "Cactus", "仙人掌，绿绿的身上有小刺，住在沙漠也不怕渴！"),
    ("clover", "四叶草", "Clover", "四叶草，四片爱心小叶子，带来满满的好运气！"),
    ("burj_khalifa", "哈利法塔", "Burj Khalifa", "哈利法塔，世界第一高的摩天大楼，尖尖的塔顶摸到了白云！"),
    ("shanghai_tower", "上海中心大厦", "Shanghai Tower", "上海中心大厦，像一条会旋转的玻璃巨龙，高高耸立在蓝天里！"),
    ("empire_state", "帝国大厦", "Empire State Building", "帝国大厦，戴着高高的银色尖帽子，像一位神气的巨人！"),
    ("petronas_towers", "双子塔", "Petronas Towers", "吉隆坡双子塔，两座一模一样的高楼手拉手，中间还有空中走廊！"),
]

LEARN_NUMS = [
    (1, "一", "数字一，一颗小星星！"),
    (2, "二", "数字二，两颗小草莓！"),
    (3, "三", "数字三，三辆小挖机！"),
    (4, "四", "数字四，四朵向日葵！"),
    (5, "五", "数字五，五个红苹果！"),
    (6, "六", "数字六，六颗小星星！"),
    (7, "七", "数字七，七颗小草莓！"),
    (8, "八", "数字八，八辆小挖机！"),
    (9, "九", "数字九，九朵向日葵！"),
    (10, "十", "数字十，十个红苹果！"),
]


def build_clips_for_profile(profile_id, cfg):
    zh_v = cfg["zh"]
    en_v = cfg["en"]
    zh_r = cfg["zh_rate"]
    zh_p = cfg["zh_pitch"]
    en_r = cfg["en_rate"]
    en_p = cfg["en_pitch"]

    clips = [
        ("welcome_default", "你好呀小宝贝！今天想去哪颗小星球玩呀？", zh_v, zh_r, zh_p),
        ("welcome_generic", "你好呀，欢迎回来！今天想去哪颗小星球玩呀？", zh_v, zh_r, zh_p),
        ("go_math", "好耶，出发去数学星球啦！", zh_v, "+0%", zh_p),
        ("go_recognition", "好耶，出发去认知星球啦！", zh_v, "+0%", zh_p),
        ("cat_construction", "工程车！", zh_v, "-2%", zh_p),
        ("cat_vehicles", "交通工具！", zh_v, "-2%", zh_p),
        ("cat_fruits", "好吃的水果！", zh_v, "-2%", zh_p),
        ("cat_plants", "漂亮的植物！", zh_v, "-2%", zh_p),
        ("cat_skyscrapers", "高高的摩天大楼！", zh_v, "-2%", zh_p),
        ("math_ask_0", "数一数，这里一共有几颗小星星呀？", zh_v, zh_r, zh_p),
        ("math_ask_1", "数一数，这里一共有几颗小草莓呀？", zh_v, zh_r, zh_p),
        ("math_ask_2", "数一数，这里一共有几辆小挖机呀？", zh_v, zh_r, zh_p),
        ("math_ask_3", "数一数，这里一共有几朵向日葵呀？", zh_v, zh_r, zh_p),
        ("math_ask_4", "数一数，这里一共有几个红苹果呀？", zh_v, zh_r, zh_p),
        ("compare_ask_bigger", "比一比，哪一个更大呀？", zh_v, zh_r, zh_p),
        ("compare_ask_smaller", "比一比，哪一个更小呀？", zh_v, zh_r, zh_p),
        ("compare_retry_bigger", "再仔细看看哦，哪一个长得更大呀！", zh_v, zh_r, zh_p),
        ("compare_retry_smaller", "再仔细看看哦，哪一个长得更小呀！", zh_v, zh_r, zh_p),
        # Universal reusable comparison voice pool (works for 2/3/4 choices & any visual item!)
        ("cmp_biggest", "找一找，哪一个最大呀？", zh_v, zh_r, zh_p),
        ("cmp_smallest", "找一找，哪一个最小呀？", zh_v, zh_r, zh_p),
        ("cmp_tallest", "找一找，哪一个最高呀？", zh_v, zh_r, zh_p),
        ("cmp_shortest", "找一找，哪一个最矮呀？", zh_v, zh_r, zh_p),
        ("cmp_most", "数一数，哪一个最多呀？", zh_v, zh_r, zh_p),
        ("cmp_least", "数一数，哪一个最少呀？", zh_v, zh_r, zh_p),
        ("cmp_thickest", "比一比，哪一个最粗呀？", zh_v, zh_r, zh_p),
        ("cmp_thinnest", "比一比，哪一个最细呀？", zh_v, zh_r, zh_p),
        ("cmp_straight", "找一找，哪一条是直线呀？", zh_v, zh_r, zh_p),
        ("cmp_curved", "找一找，哪一条是弯弯的线呀？", zh_v, zh_r, zh_p),
        ("cmp_color_red", "找一找，哪一个是红色的呀？", zh_v, zh_r, zh_p),
        ("cmp_color_yellow", "找一找，哪一个是黄色的呀？", zh_v, zh_r, zh_p),
        ("cmp_color_blue", "找一找，哪一个是蓝色的呀？", zh_v, zh_r, zh_p),
        ("cmp_color_green", "找一找，哪一个是绿色的呀？", zh_v, zh_r, zh_p),
        ("cmp_color_orange", "找一找，哪一个是橙色的呀？", zh_v, zh_r, zh_p),
        ("cmp_color_purple", "找一找，哪一个是紫色的呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_circle", "找一找，哪一个是圆形呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_square", "找一找，哪一个是正方形呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_triangle", "找一找，哪一个是三角形呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_rectangle", "找一找，哪一个是长方形呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_star", "找一找，哪一个是五角星呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_heart", "找一找，哪一个是爱心呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_oval", "找一找，哪一个是椭圆形呀？", zh_v, zh_r, zh_p),
        ("cmp_shape_diamond", "找一找，哪一个是菱形呀？", zh_v, zh_r, zh_p),
        ("fromzero_sky_1", "第一步，画蓝图测地！工程师叔叔阿姨先在公园草地上插好标杆，展开全息高楼设计蓝图！", zh_v, zh_r, zh_p),
        ("fromzero_sky_2", "第二步，围起安全工地！四周立起黄黑安全围挡和警示灯，摆好工地办公室，保证大家安全！", zh_v, zh_r, zh_p),
        ("fromzero_sky_3", "第三步，挖掘机挖基坑！两台大挖掘机挥动液压手臂分层挖出深基坑，翻斗车把泥土运走！", zh_v, zh_r, zh_p),
        ("fromzero_sky_4", "第四步，打桩机打深桩！高大的旋挖打桩机把一根根钢筋水泥深桩打进地底，像大树扎下深根！", zh_v, zh_r, zh_p),
        ("fromzero_sky_5", "第五步，搅拌车灌水泥！铺好密密麻麻的钢筋网，搅拌车和泵车把混凝土灌满基坑凝成厚底板！", zh_v, zh_r, zh_p),
        ("fromzero_sky_6", "第六步，竖起超高大塔吊！坚固地基上竖起高耸入云的黄色大塔吊，准备好把沉重钢梁吊上天空！", zh_v, zh_r, zh_p),
        ("fromzero_sky_7", "第七步，吊装钢铁骨架！大塔吊把蓝银色钢铁横梁一根根吊装到位，焊出高楼结实的钢铁骨头！", zh_v, zh_r, zh_p),
        ("fromzero_sky_8", "第八步，一层层拔地而起！挂好安全防护网，混凝土楼板和钢铁骨架一层一层节节长高！", zh_v, zh_r, zh_p),
        ("fromzero_sky_9", "第九步，装玻璃幕墙封顶！拆掉防护网，大塔吊把最后一块透亮玻璃幕墙吊装到顶层，高楼主体封顶啦！", zh_v, zh_r, zh_p),
        ("fromzero_sky_10", "第十步，拆塔吊清工地完工！大塔吊、围挡和工地杂物全部清理干净，铺好广场与草坪，高楼正式完工啦！", zh_v, zh_r, zh_p),
        ("go_commander", "好耶，出发去小小指挥官星球啦！", zh_v, "+0%", zh_p),
        ("cmd_seq_ask", "小小指挥官，请你按先后顺序，把每一步排好吧！", zh_v, zh_r, zh_p),
        ("cmd_seq_ok", "太厉害啦！步骤排得清清楚楚，真是个小小指挥官！", zh_v, "+0%", zh_p),
        ("cmd_seq_wrong", "有一点点小顺序不对哦，把红框的步骤点出来调整一下吧！", zh_v, zh_r, zh_p),
        ("cmd_path_ask", "小小指挥官，用方向箭头排好路线，指挥小车拿到星星吧！", zh_v, zh_r, zh_p),
        ("cmd_path_bump", "哎呀，前面走不通啦！调整一下方向指令再试试吧！", zh_v, zh_r, zh_p),
        ("cmd_path_short", "还差一点点就到终点啦，再多加几步方向指令吧！", zh_v, zh_r, zh_p),
        ("cmd_path_ok", "太棒啦！小车按你的指令顺利到达终点啦！", zh_v, "+0%", zh_p),
        ("cmd_topic_0", "种一朵向日葵，先做什么，再做什么呀？", zh_v, zh_r, zh_p),
        ("cmd_topic_1", "早晨刷牙洗脸，先做什么，再做什么呀？", zh_v, zh_r, zh_p),
        ("cmd_topic_2", "动手做三明治，先做什么，再做什么呀？", zh_v, zh_r, zh_p),
        ("cmd_topic_3", "盖起高楼大厦，先做什么，再做什么呀？", zh_v, zh_r, zh_p),
        ("cmd_topic_4", "吃苹果前要做什么？按顺序排一排吧！", zh_v, zh_r, zh_p),
        ("cmd_topic_5", "小雨滴的旅行，先发生什么，再发生什么呀？", zh_v, zh_r, zh_p),
        ("go_experiment", "好耶，出发去猜猜会怎样科学实验室啦！", zh_v, "+0%", zh_p),
        ("exp_retry", "没关系哦，小科学家也要多猜几次，再仔细想想会怎样呢？", zh_v, zh_r, zh_p),
        ("exp_q_1", "猜一猜，把冰块放在暖暖的大太阳下面，过一会儿会怎样呀？", zh_v, zh_r, zh_p),
        ("exp_res_1", "答对啦！太阳暖暖的热量会把冰块融化成水，温度升高冰就会变回液体哦！", zh_v, zh_r, zh_p),
        ("exp_q_2", "猜一猜，每天给花盆里的小种子浇水晒太阳，它会变成什么样呀？", zh_v, zh_r, zh_p),
        ("exp_res_2", "答对啦！小种子喝了水、晒了太阳，就能吸收营养发芽长大开出漂亮的花！", zh_v, zh_r, zh_p),
        ("exp_q_3", "猜一猜，把沉甸甸的大石头放进水盆里，它会怎样呀？", zh_v, zh_r, zh_p),
        ("exp_res_3", "答对啦！石头比水重得多，水托不住它，所以会噗通一下沉到水底哦！", zh_v, zh_r, zh_p),
        ("exp_q_4", "猜一猜，把轻飘飘的橡皮小黄鸭放进水盆里，它会怎样呀？", zh_v, zh_r, zh_p),
        ("exp_res_4", "答对啦！小黄鸭又轻又空心，水的浮力能稳稳托住它，所以它浮在水面上游呀游！", zh_v, zh_r, zh_p),
        ("exp_q_5", "猜一猜，把蓝色颜料和黄色颜料倒在一起搅一搅，会变成什么颜色呀？", zh_v, zh_r, zh_p),
        ("exp_res_5", "答对啦！太神奇啦，蓝色和黄色是好朋友，混在一起就会变出漂亮的绿色！", zh_v, zh_r, zh_p),
        ("exp_q_6", "猜一猜，下面放一块小小的尖积木，上面压一块超大的宽积木，会怎样呀？", zh_v, zh_r, zh_p),
        ("exp_res_6", "答对啦！底下太小上面太大就会头重脚轻，只有大底座在下面，高楼才站得稳哦！", zh_v, zh_r, zh_p),
        ("exp_q_7", "猜一猜，把大磁铁靠近桌上的铁回形针，会发生什么呀？", zh_v, zh_r, zh_p),
        ("exp_res_7", "答对啦！磁铁有神奇的磁力，最喜欢吸铁做的小东西，咻的一下就吸过来啦！", zh_v, zh_r, zh_p),
        ("exp_q_8", "猜一猜，不断往小气球里吹进空气，气球会怎么样呀？", zh_v, zh_r, zh_p),
        ("exp_res_8", "答对啦！空气虽然看不见，但它会占地方，吹进气球的空气越多，气球就鼓得越大！", zh_v, zh_r, zh_p),
        ("go_games", "好耶，出发去游戏小课堂啦！今天想学哪个好玩的游戏呀？", zh_v, "+0%", zh_p),
        ("game_win", "太棒啦！你已经完全学会这个游戏啦，奖你一颗小星星！", zh_v, "+0%", zh_p),
        ("game_try", "没关系哦，我们再来试一次，你马上就能学会啦！", zh_v, zh_r, zh_p),
        ("game_rps_intro", "石头剪刀布！石头砸剪刀，剪刀剪纸布，布包住石头，伸出小手比一比谁赢啦！", zh_v, zh_r, zh_p),
        ("game_rps_s1", "第一步，记住三个手势！握紧小拳头是石头，伸出两根手指是剪刀，张开小手掌是布！", zh_v, zh_r, zh_p),
        ("game_rps_s2", "第二步，一起喊口令出拳！两个人面对面一起喊：石头、剪刀、布！然后同时伸出小手！", zh_v, zh_r, zh_p),
        ("game_rps_s3", "第三步，看看谁赢啦！石头砸坏剪刀，剪刀剪开布，布把石头包起来！", zh_v, zh_r, zh_p),
        ("game_rps_s4", "第四步，一样就再来一次！如果出得一模一样，就是平手，笑一笑再来一局吧！", zh_v, zh_r, zh_p),
        ("game_woodman_intro", "一二三木头人！听口令往前跑，一喊木头人，马上像小雕像一样一动不动！", zh_v, zh_r, zh_p),
        ("game_woodman_s1", "第一步，选一个小队长！一个人当小队长背对着大家，其他小朋友站在起点线后面！", zh_v, zh_r, zh_p),
        ("game_woodman_s2", "第二步，听口令往前跑！小队长喊一、二、三的时候，大家赶紧悄悄往前跑！", zh_v, zh_r, zh_p),
        ("game_woodman_s3", "第三步，喊木头人马上定住！小队长喊木头人并转过身时，立刻定住，手脚都不要动！", zh_v, zh_r, zh_p),
        ("game_woodman_s4", "第四步，拍到小队长就赢啦！谁最先跑过去轻轻拍到小队长，谁就是小冠军，换他当队长！", zh_v, zh_r, zh_p),
        ("game_hopscotch_intro", "跳房子！在地上画好数字格子，单脚跳、双脚跳，像小兔子一样跳到顶！", zh_v, zh_r, zh_p),
        ("game_hopscotch_s1", "第一步，画好数字小格子！在地上画出一到六的数字格子，有的是一格，有的是并排两格！", zh_v, zh_r, zh_p),
        ("game_hopscotch_s2", "第二步，一格单脚，两格双脚！看到一个格子就一只脚跳进去，看到两个格子就两只脚分开跳！", zh_v, zh_r, zh_p),
        ("game_hopscotch_s3", "第三步，小脚丫别踩线！跳的时候稳稳落进格子里，尽量不要踩到外面的线哦！", zh_v, zh_r, zh_p),
        ("game_hopscotch_s4", "第四步，跳到最顶再跳回来！一直跳到最上面的数字六，转个身再一路跳回来就过关啦！", zh_v, zh_r, zh_p),
        ("game_tictactoe_intro", "井字棋！在九个小格子里轮流画圈圈和叉叉，谁先连成一条直线就赢啦！", zh_v, zh_r, zh_p),
        ("game_tictactoe_s1", "第一步，画一个大井字！在纸上画两竖两横，变成一个大井字，里面有九个小格子！", zh_v, zh_r, zh_p),
        ("game_tictactoe_s2", "第二步，一人画一个符号！你画圆圈，我画叉叉，你画一下、我画一下，轮流来！", zh_v, zh_r, zh_p),
        ("game_tictactoe_s3", "第三步，三个连成一条直线！横着、竖着或者斜着，把三个一样的图案连成一条直直的线！", zh_v, zh_r, zh_p),
        ("game_tictactoe_s4", "第四步，填满没连成就是平局！谁先连成一条线谁就赢，如果九格填满都没连成，就握手再来一局！", zh_v, zh_r, zh_p),
        ("game_eagle_intro", "老鹰捉小鸡！鸡妈妈张开翅膀保护小鸡，大家拉紧衣角排好队，一起躲开大老鹰！", zh_v, zh_r, zh_p),
        ("game_eagle_s1", "第一步，分好角色排成队！一个人当大老鹰，一个人当鸡妈妈，其他宝宝排成一排当小鸡！", zh_v, zh_r, zh_p),
        ("game_eagle_s2", "第二步，拉紧前面小伙伴衣角！每只小鸡轻轻拉住前面小伙伴的衣角，组成一条长长的小鸡队！", zh_v, zh_r, zh_p),
        ("game_eagle_s3", "第三步，鸡妈妈张开翅膀保护！大老鹰跑过来捉小鸡时，鸡妈妈张开双臂左右挡住大老鹰！", zh_v, zh_r, zh_p),
        ("game_eagle_s4", "第四步，小鸡跟着左右躲闪！小鸡队伍跟着鸡妈妈左右跑，小心别被老鹰拍到最后一只小鸡！", zh_v, zh_r, zh_p),
        ("game_handkerchief_intro", "丢手绢！大家围成大圆圈拍手唱歌，悄悄把手绢丢在小伙伴身后，快跑呀！", zh_v, zh_r, zh_p),
        ("game_handkerchief_s1", "第一步，围成大圆圈拍手唱歌！大家手拉手围成一个大圆圈坐好，一起拍手唱丢手绢！", zh_v, zh_r, zh_p),
        ("game_handkerchief_s2", "第二步，拿手绢绕着圆圈走！一个小朋友拿着小手绢，在大家背后慢慢绕着圆圈走！", zh_v, zh_r, zh_p),
        ("game_handkerchief_s3", "第三步，悄悄放下手绢快跑！悄悄把手绢放在一位小伙伴身后，然后赶紧绕着圆圈往前跑！", zh_v, zh_r, zh_p),
        ("game_handkerchief_s4", "第四步，发现手绢赶紧追！坐着的小伙伴摸到身后有手绢，立刻拿起手绢去追前面的小朋友！", zh_v, zh_r, zh_p),
        ("cmp_retry", "再仔细看看哦，一定能找到正确答案的！", zh_v, zh_r, zh_p),
        ("praise_0", "哇，答对啦，你真棒！", zh_v, "+0%", zh_p),
        ("praise_1", "太厉害啦，完全正确！", zh_v, "+0%", zh_p),
        ("praise_2", "好聪明呀，奖你一颗小星星！", zh_v, "+0%", zh_p),
        ("retry_0", "没关系哦，我们点一点图案，再一起数一遍吧！", zh_v, zh_r, zh_p),
        ("retry_1", "差一点点哦，再仔细数一数看看吧！", zh_v, zh_r, zh_p),
    ]

    for num, word, learn_sentence in LEARN_NUMS:
        clips.append((f"num_{num}", f"{word}！", zh_v, "+2%", zh_p))
        clips.append((f"learn_{num}", learn_sentence, zh_v, zh_r, zh_p))
        done_word = "两" if num == 2 else word
        clips.append((f"count_done_{num}", f"太棒啦，正好是{done_word}个！", zh_v, "-2%", zh_p))

    for item_id, zh_name, en_name, full_desc in ITEMS:
        clips.append((f"item_{item_id}_zh", f"{zh_name}！", zh_v, zh_r, zh_p))
        clips.append((f"item_{item_id}_full", full_desc, zh_v, zh_r, zh_p))
        clips.append((f"item_{item_id}_en", en_name, en_v, en_r, en_p))
        clips.append((f"quiz_find_{item_id}", f"请找一找，哪一个是{zh_name}呀？", zh_v, zh_r, zh_p))
        clips.append((f"quiz_yes_{item_id}", f"太棒啦！这就是{zh_name}！", zh_v, "-2%", zh_p))
        clips.append((f"quiz_no_{item_id}", f"这是{zh_name}哦，再仔细找找看吧！", zh_v, zh_r, zh_p))

    return [(profile_id, *c) for c in clips]


async def generate_one(sem, profile_id, clip_id, text, voice, rate, pitch):
    out_dir = os.path.join(BASE_DIR, profile_id)
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"{clip_id}.mp3")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 1000:
        return f"{profile_id}/{clip_id}", "cached"
    async with sem:
        for attempt in range(4):
            try:
                communicate = edge_tts.Communicate(
                    text=text, voice=voice, rate=rate, pitch=pitch
                )
                await communicate.save(out_path)
                return f"{profile_id}/{clip_id}", "ok"
            except Exception as exc:
                if attempt == 3:
                    return f"{profile_id}/{clip_id}", f"error: {exc}"
                await asyncio.sleep(1.2 * (attempt + 1))


async def main():
    all_jobs = []
    for pid, cfg in VOICE_PROFILES.items():
        all_jobs.extend(build_clips_for_profile(pid, cfg))

    sem = asyncio.Semaphore(8)
    results = await asyncio.gather(*(generate_one(sem, *job) for job in all_jobs))
    cached = sum(1 for _, st in results if st == "cached")
    created = sum(1 for _, st in results if st == "ok")
    errors = [(cid, st) for cid, st in results if st not in ("ok", "cached")]
    print(f"Total: {len(all_jobs)} | Created: {created} | Cached: {cached} | Errors: {len(errors)}")
    if errors:
        print("Errors:", errors[:10])
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
