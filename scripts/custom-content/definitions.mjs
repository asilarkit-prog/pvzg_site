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
    intro: {
      en: 'Gumdrop Shooters spit sticky gumdrops that cling to zombies. Sweet, messy, and surprisingly effective dental work.',
      zh: '软糖射手会吐出黏糊糊的软糖，牢牢粘在僵尸身上。又甜又脏，却出乎意料地有效。',
    },
    chat: {
      en: 'Gumdrop Shooter insists every shot is a gift. The zombies never say thank you, which he finds deeply rude.',
      zh: '软糖射手坚持认为每一发都是礼物。僵尸从不道谢，他觉得这太没礼貌了。',
    },
    props: { SunCost: 125, Cooldown: 5 }, palette: 'candy', mix: 0.65,
  },
  {
    codename: 'lollipop_lobber', base: 'cabbagepult', world: 'candyland',
    name: { en: 'Lollipop Lobber', zh: '棒棒糖投手' },
    brief: { en: 'Lobs spinning lollipops', zh: '抛出旋转的棒棒糖' },
    intro: {
      en: 'Lollipop Lobbers hurl spinning candy over the lane and onto the heads of the unprepared.',
      zh: '棒棒糖投手把旋转的糖果越过前排，砸在毫无防备的僵尸头上。',
    },
    chat: {
      en: 'Lollipop Lobber was told sharing is caring. He now shares at a distance, at speed.',
      zh: '棒棒糖投手被教导“分享就是关爱”。于是他现在远距离、高速度地分享。',
    },
    props: { SunCost: 100 }, palette: 'candyMint', mix: 0.6,
  },
  {
    codename: 'jellybean_wall', base: 'wallnut', world: 'candyland',
    name: { en: 'Jellybean Wall', zh: '软糖坚果墙' },
    brief: { en: 'Bouncy, chewy defense', zh: '又弹又韧的防御' },
    intro: {
      en: 'Jellybean Walls are dense, chewy, and tough to bite through. Zombies tire of the effort long before the wall does.',
      zh: '软糖坚果墙又密又韧，很难咬穿。僵尸往往在它倒下之前就先累了。',
    },
    chat: {
      en: 'Jellybean Wall has been called many things, most of them flavors. He refuses to answer to “licorice”.',
      zh: '软糖坚果墙被人叫过很多名字，大多是口味。唯独“甘草味”他拒不答应。',
    },
    props: { SunCost: 50 }, toughnessMult: 1.25, palette: 'candy', mix: 0.7,
  },
  {
    codename: 'sugarbloom', base: 'sunflower', world: 'candyland',
    name: { en: 'Sugarbloom', zh: '糖霜向日葵' },
    brief: { en: 'Produces sun, dusted in sugar', zh: '裹着糖霜产出阳光' },
    intro: {
      en: 'Sugarbloom turns sunlight into energy faster than any garden has a right to expect, mostly out of sugar rush.',
      zh: '糖霜向日葵把阳光转化成能量的速度快得离谱，全靠糖分上头。',
    },
    chat: {
      en: 'Sugarbloom has not stopped vibrating since the Candy Kingdom opened. Nobody is brave enough to tell her.',
      zh: '自从糖果王国开放，糖霜向日葵就一直在发抖。没人敢告诉她。',
    },
    props: { SunCost: 50 }, palette: 'candyMint', mix: 0.55,
  },

  {
    codename: 'magma_pea', base: 'firepeashooter', world: 'volcano',
    name: { en: 'Magma Pea', zh: '熔岩豌豆' },
    brief: { en: 'Shoots molten peas', zh: '发射熔融豌豆' },
    intro: {
      en: 'Magma Peas fire molten peas that burn on contact. Use oven mitts when handling the seed packet.',
      zh: '熔岩豌豆发射一碰就燃的熔融豌豆。拿种子包时请戴上隔热手套。',
    },
    chat: {
      en: 'Magma Pea grew up inside a volcano and still calls every other plant “cold”.',
      zh: '熔岩豌豆在火山里长大，至今仍把别的植物都叫作“凉的”。',
    },
    props: { SunCost: 175 }, palette: 'magma', mix: 0.65,
  },
  {
    codename: 'obsidian_nut', base: 'tallnut', world: 'volcano',
    name: { en: 'Obsidian Nut', zh: '黑曜石坚果' },
    brief: { en: 'Razor-edged tall wall', zh: '锋利的高大坚果墙' },
    intro: {
      en: 'Obsidian Nuts are cooled lava glass shaped like walls. Hard, tall, and not recommended for licking.',
      zh: '黑曜石坚果是冷却后的火山玻璃，被塑成了墙的模样。又硬又高，请勿舔舐。',
    },
    chat: {
      en: 'Obsidian Nut is very proud of his edges. He will tell you about them while a zombie chews on him.',
      zh: '黑曜石坚果很为自己的棱角自豪，哪怕僵尸正啃着他，他也要接着讲。',
    },
    props: { SunCost: 125 }, toughnessMult: 1.3, palette: 'magmaAsh', mix: 0.7,
  },
  {
    codename: 'cinder_marigold', base: 'marigold', world: 'volcano',
    name: { en: 'Cinder Marigold', zh: '余烬金盏花' },
    brief: { en: 'Drops glowing coins', zh: '掉落发光的金币' },
    intro: {
      en: 'Cinder Marigolds bloom in ash and drop coins still warm from the forge. Wait a moment before picking them up.',
      zh: '余烬金盏花在灰烬中盛开，掉下的金币还带着炉火的余温。捡之前稍等一下。',
    },
    chat: {
      en: 'Cinder Marigold insists she is not “smoldering”. She is “radiating”. There is a difference, apparently.',
      zh: '余烬金盏花坚称自己不是“闷烧”，而是“散发”。据说这两者有区别。',
    },
    props: {}, special: [], palette: 'magma', mix: 0.6,
  },
  {
    codename: 'lava_melon', base: 'melonpult', world: 'volcano',
    name: { en: 'Lava Melon', zh: '熔岩西瓜投手' },
    brief: { en: 'Lobs flaming melons', zh: '抛出燃烧的西瓜' },
    intro: {
      en: 'Lava Melons launch glowing melons that splash everything nearby with heat.',
      zh: '熔岩西瓜投手发射灼热的西瓜，周围的一切都会被热浪溅到。',
    },
    chat: {
      en: 'Lava Melon is the reason the picnic area has a safety perimeter now.',
      zh: '熔岩西瓜投手就是野餐区现在要设安全线的原因。',
    },
    props: { SunCost: 350 }, palette: 'magmaAsh', mix: 0.65,
  },

  {
    codename: 'pearl_pea', base: 'snowpea', world: 'deepsea',
    name: { en: 'Pearl Pea', zh: '珍珠豌豆' },
    brief: { en: 'Fires slowing pearls', zh: '发射减速的珍珠' },
    intro: {
      en: 'Pearl Peas launch cold, glossy pearls that slow zombies right down. The shine is entirely intentional.',
      zh: '珍珠豌豆发射冰凉圆润的珍珠，让僵尸慢下来。这份光泽完全是故意的。',
    },
    chat: {
      en: 'Pearl Pea began as a small irritation. Look at him now. The zombies are still irritated.',
      zh: '珍珠豌豆起初只是一点小烦恼。看看他现在。僵尸们依旧很烦恼。',
    },
    props: { SunCost: 175 }, palette: 'abyssPearl', mix: 0.6,
  },
  {
    codename: 'coral_wall', base: 'wallnut', world: 'deepsea',
    name: { en: 'Coral Wall', zh: '珊瑚墙' },
    brief: { en: 'Reef-grown defense', zh: '礁石里长出的防御' },
    intro: {
      en: 'Coral Walls grow slowly and stand firm. Zombies that stop to admire them rarely finish the thought.',
      zh: '珊瑚墙生长缓慢，却稳如磐石。停下来欣赏它们的僵尸，往往想不完这个念头。',
    },
    chat: {
      en: 'Coral Wall has hosted three crabs, a clownfish, and one confused zombie. All rent-free.',
      zh: '珊瑚墙收留过三只螃蟹、一条小丑鱼和一只迷路的僵尸，全都不收房租。',
    },
    props: { SunCost: 50 }, toughnessMult: 1.15, palette: 'abyss', mix: 0.7,
  },
  {
    codename: 'anglerchomp', base: 'chomper', world: 'deepsea',
    name: { en: 'Anglerchomp', zh: '鮟鱇大嘴花' },
    brief: { en: 'Lures and swallows zombies', zh: '诱捕并吞下僵尸' },
    intro: {
      en: 'Anglerchomps dangle a glowing lure to draw zombies close, then swallow them whole. Digestion takes a while.',
      zh: '鮟鱇大嘴花垂下发光的诱饵把僵尸引过来，然后一口吞下。消化需要一点时间。',
    },
    chat: {
      en: 'Anglerchomp insists the lure is a “friendly lantern”. The zombies agree, right up until they do not.',
      zh: '鮟鱇大嘴花坚称那只诱饵是“友好的小灯笼”。僵尸们也这么认为，直到不这么认为为止。',
    },
    props: { SunCost: 150 }, palette: 'abyss', mix: 0.6,
  },
  {
    codename: 'glowfin_lantern', base: 'plantern', world: 'deepsea',
    name: { en: 'Glowfin Lantern', zh: '荧鳍灯笼' },
    brief: { en: 'Lights up the dark', zh: '照亮黑暗' },
    intro: {
      en: 'Glowfin Lanterns bathe the surrounding lawn in soft bioluminescent light, which is wonderful for visibility and terrible for sneaking.',
      zh: '荧鳍灯笼用柔和的生物荧光照亮周围的草坪，视野大好，偷偷摸摸却不行了。',
    },
    chat: {
      en: 'Glowfin Lantern has never once been lost in the dark. Everyone else has, constantly, and she finds it hilarious.',
      zh: '荧鳍灯笼从没在黑暗中迷过路。别人老迷路，她觉得特别好笑。',
    },
    props: { SunCost: 25 }, palette: 'abyssPearl', mix: 0.55,
  },

  {
    codename: 'bubblegum_bomb', base: 'cherry_bomb', world: 'candyland',
    name: { en: 'Bubblegum Bomb', zh: '泡泡糖炸弹' },
    brief: { en: 'Pops in a sticky blast', zh: '黏糊糊地炸开' },
    intro: {
      en: 'Bubblegum Bombs blow up into a huge pink bubble, then pop. The cleanup is the zombies\' problem.',
      zh: '泡泡糖炸弹会鼓成一个巨大的粉色泡泡，然后“啪”地炸开。善后是僵尸的事。',
    },
    chat: {
      en: 'Bubblegum Bomb has been told not to chew with her mouth open. She does not have a mouth. She remains defiant.',
      zh: '有人叫泡泡糖炸弹嚼东西时别张嘴。她根本没有嘴，但依然不服气。',
    },
    props: { SunCost: 150 }, palette: 'candy', mix: 0.65,
  },
  {
    codename: 'caramel_mine', base: 'potatomine', world: 'candyland',
    name: { en: 'Caramel Mine', zh: '焦糖地雷' },
    brief: { en: 'Buried sticky trap', zh: '埋在地下的黏性陷阱' },
    intro: {
      en: 'Caramel Mines slowly harden underground until a zombie steps on one. Then it is mostly an apology and a loud bang.',
      zh: '焦糖地雷在地下慢慢凝固，直到有僵尸一脚踩上来。接下来就是一声巨响，外加一句抱歉。',
    },
    chat: {
      en: 'Caramel Mine spends most of his day underground thinking about dessert. This is also how he explodes.',
      zh: '焦糖地雷大半天都埋在地下想甜点。他爆炸的时候也是这么想的。',
    },
    props: { SunCost: 25 }, palette: 'candyMint', mix: 0.6,
  },
  {
    codename: 'candy_corner', base: 'kernelpult', world: 'candyland',
    name: { en: 'Candy Corner', zh: '糖果角' },
    brief: { en: 'Lobs candy corns and sticky gum', zh: '投掷糖玉米和黏糊糊的泡泡糖' },
    intro: {
      en: 'Candy Corners lob candy corns at zombies, then follow up with sticky bubblegum to hold them in place.',
      zh: '糖果角向僵尸投出糖果玉米，接着再甩出黏糊糊的泡泡糖，把它们粘住。',
    },
    chat: {
      en: 'Candy Corner considers the corns a snack and the gum a strategy. The zombies were not consulted.',
      zh: '糖果角认为糖玉米是零食，泡泡糖是战术。僵尸们没有被征求意见。',
    },
    props: { SunCost: 100 }, palette: 'candy', mix: 0.55,
  },

  {
    codename: 'magma_snapdragon', base: 'snapdragon', world: 'volcano',
    name: { en: 'Magma Snapdragon', zh: '熔岩龙草' },
    brief: { en: 'Breathes molten fire', zh: '喷吐熔融的火焰' },
    intro: {
      en: 'Magma Snapdragons breathe a short, furious burst of flame across several tiles. Keep marshmallows at a respectful distance.',
      zh: '熔岩龙草会朝前方几格喷出一股短促而猛烈的火焰。棉花糖请保持敬意的距离。',
    },
    chat: {
      en: 'Magma Snapdragon is unbothered by heat. He is bothered by being called “a very large match”.',
      zh: '熔岩龙草不怕热，只怕被人叫作“一根特别大的火柴”。',
    },
    props: { SunCost: 225 }, palette: 'magma', mix: 0.65,
  },
  {
    codename: 'cinder_squash', base: 'squash', world: 'volcano',
    name: { en: 'Cinder Squash', zh: '余烬南瓜' },
    brief: { en: 'Smashes zombies flat', zh: '把僵尸砸扁' },
    intro: {
      en: 'Cinder Squashes leap onto the first zombie to wander close. The ashes are mostly decorative.',
      zh: '余烬南瓜会扑向第一个靠近的僵尸。身上的灰烬主要是装饰。',
    },
    chat: {
      en: 'Cinder Squash keeps a list of every zombie he has flattened. It is a short list. It is also a very flat list.',
      zh: '余烬南瓜记着每一个被他砸扁的僵尸。名单不长，而且每个都很扁。',
    },
    props: { SunCost: 50 }, palette: 'magmaAsh', mix: 0.65,
  },
  {
    codename: 'ember_puff', base: 'puffshroom', world: 'volcano',
    name: { en: 'Ember Puff', zh: '火星小喷菇' },
    brief: { en: 'Free, tiny, glowing spores', zh: '免费的发光小孢子' },
    intro: {
      en: 'Ember Puffs spit tiny glowing spores at nearby zombies. They are small, cheap, and always slightly on fire.',
      zh: '火星小喷菇朝附近的僵尸吐出发光的小孢子。个头小、不要钱，而且总有点着火。',
    },
    chat: {
      en: 'Ember Puff would like everyone to know that “slightly on fire” is a vibe, not an emergency.',
      zh: '火星小喷菇希望大家明白，“有点着火”是一种风格，不是紧急情况。',
    },
    props: { SunCost: 0 }, palette: 'magma', mix: 0.55,
  },

  {
    codename: 'abyss_kelp', base: 'tanglekelp', world: 'deepsea',
    name: { en: 'Abyss Kelp', zh: '深渊海带' },
    brief: { en: 'Drags a zombie to the deep', zh: '把一只僵尸拖进深海' },
    intro: {
      en: 'Abyss Kelp lurks quietly until a zombie gets close, then pulls it under. Nobody has asked where it goes.',
      zh: '深渊海带静静潜伏，等僵尸走近便把它拖入水下。没人问过它去了哪里。',
    },
    chat: {
      en: 'Abyss Kelp knows exactly where the missing zombies go. He says it is “very nice, mostly dark”.',
      zh: '深渊海带清楚失踪的僵尸去了哪儿。他说那里“很不错，就是有点黑”。',
    },
    props: { SunCost: 25 }, palette: 'abyss', mix: 0.6,
  },
  {
    codename: 'urchin_spike', base: 'spikeweed', world: 'deepsea',
    name: { en: 'Urchin Spike', zh: '海胆尖刺' },
    brief: { en: 'Pricks everything that walks over', zh: '扎伤一切踩上来的东西' },
    intro: {
      en: 'Urchin Spikes sit flat on the lawn and wait. Anything that steps on them regrets it at length.',
      zh: '海胆尖刺平铺在草地上等待。踩上来的东西都会后悔很久。',
    },
    chat: {
      en: 'Urchin Spike is surprisingly gentle once you get to know him. Nobody has, because of the spikes.',
      zh: '海胆尖刺其实很温柔，可惜因为那些刺，没人了解过他。',
    },
    props: { SunCost: 100 }, palette: 'abyssPearl', mix: 0.6,
  },
  {
    codename: 'eel_reed', base: 'lightningreed', world: 'deepsea',
    name: { en: 'Eel Reed', zh: '电鳗芦苇' },
    brief: { en: 'Zaps zombies in chains', zh: '电击并连锁僵尸' },
    intro: {
      en: 'Eel Reeds crackle with deep-sea electricity that jumps from one zombie to the next. Please do not touch the water.',
      zh: '电鳗芦苇噼啪作响，深海电流在僵尸之间跳跃。请勿触碰水面。',
    },
    chat: {
      en: 'Eel Reed is a naturally shocking personality. She says the puns are not intentional.',
      zh: '电鳗芦苇天生“电”力十足。她说这些双关绝不是故意的。',
    },
    props: { SunCost: 125 }, palette: 'abyss', mix: 0.6,
  },
];

// Codenames of custom plants that were renamed or removed. The build drops their leftover feature entries.
export const retiredPlants = ['candycorn_pult'];

// Zombies. `sprite` is the card art name (Zombie_<sprite>_0.webp). `props` overrides ZombieProps keys.
export const zombies = [
  {
    codename: 'candy_basic', base: 'tutorial', world: 'candyland', sprite: 'candybasic',
    name: { en: 'Sugar Rush Zombie', zh: '糖分过载僵尸' },
    intro: { en: 'A zombie running on pure sugar. It is not faster, just more confident about it.', zh: '靠纯糖分运转的僵尸。并没有更快，只是更有自信。' },
    chat: { en: 'Sugar Rush Zombie has had nine lollipops and a revelation. The revelation is brains.', zh: '糖分过载僵尸吃了九根棒棒糖，还有了个顿悟。顿悟的内容是脑子。' },
    props: {}, palette: 'candy', mix: 0.6,
  },
  {
    codename: 'candy_armor1', base: 'tutorial_armor1', world: 'candyland', sprite: 'candyarmor1',
    name: { en: 'Gumdrop-head Zombie', zh: '软糖头僵尸' },
    intro: { en: 'Wears an oversized gumdrop as a helmet. It absorbs hits with a satisfying squish.', zh: '头戴一颗超大软糖当头盔，挨打时会发出一声令人满足的“噗叽”。' },
    chat: { en: 'Gumdrop-head Zombie knows it is only a helmet. It is also, technically, lunch.', zh: '软糖头僵尸知道那只是头盔。严格来说，它也算午餐。' },
    props: {}, palette: 'candyMint', mix: 0.6,
  },
  {
    codename: 'candy_armor2', base: 'tutorial_armor2', world: 'candyland', sprite: 'candyarmor2',
    name: { en: 'Toffee-bucket Zombie', zh: '太妃糖桶僵尸' },
    intro: { en: 'Carries a hardened toffee pail on its head. Very durable, and very hard on the teeth.', zh: '头顶一只凝固的太妃糖桶。非常耐打，也非常伤牙。' },
    chat: { en: 'Toffee-bucket Zombie loves the sound a good hit makes. “Crunch,” he calls it. “Bad news,” says the pail.', zh: '太妃糖桶僵尸喜欢被敲出的声响，他管那叫“嘎嘣”。那只桶则管它叫“坏消息”。' },
    props: {}, palette: 'candy', mix: 0.7,
  },
  {
    codename: 'candy_gargantuar', base: 'tutorial_gargantuar', world: 'candyland', sprite: 'candygargantuar',
    name: { en: 'Gummy Gargantuar', zh: '软糖巨人僵尸' },
    intro: { en: 'A giant gummy brute that smashes plants flat, then bounces back a little. Tough to put down.', zh: '一只巨大的软糖壮汉，把植物砸扁后还会弹回一点。很难放倒。' },
    chat: { en: 'Gummy Gargantuar was assembled from four zombies and a candy mold. Nobody asked it how it feels.', zh: '软糖巨人僵尸由四只僵尸和一个糖果模具拼成。没人问过它感觉如何。' },
    props: {}, palette: 'candyMint', mix: 0.7,
  },

  {
    codename: 'magma_basic', base: 'mummy', world: 'volcano', sprite: 'magmabasic',
    name: { en: 'Cinder Zombie', zh: '余烬僵尸' },
    intro: { en: 'Smolders as it shuffles. It is mostly ash, and mostly unbothered.', zh: '一边走一边冒烟。主要成分是灰烬，而且基本不当回事。' },
    chat: { en: 'Cinder Zombie leaves footprints that glow for a few seconds. He considers this branding.', zh: '余烬僵尸的脚印会亮上几秒。他认为这是品牌建设。' },
    props: {}, palette: 'magma', mix: 0.6,
  },
  {
    codename: 'magma_armor1', base: 'mummy_armor1', world: 'volcano', sprite: 'magmaarmor1',
    name: { en: 'Slag-cone Zombie', zh: '熔渣锥帽僵尸' },
    intro: { en: 'A cone of cooled slag shields its head. It cracks, glows, and holds on a little longer than expected.', zh: '头上扣着一只冷却的熔渣锥帽，会开裂、发光，比预想的多撑一会儿。' },
    chat: { en: 'Slag-cone Zombie was told the hat was “just a rock”. He has been wearing it ever since, out of spite.', zh: '熔渣锥帽僵尸被告知这顶帽子“不过是块石头”。他从此赌气一直戴着。' },
    props: {}, palette: 'magmaAsh', mix: 0.6,
  },
  {
    codename: 'magma_explorer', base: 'explorer', world: 'volcano', sprite: 'magmaexplorer',
    name: { en: 'Lava Walker Zombie', zh: '踏岩行者僵尸' },
    intro: { en: 'Carries a flaming torch that sets plants alight along the lane. Very proud of the torch.', zh: '举着火把，把一路上的植物点燃。对这支火把非常自豪。' },
    chat: { en: 'Lava Walker Zombie walked across a lava field once. He tells everyone. Nobody has the heart to mention the boots.', zh: '踏岩行者僵尸曾走过一片熔岩地，逢人便讲。没人忍心提那双靴子的事。' },
    props: {}, palette: 'magma', mix: 0.65,
  },
  {
    codename: 'magma_gargantuar', base: 'egypt_gargantuar', world: 'volcano', sprite: 'magmagargantuar',
    name: { en: 'Basalt Gargantuar', zh: '玄武岩巨人僵尸' },
    intro: { en: 'A hulking zombie fused with volcanic rock. It launches an Imp Mummy when damaged.', zh: '与火山岩融为一体的庞然巨人，受伤时会弹出一只小鬼木乃伊。' },
    chat: { en: 'Basalt Gargantuar has never been cold. It is one of the few things he is humble about.', zh: '玄武岩巨人僵尸从没觉得冷过。这是他为数不多愿意谦虚的事。' },
    props: {}, palette: 'magmaAsh', mix: 0.7,
  },

  {
    codename: 'deep_basic', base: 'pirate', world: 'deepsea', sprite: 'deepbasic',
    name: { en: 'Trench Zombie', zh: '海沟僵尸' },
    intro: { en: 'Dragged itself up from the ocean floor. Mostly seaweed, entirely determined.', zh: '从海底一路爬上来的僵尸。大半是海藻，意志却无比坚定。' },
    chat: { en: 'Trench Zombie remembers the pressure down there fondly. Up here it is all light and noise and plants.', zh: '海沟僵尸怀念海底的压强。这上面又是光又是噪音，还有植物。' },
    props: {}, palette: 'abyss', mix: 0.6,
  },
  {
    codename: 'deep_armor1', base: 'pirate_armor1', world: 'deepsea', sprite: 'deeparmor1',
    name: { en: 'Barnacle-cone Zombie', zh: '藤壶锥帽僵尸' },
    intro: { en: 'A barnacle-crusted cone protects its head. It scrapes, it clings, and it is extremely salty.', zh: '头上扣着一只布满藤壶的锥帽，刮擦、附着，而且咸得要命。' },
    chat: { en: 'Barnacle-cone Zombie is not sure which part is the hat and which is the barnacles. Neither are the barnacles.', zh: '藤壶锥帽僵尸分不清哪部分是帽子、哪部分是藤壶。藤壶们也分不清。' },
    props: {}, palette: 'abyssPearl', mix: 0.6,
  },
  {
    codename: 'deep_armor4', base: 'pirate_armor4', world: 'deepsea', sprite: 'deeparmor4',
    name: { en: 'Diving-helmet Zombie', zh: '潜水头盔僵尸' },
    intro: { en: 'A brass diving helmet makes it very hard to hurt. It sees little and hears less.', zh: '一顶黄铜潜水头盔让它极难受伤。它看不清也听不清。' },
    chat: { en: 'Diving-helmet Zombie has been breathing his own breath since 1923. He recommends it.', zh: '潜水头盔僵尸从 1923 年起就一直在呼吸自己的气息。他对此大力推荐。' },
    props: {}, palette: 'abyss', mix: 0.7,
  },
  {
    codename: 'deep_gargantuar', base: 'pirate_gargantuar', world: 'deepsea', sprite: 'deepgargantuar',
    name: { en: 'Leviathan Gargantuar', zh: '深渊巨人僵尸' },
    intro: { en: 'A colossal zombie draped in anchor chain. It fires off a Pirate Imp when damaged.', zh: '披着锚链的巨型僵尸，受伤时会弹出一只海盗小鬼。' },
    chat: { en: 'Leviathan Gargantuar is not the largest thing in the trench. He is the largest thing that can walk.', zh: '深渊巨人僵尸并不是海沟里最大的东西，却是最大的会走路的东西。' },
    props: {}, palette: 'abyssPearl', mix: 0.7,
  },
];
