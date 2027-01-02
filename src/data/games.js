export const GAME_CATEGORIES = [
  { id: 'all', label: '🎲 全部游戏' },
  { id: 'anytime', label: '🖐️ 随时能玩' },
  { id: 'indoor', label: '🏠 室内亲子' },
  { id: 'outdoor', label: '🌳 户外奔跑' },
  { id: 'board', label: '✏️ 纸笔棋类' }
];

export const GAMES_CATALOG = [
  {
    id: 'rps',
    category: 'anytime',
    icon: '✊✌️🖐️',
    badgeIcon: '✊',
    title: '石头剪刀布',
    shortDesc: '伸出小手比一比，看看谁赢啦！',
    players: '2 人',
    place: '哪里都能玩',
    props: '不用道具',
    palette: 'game-card-pink',
    introAudio: 'game_rps_intro',
    introText: '石头砸剪刀，剪刀剪纸布，布包住石头，伸出小手比一比谁赢啦！',
    steps: [
      {
        num: 1,
        icon: '✊✌️🖐️',
        title: '记住三个手势',
        text: '握紧小拳头是石头，伸出两根手指是剪刀，张开小手掌是布！',
        audio: 'game_rps_s1'
      },
      {
        num: 2,
        icon: '🗣️🙌',
        title: '一起喊口令出拳',
        text: '两个人面对面一起喊：石头、剪刀、布！然后同时伸出小手！',
        audio: 'game_rps_s2'
      },
      {
        num: 3,
        icon: '🏆✨',
        title: '看看谁赢啦',
        text: '石头砸坏剪刀，剪刀剪开布，布把石头包起来！',
        audio: 'game_rps_s3'
      },
      {
        num: 4,
        icon: '😊🤝',
        title: '一样就再来一次',
        text: '如果出得一模一样，就是平手，笑一笑再来一局吧！',
        audio: 'game_rps_s4'
      }
    ],
    tip: '小约定：要喊完“布”再一起伸手，不能偷看别人慢出哦！'
  },
  {
    id: 'woodman',
    category: 'indoor',
    icon: '🗿',
    badgeIcon: '🗿',
    title: '一二三木头人',
    shortDesc: '喊“木头人”就定住，像雕像一样不动！',
    players: '2 人以上',
    place: '客厅或公园',
    props: '不用道具',
    palette: 'game-card-blue',
    introAudio: 'game_woodman_intro',
    introText: '听口令往前跑，一喊木头人，马上像小雕像一样一动不动！',
    steps: [
      {
        num: 1,
        icon: '🧍👀',
        title: '选一个小队长',
        text: '一个人当小队长背对着大家，其他小朋友站在起点线后面！',
        audio: 'game_woodman_s1'
      },
      {
        num: 2,
        icon: '🏃💨',
        title: '听口令往前跑',
        text: '小队长喊“一、二、三”的时候，大家赶紧悄悄往前跑！',
        audio: 'game_woodman_s2'
      },
      {
        num: 3,
        icon: '🗿🤫',
        title: '喊木头人马上定住',
        text: '小队长喊“木头人”并转过身时，立刻定住，手脚都不要动！',
        audio: 'game_woodman_s3'
      },
      {
        num: 4,
        icon: '👏🎉',
        title: '拍到小队长就赢啦',
        text: '谁最先跑过去轻轻拍到小队长，谁就是小冠军，换他当队长！',
        audio: 'game_woodman_s4'
      }
    ],
    tip: '安全提示：跑的时候看好脚下，不要推挤身边的小伙伴哦！'
  },
  {
    id: 'hopscotch',
    category: 'outdoor',
    icon: '🪜',
    badgeIcon: '🐰',
    title: '跳房子',
    shortDesc: '像小兔子一样单脚跳、双脚跳格子！',
    players: '1~4 人',
    place: '户外空地',
    props: '粉笔或地垫',
    palette: 'game-card-green',
    introAudio: 'game_hopscotch_intro',
    introText: '在地上画好数字格子，单脚跳、双脚跳，像小兔子一样跳到顶！',
    steps: [
      {
        num: 1,
        icon: '🖍️🔢',
        title: '画好数字小格子',
        text: '在地上画出一到六的数字格子，有的是一格，有的是并排两格！',
        audio: 'game_hopscotch_s1'
      },
      {
        num: 2,
        icon: '🦵🐰',
        title: '一格单脚，两格双脚',
        text: '看到一个格子就一只脚跳进去，看到两个格子就两只脚分开跳！',
        audio: 'game_hopscotch_s2'
      },
      {
        num: 3,
        icon: '👟✨',
        title: '小脚丫别踩线',
        text: '跳的时候稳稳落进格子里，尽量不要踩到外面的线哦！',
        audio: 'game_hopscotch_s3'
      },
      {
        num: 4,
        icon: '🏁🎉',
        title: '跳到最顶再跳回来',
        text: '一直跳到最上面的数字六，转个身再一路跳回来就过关啦！',
        audio: 'game_hopscotch_s4'
      }
    ],
    tip: '安全提示：穿防滑的小运动鞋在平整的空地上跳，更安全！'
  },
  {
    id: 'tictactoe',
    category: 'board',
    icon: '⭕❌',
    badgeIcon: '⭕',
    title: '井字棋',
    shortDesc: '画圈圈和叉叉，三个连成一条线就赢！',
    players: '2 人',
    place: '桌子或地上',
    props: '纸和笔',
    palette: 'game-card-amber',
    introAudio: 'game_tictactoe_intro',
    introText: '在九个小格子里轮流画圈圈和叉叉，谁先连成一条直线就赢啦！',
    steps: [
      {
        num: 1,
        icon: '#️⃣📝',
        title: '画一个大“井”字',
        text: '在纸上画两竖两横，变成一个大井字，里面有九个小格子！',
        audio: 'game_tictactoe_s1'
      },
      {
        num: 2,
        icon: '⭕❌',
        title: '一人画一个符号',
        text: '你画圆圈，我画叉叉，你画一下、我画一下，轮流来！',
        audio: 'game_tictactoe_s2'
      },
      {
        num: 3,
        icon: '📏✨',
        title: '三个连成一条直线',
        text: '横着、竖着或者斜着，把三个一样的图案连成一条直直的线！',
        audio: 'game_tictactoe_s3'
      },
      {
        num: 4,
        icon: '🤝😊',
        title: '填满没连成就是平局',
        text: '谁先连成一条线谁就赢！如果九格填满都没连成，就握手再来一局！',
        audio: 'game_tictactoe_s4'
      }
    ],
    tip: '小秘诀：占住正中间那个格子，更容易连成一条线哦！'
  },
  {
    id: 'eagle',
    category: 'outdoor',
    icon: '🦅🐣',
    badgeIcon: '🐣',
    title: '老鹰捉小鸡',
    shortDesc: '拉紧衣角排好队，躲在鸡妈妈身后！',
    players: '4 人以上',
    place: '公园或操场',
    props: '不用道具',
    palette: 'game-card-purple',
    introAudio: 'game_eagle_intro',
    introText: '鸡妈妈张开翅膀保护小鸡，大家拉紧衣角排好队，一起躲开大老鹰！',
    steps: [
      {
        num: 1,
        icon: '🦅🐔',
        title: '分好角色排成队',
        text: '一个人当大老鹰，一个人当鸡妈妈，其他宝宝排成一排当小鸡！',
        audio: 'game_eagle_s1'
      },
      {
        num: 2,
        icon: '👕🤝',
        title: '拉紧前面小伙伴衣角',
        text: '每只小鸡轻轻拉住前面小伙伴的衣角，组成一条长长的小鸡队！',
        audio: 'game_eagle_s2'
      },
      {
        num: 3,
        icon: '👐🛡️',
        title: '鸡妈妈张开翅膀保护',
        text: '大老鹰跑过来捉小鸡时，鸡妈妈张开双臂左右挡住大老鹰！',
        audio: 'game_eagle_s3'
      },
      {
        num: 4,
        icon: '🐣💨',
        title: '小鸡跟着左右躲闪',
        text: '小鸡队伍跟着鸡妈妈左右跑，小心别被老鹰拍到最后一只小鸡！',
        audio: 'game_eagle_s4'
      }
    ],
    tip: '安全提示：只轻轻拉衣角，不拉脖子、不使劲拽，跑慢一点防摔倒！'
  },
  {
    id: 'handkerchief',
    category: 'outdoor',
    icon: '🧣',
    badgeIcon: '🧣',
    title: '丢手绢',
    shortDesc: '围成圆圈唱儿歌，悄悄把手绢藏身后！',
    players: '4 人以上',
    place: '草地或大客厅',
    props: '一块小手绢',
    palette: 'game-card-teal',
    introAudio: 'game_handkerchief_intro',
    introText: '大家围成大圆圈拍手唱歌，悄悄把手绢丢在小伙伴身后，快跑呀！',
    steps: [
      {
        num: 1,
        icon: '⭕🎵',
        title: '围成大圆圈拍手唱歌',
        text: '大家手拉手围成一个大圆圈坐好，一起拍手唱《丢手绢》！',
        audio: 'game_handkerchief_s1'
      },
      {
        num: 2,
        icon: '🚶🧣',
        title: '拿手绢绕着圆圈走',
        text: '一个小朋友拿着小手绢，在大家背后慢慢绕着圆圈走！',
        audio: 'game_handkerchief_s2'
      },
      {
        num: 3,
        icon: '🤫🏃',
        title: '悄悄放下手绢快跑',
        text: '悄悄把手绢放在一位小伙伴身后，然后赶紧绕着圆圈往前跑！',
        audio: 'game_handkerchief_s3'
      },
      {
        num: 4,
        icon: '👀💨',
        title: '发现手绢赶紧追',
        text: '坐着的小伙伴摸到身后有手绢，立刻拿起手绢去追前面的小朋友！',
        audio: 'game_handkerchief_s4'
      }
    ],
    tip: '小约定：坐着的小朋友不要一直回头偷看，等手绢放下来再摸哦！'
  }
];
