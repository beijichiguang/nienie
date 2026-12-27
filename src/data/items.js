export const CATEGORIES = [
  { id: 'construction', label: '工程车', icon: '🚜', tint: '#FFF6DE' },
  { id: 'vehicles', label: '交通工具', icon: '🚗', tint: '#E8F5FC' },
  { id: 'fruits', label: '水果', icon: '🍓', tint: '#FFF0F0' },
  { id: 'plants', label: '植物', icon: '🌻', tint: '#ECF9F1' },
  { id: 'skyscrapers', label: '摩天大楼', icon: '🏙️', tint: '#F3EEFF' }
];

export const ITEMS = [
  // 工程车
  {
    id: 'excavator',
    categoryId: 'construction',
    nameZh: '挖掘机',
    nameEn: 'Excavator',
    descZh: '长长的手臂会挖土，咔嚓咔嚓真厉害！',
    image: '/images/watercolor/excavator.webp?v=3'
  },
  {
    id: 'mixer',
    categoryId: 'construction',
    nameZh: '搅拌车',
    nameEn: 'Mixer Truck',
    descZh: '大肚子转呀转，把水泥搅得匀匀的！',
    image: '/images/watercolor/mixer.webp?v=3'
  },
  {
    id: 'crane',
    categoryId: 'construction',
    nameZh: '吊车',
    nameEn: 'Crane',
    descZh: '高高伸出长吊臂，帮大家把重物吊起来！',
    image: '/images/watercolor/crane.webp?v=3'
  },

  // 交通工具
  {
    id: 'firetruck',
    categoryId: 'vehicles',
    nameZh: '消防车',
    nameEn: 'Fire Truck',
    descZh: '呜哇呜哇！红色消防车去帮忙灭火啦！',
    image: '/images/watercolor/firetruck.webp?v=3'
  },
  {
    id: 'car',
    categoryId: 'vehicles',
    nameZh: '小汽车',
    nameEn: 'Car',
    descZh: '嘀嘀！四个轮子跑得快，带宝宝去兜风！',
    image: '/images/watercolor/car.webp?v=3'
  },
  {
    id: 'airplane',
    categoryId: 'vehicles',
    nameZh: '飞机',
    nameEn: 'Airplane',
    descZh: '张开大翅膀，嗖的一声飞到云朵上面！',
    image: '/images/watercolor/airplane.webp?v=3'
  },

  // 水果
  {
    id: 'strawberry',
    categoryId: 'fruits',
    nameZh: '草莓',
    nameEn: 'Strawberry',
    descZh: '红彤彤的小草莓，戴着绿帽子，酸酸甜甜！',
    image: '/images/watercolor/strawberry.webp?v=3'
  },
  {
    id: 'watermelon',
    categoryId: 'fruits',
    nameZh: '西瓜',
    nameEn: 'Watermelon',
    descZh: '绿绿的外皮红红的瓤，咬一口甜丝丝！',
    image: '/images/watercolor/watermelon.webp?v=3'
  },
  {
    id: 'apple',
    categoryId: 'fruits',
    nameZh: '苹果',
    nameEn: 'Apple',
    descZh: '圆圆的红苹果，咬起来脆脆响！'
  },

  // 植物
  {
    id: 'sunflower',
    categoryId: 'plants',
    nameZh: '向日葵',
    nameEn: 'Sunflower',
    descZh: '金黄色的花瓣像小太阳，最喜欢晒太阳啦！',
    image: '/images/watercolor/sunflower.webp?v=3'
  },
  {
    id: 'cactus',
    categoryId: 'plants',
    nameZh: '仙人掌',
    nameEn: 'Cactus',
    descZh: '绿绿的身上有小刺，住在沙漠也不怕渴！'
  },
  {
    id: 'clover',
    categoryId: 'plants',
    nameZh: '四叶草',
    nameEn: 'Clover',
    descZh: '四片爱心小叶子，带来满满的好运！'
  },

  // 摩天大楼（世界知名高楼大厦）
  {
    id: 'burj_khalifa',
    categoryId: 'skyscrapers',
    nameZh: '哈利法塔',
    nameEn: 'Burj Khalifa',
    descZh: '世界第一高的摩天大楼，尖尖的塔顶摸到了白云！'
  },
  {
    id: 'shanghai_tower',
    categoryId: 'skyscrapers',
    nameZh: '上海中心大厦',
    nameEn: 'Shanghai Tower',
    descZh: '像一条会旋转的玻璃巨龙，高高耸立在蓝天里！'
  },
  {
    id: 'empire_state',
    categoryId: 'skyscrapers',
    nameZh: '帝国大厦',
    nameEn: 'Empire State Building',
    descZh: '戴着高高的银色尖帽子，像一位神气的巨人！'
  },
  {
    id: 'petronas_towers',
    categoryId: 'skyscrapers',
    nameZh: '双子塔',
    nameEn: 'Petronas Towers',
    descZh: '两座一模一样的高楼手拉手，中间还有空中走廊！'
  }
];
