// Source of truth for the custom worlds, plants and zombies added to the site's game data.
// `node scripts/build-custom-content.mjs` merges these into src/components/game-data/raw/*
// and `python3 scripts/custom-content/make-images.py` renders their recolored card art.
// Both are idempotent, so re-run them after refreshing the raw game data.
//
// Each plant/zombie borrows the stats, almanac layout and art of an existing `base` entry and
// overrides only what is listed here. The art is a recolored copy of the base card, not new artwork.

export const MARKER = 'custom content (scripts/build-custom-content.mjs)';

export const worlds = [
  {
    codename: 'candyland',
    resname: 'Candyland',
    name: { en: 'Candy Kingdom', zh: '糖果王国' },
    background: { base: 'frontyard', palette: { shadow: [150, 30, 110], highlight: [255, 215, 240] }, mix: 0.85 },
  },
  {
    codename: 'volcano',
    resname: 'Volcano',
    name: { en: 'Magma Peak', zh: '熔岩之巅' },
    background: { base: 'dark', palette: { shadow: [50, 0, 0], highlight: [255, 120, 30] }, mix: 0.9 },
  },
  {
    codename: 'deepsea',
    resname: 'DeepSea',
    name: { en: 'Abyssal Trench', zh: '深海海沟' },
    background: { base: 'dark', palette: { shadow: [0, 8, 40], highlight: [40, 150, 190] }, mix: 0.9 },
  },
  {
    codename: 'heian', resname: 'Heian',
    name: { en: 'Heian Capital', zh: '平安京' },
    background: { base: 'dark', palette: { shadow: [30, 22, 60], highlight: [230, 180, 70] }, mix: 0.9, contrast: 1.6 },
  },
];

// Palettes used when recoloring art: dark tones map to `shadow`, light tones to `highlight`.
// A world background may name one of these or give its own { shadow, highlight } inline.
export const palettes = {
  candy: { shadow: [96, 24, 78], highlight: [255, 204, 236] },
  candyMint: { shadow: [20, 84, 78], highlight: [196, 255, 226] },
  magma: { shadow: [44, 0, 0], highlight: [255, 156, 44] },
  magmaAsh: { shadow: [24, 18, 18], highlight: [255, 110, 70] },
  abyss: { shadow: [0, 22, 66], highlight: [124, 236, 226] },
  abyssPearl: { shadow: [24, 32, 84], highlight: [232, 214, 255] },
};

// Plants. `props` overrides PlantProps keys; `toughnessMult` scales the base Toughness.
export const plants = [
  {
    codename: 'gumdrop_shooter', base: 'peashooter', world: 'candyland',
    name: { en: 'Gumdrop Shooter', zh: '软糖射手' },
    brief: { en: 'Fires sticky gumdrops', zh: '发射黏性软糖' },
    intro: { en: 'Gumdrop Shooter lobs sticky gumdrops that cling to zombies and slow them down. Sweet, sticky, and very hard to shake off.', zh: '软糖射手发射黏性软糖，粘住僵尸并让它们慢下来。又甜又黏，很难甩掉。' },
    chat: { en: 'Gumdrop Shooter believes every shot is a gift. The zombies have not thanked him yet.', zh: '软糖射手坚信每一发都是礼物。僵尸们至今还没道谢。' },
    props: { SunCost: 125, Cooldown: 5 }, palette: 'candy', mix: 0.65,
  },
  {
    codename: 'lollipop_lobber', base: 'cabbagepult', world: 'candyland',
    name: { en: 'Lollipop Lobber', zh: '棒棒糖投手' },
    brief: { en: 'Lobs spinning lollipops', zh: '抛出旋转的棒棒糖' },
    intro: { en: 'Lollipop Lobber hurls spinning lollipops over the front rows and onto anyone standing too close to the lane.', zh: '棒棒糖投手把旋转的棒棒糖越过前排，砸向站得太近的僵尸。' },
    chat: { en: 'Lollipop Lobber was taught that sharing is caring. He now shares from a distance, at high speed.', zh: '棒棒糖投手被教导分享就是关爱，于是他现在远距离、高速度地分享。' },
    props: { SunCost: 100 }, palette: 'candyMint', mix: 0.6,
  },
  {
    codename: 'jellybean_wall', base: 'wallnut', world: 'candyland',
    name: { en: 'Jellybean Wall', zh: '软糖坚果墙' },
    brief: { en: 'Bouncy, chewy defense', zh: '又弹又韧的防御' },
    intro: { en: 'Jellybean Wall is dense, chewy, and surprisingly tough. Zombies gnaw on it for ages and get nowhere.', zh: '软糖豆墙又密又韧，还出奇地结实。僵尸啃了半天也没啃动。' },
    chat: { en: 'Jellybean Wall has been called many flavors. He answers to none of them, except wall.', zh: '软糖豆墙被叫过许多口味的名字，除了“墙”，他一个都不应。' },
    props: { SunCost: 50 }, toughnessMult: 1.25, palette: 'candy', mix: 0.7,
  },
  {
    codename: 'sugarbloom', base: 'sunflower', world: 'candyland',
    name: { en: 'Sugarbloom', zh: '糖霜向日葵' },
    brief: { en: 'Produces sun, dusted in sugar', zh: '裹着糖霜产出阳光' },
    intro: { en: 'Sugarbloom turns sunlight into sun faster than any garden should. The sugar rush does most of the work.', zh: '糖霜向日葵把阳光转化成阳光的速度快得不合常理，糖分上头居功至伟。' },
    chat: { en: 'Sugarbloom has been vibrating since the Candy Kingdom opened. Nobody has the courage to ask her to sit down.', zh: '自从糖果王国开放，糖霜向日葵就一直在发抖。没人敢请她坐下。' },
    props: { SunCost: 50 }, palette: 'candyMint', mix: 0.55,
  },

  {
    codename: 'magma_pea', base: 'firepeashooter', world: 'volcano',
    name: { en: 'Magma Pea', zh: '熔岩豌豆' },
    brief: { en: 'Shoots molten peas', zh: '发射熔融豌豆' },
    intro: { en: 'Magma Pea fires molten peas that burn on contact. Handle the seed packet with oven mitts.', zh: '熔岩豌豆发射一碰就燃的熔融豌豆。拿种子包时请戴隔热手套。' },
    chat: { en: 'Magma Pea grew up in a volcano and still calls every other plant cold.', zh: '熔岩豌豆在火山里长大，至今仍把其他植物都叫作“凉的”。' },
    props: { SunCost: 175 }, palette: 'magma', mix: 0.65,
  },
  {
    codename: 'obsidian_nut', base: 'tallnut', world: 'volcano',
    name: { en: 'Obsidian Nut', zh: '黑曜石坚果' },
    brief: { en: 'Razor-edged tall wall', zh: '锋利的高大坚果墙' },
    intro: { en: 'Obsidian Nut is a wall of cooled volcanic glass with razor edges. Hard, tall, and not recommended for licking.', zh: '黑曜石坚果是冷却的火山玻璃做成的墙，棱角锋利。又硬又高，请勿舔舐。' },
    chat: { en: 'Obsidian Nut is very proud of his edges. He will describe them while a zombie is chewing on him.', zh: '黑曜石坚果非常自豪于他的棱角，哪怕僵尸正在啃他，他也会一边描述一边忍着。' },
    props: { SunCost: 125 }, toughnessMult: 1.3, palette: 'magmaAsh', mix: 0.7,
  },
  {
    codename: 'cinder_marigold', base: 'marigold', world: 'volcano',
    name: { en: 'Cinder Marigold', zh: '余烬金盏花' },
    brief: { en: 'Drops glowing coins', zh: '掉落发光的金币' },
    intro: { en: 'Cinder Marigold blooms in ash and drops coins still warm from the forge. Give them a moment before you grab them.', zh: '余烬金盏花在灰烬中开放，掉下的金币还带着炉火的余温。捡之前请稍等片刻。' },
    chat: { en: 'Cinder Marigold insists she is not smoldering. She is radiating. There is a difference, apparently.', zh: '余烬金盏花坚称自己不是在闷烧，而是在散发热量。据说这两者有区别。' },
    props: {}, special: [], palette: 'magma', mix: 0.6,
  },
  {
    codename: 'lava_melon', base: 'melonpult', world: 'volcano',
    name: { en: 'Lava Melon', zh: '熔岩西瓜投手' },
    brief: { en: 'Lobs flaming melons', zh: '抛出燃烧的西瓜' },
    intro: { en: 'Lava Melon lobs glowing melons that splash heat across everything nearby. Keep your distance.', zh: '熔岩西瓜投手抛出发光的西瓜，热浪会溅满附近的一切。请保持距离。' },
    chat: { en: 'Lava Melon is the reason the picnic area now has a safety line painted on the grass.', zh: '熔岩西瓜投手是野餐区草地上现在要画安全线的原因。' },
    props: { SunCost: 350 }, palette: 'magmaAsh', mix: 0.65,
  },

  {
    codename: 'pearl_pea', base: 'snowpea', world: 'deepsea',
    name: { en: 'Pearl Pea', zh: '珍珠豌豆' },
    brief: { en: 'Fires slowing pearls', zh: '发射减速的珍珠' },
    intro: { en: 'Pearl Pea fires cold, glossy pearls that slow zombies right down. The shine is entirely intentional.', zh: '珍珠豌豆发射冰凉光滑的珍珠，让僵尸慢下来。这份光泽完全是故意的。' },
    chat: { en: 'Pearl Pea started as a small irritation. Look at him now. The zombies are still irritated.', zh: '珍珠豌豆起初只是一点小烦恼，看看他现在。僵尸们依旧很烦恼。' },
    props: { SunCost: 175 }, palette: 'abyssPearl', mix: 0.6,
  },
  {
    codename: 'coral_wall', base: 'wallnut', world: 'deepsea',
    name: { en: 'Coral Wall', zh: '珊瑚墙' },
    brief: { en: 'Reef-grown defense', zh: '礁石里长出的防御' },
    intro: { en: 'Coral Wall grows slowly and stands firm. Zombies that stop to admire it rarely finish the thought.', zh: '珊瑚墙生长缓慢，却稳如磐石。停下来欣赏它的僵尸，往往想不完这个念头。' },
    chat: { en: 'Coral Wall has hosted three crabs, a clownfish, and one confused zombie, all rent-free.', zh: '珊瑚墙收留过三只螃蟹、一条小丑鱼和一只迷路的僵尸，全都不收房租。' },
    props: { SunCost: 50 }, toughnessMult: 1.15, palette: 'abyss', mix: 0.7,
  },
  {
    codename: 'anglerchomp', base: 'chomper', world: 'deepsea',
    name: { en: 'Anglerchomp', zh: '鮟鱇大嘴花' },
    brief: { en: 'Lures and swallows zombies', zh: '诱捕并吞下僵尸' },
    intro: { en: 'Anglerchomp dangles a glowing lure to draw zombies close, then swallows them whole. Digestion takes a while.', zh: '鮟鱇大嘴花垂下发光的诱饵把僵尸引近，然后整个吞下。消化需要一段时间。' },
    chat: { en: 'Anglerchomp insists the lure is a friendly lantern. The zombies agreed, right up until they did not.', zh: '鮟鱇大嘴花坚称那诱饵是友好的小灯笼。僵尸们也这么认为，直到不再这么认为为止。' },
    props: { SunCost: 150 }, palette: 'abyss', mix: 0.6,
  },
  {
    codename: 'rhubarbarian', base: 'bonkchoy', world: 'iceage',
    name: { en: 'Rhubarbarian', zh: '大黄战士' },
    brief: { en: 'Punches harder than Bonk Choy', zh: '比菜问出拳更重' },
    intro: { en: 'Rhubarbarian is a rolled-up fighter from the Frostbite Caves. It punches much harder than Bonk Choy and never needs a reason to start.', zh: '大黄战士是来自冰封洞穴的卷起来的战士。它出拳比菜问重得多，而且从不需要理由开打。' },
    chat: { en: 'Rhubarbarian once punched a glacier and apologized to it. Then he punched it again, to be sure.', zh: '大黄战士曾一拳打在冰川上，还向它道了歉。然后又补了一拳，以防万一。' },
    props: { SunCost: 225, Cooldown: 60, Damage: 45, DamageHeavy: 90, DamagePlantfood: 120 },
    art: 'placeholder',
  },
  {
    codename: 'cob_cannon', base: 'cabbagepult', world: 'volcano',
    name: { en: 'Cob Cannon', zh: '玉米加农炮' },
    brief: { en: 'One-shot cob missile', zh: '一次性玉米导弹' },
    intro: { en: 'Cob Cannon is a one-use artillery piece. It launches a cob missile on its own and then rests for good.', zh: '玉米加农炮是一次性的火炮。它会自行发射一枚玉米导弹，然后永久休息。' },
    chat: { en: 'Cob Cannon only gets one shot, so it makes it count. It was told this is inspirational.', zh: '玉米加农炮只有一次机会，所以格外珍惜。它被告知这很励志。' },
    props: { SunCost: 750 },
    special: [{
      NAME: { en: 'Special', zh: '特点' },
      DESCRIPTION: {
        en: 'Automatically launches a cob missile before resting. Single use.',
        zh: '休息前会自动发射一枚玉米导弹。仅可使用一次。',
      },
    }],
    art: 'placeholder',
  },
  {
    codename: 'pea_err', base: 'peashooter', world: 'future',
    name: { en: 'PEA.ERR', zh: '豌豆.ERR' },
    brief: { en: 'Glitched peashooter', zh: '故障豌豆射手' },
    intro: { en: 'PEA.ERR is a peashooter with a corrupted sprite. Its animations stutter, and it flickers between variants while firing random projectiles.', zh: 'PEA.ERR是一株画面损坏的豌豆射手。动画会卡顿，射击时还会在多种变体之间闪烁，发射随机弹药。' },
    chat: { en: 'PEA.ERR says it is not broken, just experiencing variety. Its last bug report is still open.', zh: 'PEA.ERR说它没有坏，只是在体验多样性。它最后一份错误报告至今还没关闭。' },
    props: {},
    special: [{
      NAME: { en: 'Special', zh: '特点' },
      DESCRIPTION: {
        en: 'Glitched animations. Fires random projectiles and flickers into random peashooter variants.',
        zh: '动画故障。会发射随机弹药，并闪烁成随机的豌豆射手变体。',
      },
    }],
    art: 'placeholder',
  },
  {
    codename: 'pult_shroom', base: 'puffshroom', world: 'dark',
    name: { en: 'Pult-shroom', zh: '投掷菇' },
    brief: { en: 'Lobs spores over the lane', zh: '越过前排投掷孢子' },
    intro: {
      en: 'Pult-shroom is a puff-shroom that learned to lob. It hurls spores in a high arc over the front rows and drops them on whoever is standing too close.',
      zh: '投掷菇是学会投掷的小喷菇。它把孢子高高抛过前排，落在站得太近的僵尸身上。',
    },
    chat: {
      en: 'Pult-shroom used to be too short to reach anyone. Now he lobs over the whole lane and is impossible to be humble about.',
      zh: '投掷菇以前矮得够不着任何僵尸。现在他能越过整条路线投掷，谦虚起来可真难。',
    },
    props: { SunCost: 75 },
    special: [{
      NAME: { en: 'Special', zh: '特点' },
      DESCRIPTION: {
        en: 'Lobs spores over the front rows and hits zombies in the back.',
        zh: '将孢子投掷过前排，击中后方的僵尸。',
      },
    }],
    art: 'placeholder',
  },
  {
    codename: 'zap_choy', base: 'bonkchoy', world: 'future',
    name: { en: 'Zap Choy', zh: '电击菜问' },
    brief: { en: 'Bonk Choy, but electric', zh: '带电的菜问' },
    intro: {
      en: 'Zap Choy is Bonk Choy charged with electricity. Every punch shocks the zombie it hits, and the shock can jump to another zombie nearby.',
      zh: '电击菜问是充满电的菜问。每一拳都会电击被击中的僵尸，电流还可能跳到附近的另一只僵尸身上。',
    },
    chat: {
      en: 'Zap Choy was struck by lightning mid-punch and has not stopped giggling since. He says it tickles.',
      zh: '电击菜问出拳时被闪电击中，从那以后就一直在笑。他说这很痒。',
    },
    props: { SunCost: 175 },
    special: [{
      NAME: { en: 'Special', zh: '特点' },
      DESCRIPTION: {
        en: 'Can attack ahead or behind. Punches shock the target, and the shock can jump to a nearby zombie.',
        zh: '能击打身前和身后的敌人。出拳会电击目标，电流可能跳到附近的僵尸身上。',
      },
    }],
    art: 'placeholder',
  },
  {
    codename: 'arcade_spore_shroom', base: 'puffshroom', world: 'eighties',
    name: { en: 'Arcade Spore-shroom', zh: '街机孢子菇' },
    brief: { en: 'Glitches out of the cabinet', zh: '从机台里故障冒出来' },
    intro: {
      en: 'Arcade Spore-shroom lives inside a glitching cabinet. Every few seconds the screen flickers and a spore comes out, sometimes in the wrong direction.',
      zh: '街机孢子菇住在一台故障的机台里。每隔几秒屏幕就会闪烁，然后冒出一颗孢子，有时还会飞错方向。',
    },
    chat: {
      en: 'Arcade Spore-shroom has beaten every level on the cabinet. The cabinet will not let it play again, which is why he keeps glitching.',
      zh: '街机孢子菇通关了机台上的每一关。机台不让他再玩，所以他才一直在故障。',
    },
    props: {},
    special: [{
      NAME: { en: 'Special', zh: '特点' },
      DESCRIPTION: {
        en: 'Fires spores from inside a glitching cabinet. Spores sometimes fly in the wrong direction.',
        zh: '从故障的机台里发射孢子。孢子有时会飞错方向。',
      },
    }],
    art: 'placeholder',
  },
  {
    codename: 'glowfin_lantern', base: 'plantern', world: 'deepsea',
    name: { en: 'Glowfin Lantern', zh: '荧鳍灯笼' },
    brief: { en: 'Lights up the dark', zh: '照亮黑暗' },
    intro: { en: 'Glowfin Lantern bathes the lawn in soft bioluminescent light. Great for visibility, terrible for sneaking.', zh: '荧鳍灯笼用柔和的生物荧光照亮草坪。视野大好，偷偷摸摸却不行。' },
    chat: { en: 'Glowfin Lantern has never once gotten lost in the dark. Everyone else has, constantly, and she finds it hilarious.', zh: '荧鳍灯笼从没在黑暗中迷过路。别人却总是迷路，她觉得这特别好笑。' },
    props: { SunCost: 25 }, palette: 'abyssPearl', mix: 0.55,
  },
];

// Zombies. `sprite` is the card art name (Zombie_<sprite>_0.webp). `props` overrides ZombieProps keys.
export const zombies = [
  {
    codename: 'candy_basic', base: 'tutorial', world: 'candyland', sprite: 'candybasic',
    name: { en: 'Sugar Rush Zombie', zh: '糖分过载僵尸' },
    intro: { en: 'Sugar Rush Zombie runs on pure candy. It is not faster, just more confident about it.', zh: '糖分过载僵尸靠纯糖分运转。它并没有更快，只是更有自信。' },
    chat: { en: 'Sugar Rush Zombie had nine lollipops and a revelation. The revelation was brains.', zh: '糖分过载僵尸吃了九根棒棒糖，还有了一个顿悟，顿悟的内容是脑子。' },
    props: {}, palette: 'candy', mix: 0.6,
  },
  {
    codename: 'candy_armor1', base: 'tutorial_armor1', world: 'candyland', sprite: 'candyarmor1',
    name: { en: 'Gumdrop-head Zombie', zh: '软糖头僵尸' },
    intro: { en: 'Gumdrop-head Zombie wears an oversized gumdrop as a helmet. It absorbs hits with a satisfying squish.', zh: '软糖头僵尸戴着一颗超大软糖当头盔，挨打时会发出令人满足的“噗叽”声。' },
    chat: { en: 'Gumdrop-head Zombie knows the gumdrop is only a helmet. It is also, technically, lunch.', zh: '软糖头僵尸知道那只是头盔。严格来说，它也算午餐。' },
    props: {}, palette: 'candyMint', mix: 0.6,
  },
  {
    codename: 'candy_armor2', base: 'tutorial_armor2', world: 'candyland', sprite: 'candyarmor2',
    name: { en: 'Toffee-bucket Zombie', zh: '太妃糖桶僵尸' },
    intro: { en: 'Toffee-bucket Zombie carries a hardened toffee pail on its head. Very durable, and very hard on the teeth.', zh: '太妃糖桶僵尸头顶一只凝固的太妃糖桶。非常耐打，也非常伤牙。' },
    chat: { en: 'Toffee-bucket Zombie loves the sound a good hit makes. He calls it crunch. The pail calls it bad news.', zh: '太妃糖桶僵尸喜欢被敲中时的声音，他管那叫嘎嘣。那只桶管它叫坏消息。' },
    props: {}, palette: 'candy', mix: 0.7,
  },
  {
    codename: 'candy_gargantuar', base: 'tutorial_gargantuar', world: 'candyland', sprite: 'candygargantuar',
    name: { en: 'Gummy Gargantuar', zh: '软糖巨人僵尸' },
    intro: { en: 'Gummy Gargantuar is a giant gummy brute that smashes plants flat and bounces back a little. Hard to put down.', zh: '软糖巨人僵尸是一只巨大的软糖壮汉，把植物砸扁后还会弹回一点，很难放倒。' },
    chat: { en: 'Gummy Gargantuar was assembled from four zombies and a candy mold. Nobody asked how it feels about that.', zh: '软糖巨人僵尸由四只僵尸和一个糖果模具拼成。没人问过它对此有何感受。' },
    props: {}, palette: 'candyMint', mix: 0.7,
  },

  {
    codename: 'magma_basic', base: 'mummy', world: 'volcano', sprite: 'magmabasic',
    name: { en: 'Cinder Zombie', zh: '余烬僵尸' },
    intro: { en: 'Cinder Zombie smolders as it shuffles. It is mostly ash, and mostly unbothered.', zh: '余烬僵尸一边蹒跚，一边冒烟。主要成分是灰烬，而且基本不当回事。' },
    chat: { en: 'Cinder Zombie leaves footprints that glow for a few seconds. He calls this branding.', zh: '余烬僵尸的脚印会亮上几秒。他管这叫品牌建设。' },
    props: {}, palette: 'magma', mix: 0.6,
  },
  {
    codename: 'magma_armor1', base: 'mummy_armor1', world: 'volcano', sprite: 'magmaarmor1',
    name: { en: 'Slag-cone Zombie', zh: '熔渣锥帽僵尸' },
    intro: { en: 'Slag-cone Zombie wears a cooled slag cone on its head. It cracks, glows, and holds on longer than expected.', zh: '熔渣锥帽僵尸头上扣着一顶冷却的熔渣锥帽。它会开裂、发光，还比预想的撑得更久。' },
    chat: { en: 'Slag-cone Zombie was told the cone is just a rock. He has worn it ever since, out of spite.', zh: '熔渣锥帽僵尸被告知那顶帽子只是块石头。他从此赌气一直戴着。' },
    props: {}, palette: 'magmaAsh', mix: 0.6,
  },
  {
    codename: 'magma_explorer', base: 'explorer', world: 'volcano', sprite: 'magmaexplorer',
    name: { en: 'Lava Walker Zombie', zh: '踏岩行者僵尸' },
    intro: { en: 'Lava Walker Zombie carries a flaming torch that sets plants alight along the lane. Very proud of the torch.', zh: '踏岩行者僵尸举着火把，一路点燃沿途的植物。非常以这支火把为豪。' },
    chat: { en: 'Lava Walker Zombie crossed a lava field once and tells everyone. Nobody has the heart to mention the boots.', zh: '踏岩行者僵尸曾走过一片熔岩地，逢人便讲。没人忍心提那双靴子的事。' },
    props: {}, palette: 'magma', mix: 0.65,
  },
  {
    codename: 'magma_gargantuar', base: 'egypt_gargantuar', world: 'volcano', sprite: 'magmagargantuar',
    name: { en: 'Basalt Gargantuar', zh: '玄武岩巨人僵尸' },
    intro: { en: 'Basalt Gargantuar is a hulking zombie fused with volcanic rock. When damaged, it launches an Imp Mummy.', zh: '玄武岩巨人僵尸是与火山岩融为一体的庞然巨人。受伤时会弹出一只小鬼木乃伊。' },
    chat: { en: 'Basalt Gargantuar has never been cold. It is one of the few things he is humble about.', zh: '玄武岩巨人僵尸从没觉得冷过，这是他为数不多愿意谦虚的事。' },
    props: {}, palette: 'magmaAsh', mix: 0.7,
  },

  {
    codename: 'deep_basic', base: 'pirate', world: 'deepsea', sprite: 'deepbasic',
    name: { en: 'Trench Zombie', zh: '海沟僵尸' },
    intro: { en: 'Trench Zombie dragged itself up from the ocean floor. Mostly seaweed, entirely determined.', zh: '海沟僵尸从海底一路爬了上来。大半是海藻，意志却无比坚定。' },
    chat: { en: 'Trench Zombie misses the pressure down there. Up here it is all light, noise and plants.', zh: '海沟僵尸怀念海底的压强。这里却是光、噪音和植物。' },
    props: {}, palette: 'abyss', mix: 0.6,
  },
  {
    codename: 'deep_armor1', base: 'pirate_armor1', world: 'deepsea', sprite: 'deeparmor1',
    name: { en: 'Barnacle-cone Zombie', zh: '藤壶锥帽僵尸' },
    intro: { en: 'Barnacle-cone Zombie wears a barnacle-crusted cone. It scrapes, it clings, and it is extremely salty.', zh: '藤壶锥帽僵尸戴着一顶布满藤壶的锥帽。会刮擦、会附着，而且咸得要命。' },
    chat: { en: 'Barnacle-cone Zombie cannot tell where the hat ends and the barnacles begin. Neither can the barnacles.', zh: '藤壶锥帽僵尸分不清帽子从哪里结束、藤壶从哪里开始。藤壶们也分不清。' },
    props: {}, palette: 'abyssPearl', mix: 0.6,
  },
  {
    codename: 'deep_armor4', base: 'pirate_armor4', world: 'deepsea', sprite: 'deeparmor4',
    name: { en: 'Diving-helmet Zombie', zh: '潜水头盔僵尸' },
    intro: { en: 'Diving-helmet Zombie wears a brass diving helmet that makes it very hard to hurt. It sees little and hears less.', zh: '潜水头盔僵尸戴着黄铜潜水头盔，极难受伤。它看不清，也听不清。' },
    chat: { en: 'Diving-helmet Zombie has been breathing his own breath since 1923. He highly recommends it.', zh: '潜水头盔僵尸从1923年起就一直在呼吸自己的气息。他对此大力推荐。' },
    props: {}, palette: 'abyss', mix: 0.7,
  },
  {
    codename: 'deep_gargantuar', base: 'pirate_gargantuar', world: 'deepsea', sprite: 'deepgargantuar',
    name: { en: 'Leviathan Gargantuar', zh: '深渊巨人僵尸' },
    intro: { en: 'Leviathan Gargantuar is a colossal zombie draped in anchor chain. When damaged, it fires off a Pirate Imp.', zh: '深渊巨人僵尸是披着锚链的巨型僵尸。受伤时会弹出一只海盗小鬼。' },
    chat: { en: 'Leviathan Gargantuar is not the biggest thing in the trench. It is the biggest thing that can walk.', zh: '深渊巨人僵尸并不是海沟里最大的东西，却是最大的会走路的东西。' },
    props: {}, palette: 'abyssPearl', mix: 0.7,
  },
  {
    codename: 'quarter_pusher', base: 'tutorial', world: 'eighties', sprite: 'quarterpusher',
    name: { en: 'Arcade Zombie', zh: '街机僵尸' },
    intro: { en: 'Pushes a glitching arcade cabinet down the lane. It has never once lost a quarter, which is not the same as winning.', zh: '推着一台故障的街机机台穿过路线。它从没输过一枚硬币，但这不等于它赢过。' },
    chat: { en: 'Arcade Zombie insists the cabinet is just heavy. The cabinet insists it is a cabinet.', zh: '街机僵尸坚称机台只是很重。机台坚称自己就是个机台。' },
    props: {}, art: 'placeholder',
  },
  {
    codename: 'nightmare_plus', base: 'tutorial_gargantuar', world: 'epic', sprite: 'nightmareplus',
    name: { en: 'Nightmare+ Zombie', zh: '噩梦+僵尸' },
    intro: { en: 'A red zombie that walks at top speed and cannot be worn down. It is a boss, and it is not impressed by your garden.', zh: '一只红色僵尸，以最快速度行走，无法被磨掉血量。它是个首领，对你的花园毫无兴趣。' },
    chat: { en: 'Nightmare+ Zombie has been running since the first wave. Nobody has checked whether it is tired. It is not.', zh: '噩梦+僵尸从第一波开始就一直在跑。没人查过它累不累。它不累。' },
    props: { Toughness: 999999999, WalkSPS: 0.08 },
    special: [{
      NAME: { en: 'Special', zh: '特点' },
      DESCRIPTION: {
        en: 'Walks at maximum speed. Infinite health. Boss fight. Drops 90 gems.',
        zh: '以最快速度行走。无限血量。首领战。掉落 90 颗宝石。',
      },
    }],
    art: 'placeholder',
  },
];
