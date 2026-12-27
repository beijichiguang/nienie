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
