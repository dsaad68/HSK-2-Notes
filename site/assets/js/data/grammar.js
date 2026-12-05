/* ==========================================================================
   Grammar — the 小语讲堂 grammar points of the textbook, lesson by lesson.

   Sentences are written as tokens joined by " · ":  汉字|pīnyīn|role
   Roles colour the chip:  m = the grammar word itself (吧, 是…的, 请…)
                           f = the focus / describer / chosen option
                           p = pivot or head noun, n = number, w = measure word
   Quiz items:  t: "pick"  → opts[0] is the answer (shown shuffled)
                t: "order" → parts are the answer, in order (shown shuffled)
   The first five quiz items of each point are its own "Check yourself";
   the first two also go into the lesson quiz; all go into the mixed review.
   ========================================================================== */
(function () {
  "use strict";
  /* Titles of the textbook lessons (课文), from its contents page: zh, pinyin, English.
     The lessons below repeat theirs; 10 and 11 are here for when their grammar is added. */
  window.HSK_LESSON_TITLES = {
    1: ["她请我们吃了北京烤鸭", "Tā qǐng wǒmen chīle Běijīng kǎoyā", "She treated us to Peking duck"],
    2: ["还是打车去北大吧", "Háishi dǎchē qù Běi-Dà ba", "Let's take a taxi to Peking University instead"],
    3: ["我想去西安旅游", "Wǒ xiǎng qù Xī'ān lǚyóu", "I want to visit Xi'an"],
    4: ["你穿红色的很好看", "Nǐ chuān hóngsè de hěn hǎokàn", "You look pretty good in red"],
    5: ["第一次去中国朋友家", "Dì-yī cì qù Zhōngguó péngyou jiā", "Visiting a Chinese friend's home for the first time"],
    6: ["小雪，生日快乐！", "Xiǎoxuě, shēngrì kuàilè!", "Happy birthday, Xiaoxue!"],
    7: ["他篮球打得很好", "Tā lánqiú dǎ de hěn hǎo", "He plays basketball very well"],
    8: ["虽然你忘了，但是我记得", "Suīrán nǐ wàng le, dànshì wǒ jìde", "Even though you forgot, I remembered"],
    9: ["我去买杯奶茶", "Wǒ qù mǎi bēi nǎichá", "I'm going to buy a cup of bubble tea"],
    10: ["就要考试了", "Jiù yào kǎoshì le", "The exam is coming"],
    11: ["我最喜欢吃中国菜", "Wǒ zuì xǐhuan chī Zhōngguó cài", "I like Chinese food the most"]
  };

  window.HSK_GRAMMAR = {
    LESSONS: [
      {
        n: 1, zh: "她请我们吃了北京烤鸭", py: "Tā qǐng wǒmen chīle Běijīng kǎoyā", en: "She treated us to Peking duck",
        points: [
          {
            id: "ba", zh: "语气助词“吧”", en: "吧 for a guess", short: "吧？", vis: "ba",
            formulas: [{ parts: [["a question you can guess", ""], ["吧？", "m"]] }],
            rule: "Put <b class=\"han\">吧</b> at the end of a question when you already think you know the answer. The question becomes a guess: “…, right?” or “I suppose…?”",
            note: "<b class=\"han\">吗</b> asks because you don't know. <b class=\"han\">吧</b> asks because you think you do, and you'd like the other person to say yes.",
            steps: [
              ["A statement", "<span class=\"han\">陈天中是泰国人。</span> You know it, so you just say it."],
              ["吗: a real question", "Add <span class=\"han\">吗</span> when you have no idea. The answer could be yes or no."],
              ["吧: a guess", "Add <span class=\"han\">吧</span> when you think it's true and just want to check: “He's Thai, right?”"]
            ],
            examples: [
              { zh: "你们|nǐmen · 就是|jiù shì · 她的|tā de · 学生|xuésheng · 吧|ba|m · ？", en: "So you must be her students?" },
              { zh: "她|tā · 唱歌|chàng gē · 很|hěn · 好听|hǎotīng · 吧|ba|m · ？", en: "She sings really well, doesn't she?" },
              { zh: "陈天中|Chén Tiānzhōng · 是|shì · 泰国人|Tàiguó rén · 吧|ba|m · ？", en: "Chen Tianzhong is from Thailand, I suppose?" }
            ],
            quiz: [
              { t: "pick", say: "A is fairly sure the phone is B's and just wants to check.", ctx: [["A", "这是你的手机＿＿？"], ["B", "对，是我的手机，谢谢你！"]], opts: ["吧", "吗", "呢"],
                en: "A: This is your phone, right? · B: Yes, it's my phone. Thank you!",
                why: "A already thinks it's B's phone, so the question is a guess: <b class=\"han\">吧</b>. (<span class=\"han\">吗</span> would mean A has no idea.)" },
              { t: "order", ctx: [["A", "很晚了，＿＿？"], ["B", "那我们明天再去学校找她。"]], parts: ["老师|lǎoshī", "回家|huí jiā", "了|le", "吧|ba"],
                en: "A: It's late. The teacher has gone home, I guess? · B: Then let's go to the school to find her tomorrow.",
                why: "It's late, so A guesses: <span class=\"han\">老师回家了<b>吧</b></span>. 吧 always goes at the very end." },
              { t: "pick", ctx: [["A", "你＿＿？认识你很高兴。"], ["B", "是。认识你，我也很高兴。"]], opts: ["是小雪吧", "吧是小雪", "是吧小雪"],
                en: "A: You must be Xiaoxue? Nice to meet you. · B: Yes. Nice to meet you too.",
                why: "First the whole question, then <b class=\"han\">吧</b>: <span class=\"han\">你是小雪吧？</span>" },
              { t: "pick", say: "Which one is a guess? (You think the answer is yes.)", ctx: [], opts: ["你是老师吧？", "你是老师吗？", "你是老师。"],
                en: "You're a teacher, right?",
                why: "<b class=\"han\">吧</b> at the end turns it into a guess. <span class=\"han\">吗</span> is a real question, and the last one is just a statement." },
              { t: "order", ctx: [["A", "＿＿？"], ["B", "是啊，我很喜欢唱歌。"]], parts: ["你|nǐ", "很|hěn", "喜欢|xǐhuan", "唱歌|chàng gē", "吧|ba"],
                en: "A: You love singing, don't you? · B: Yes, I really like singing.",
                why: "A has noticed and guesses: <span class=\"han\">你很喜欢唱歌<b>吧</b></span>, with 吧 at the very end." }
            ]
          },
          {
            id: "shide", zh: "“是……的”句", en: "是……的 for the detail", short: "是……的", vis: "shide",
            formulas: [{ parts: [["是", "m"], ["when · where · how · who · why", "f"], ["verb", ""], ["的", "m"]] }],
            rule: "When something has <b>already happened</b>, <b class=\"han\">是……的</b> puts the spotlight on one detail of it: when, where, how, who or why. The detail goes straight after <span class=\"han\">是</span>, and <span class=\"han\">的</span> closes the sentence.",
            note: "In statements and questions you can drop <span class=\"han\">是</span>. In a negative sentence you can't: it's always <b class=\"han\">不是……的</b>.",
            steps: [
              ["It already happened", "<span class=\"han\">我来北京了。</span> I came to Beijing. That part is old news."],
              ["是 … 的 frames the detail", "Put the detail you want to talk about right after <span class=\"han\">是</span>, and <span class=\"han\">的</span> at the end."],
              ["Swap the detail", "When, how, with whom: the frame stays the same."],
              ["是 can go, except after 不", "In statements and questions <span class=\"han\">是</span> is optional. In <span class=\"han\">不是……的</span> it must stay."]
            ],
            examples: [
              { zh: "我们|wǒmen · 是|shì|m · 来旅游|lái lǚyóu|f · 的|de|m · 。", en: "We came here to travel.", tag: "why" },
              { zh: "苹果|píngguǒ · 在哪儿|zài nǎr|f · 买|mǎi · 的|de|m · ？", en: "Where did you buy the apples?", tag: "where · 是 dropped" },
              { zh: "我们|wǒmen · 不是|bú shì|m · 坐出租车|zuò chūzūchē|f · 去|qù · 的|de|m · 。", en: "We didn't go by taxi.", tag: "how · negative keeps 是" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "你是坐车来学校的吗？"], ["B", "不，我＿＿走路来的。"]], opts: ["是", "了", "吧"],
                en: "A: Did you come to school by car? · B: No, I walked here.",
                why: "B corrects <i>how</i> they came, so it's <b class=\"han\">是……的</b>: <span class=\"han\">我是走路来的</span>." },
              { t: "order", ctx: [["A", "＿＿？"], ["B", "我是在书店看见安妮的。"]], parts: ["你|nǐ", "是|shì", "在哪儿|zài nǎr", "看见|kànjiàn", "安妮|Ānnī", "的|de"],
                en: "A: Where did you see Annie? · B: I saw Annie at the bookshop.",
                why: "Ask about the place: <span class=\"han\"><b>是</b> + 在哪儿 + 看见安妮 + <b>的</b></span>." },
              { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我们不是坐出租车去的。", "我们不坐出租车去的。", "我们没是坐出租车去的。"],
                en: "We didn't go by taxi.",
                why: "In the negative you can't drop <span class=\"han\">是</span>: always <b class=\"han\">不是……的</b>." },
              { t: "order", ctx: [["A", "你今天是几点到学校的？"], ["B", "＿＿。"]], parts: ["我|wǒ", "是|shì", "八点|bā diǎn", "到|dào", "的|de"],
                en: "A: What time did you get to school today? · B: I got here at eight.",
                why: "The detail is the time: <span class=\"han\">我<b>是</b>八点到<b>的</b></span>." },
              { t: "pick", ctx: [["A", "你是什么时候来中国的？"], ["B", "我是去年＿＿。"]], opts: ["来的", "来了", "来吧"],
                en: "A: When did you come to China? · B: I came last year.",
                why: "A asks <i>when</i> with 是……的, so B answers the same way and closes with <b class=\"han\">的</b>: <span class=\"han\">我是去年来的</span>." }
            ]
          },
          {
            id: "pivot", zh: "兼语句", en: "请 · 让 · 叫 + someone + action", short: "请 · 让 · 叫", vis: "pivot",
            formulas: [{ parts: [["someone", ""], ["请 / 让 / 叫", "m"], ["someone else", "p"], ["does something", ""]] }],
            rule: "One person in the middle does two jobs. They are the <b>object</b> of <span class=\"han\">请 / 让 / 叫</span> and the <b>subject</b> of the next verb. That's how you say “invite, let or tell someone to do something”.",
            note: "<b class=\"han\">请</b> qǐng: invite, ask politely · <b class=\"han\">让</b> ràng: let, have someone do · <b class=\"han\">叫</b> jiào: tell someone to do.",
            steps: [
              ["Two actions", "<span class=\"han\">叫</span> tell, and <span class=\"han\">回家</span> go home, in one sentence."],
              ["Tell whom?", "<span class=\"han\">孩子们</span>: they are the object of <span class=\"han\">叫</span>."],
              ["Who goes home?", "<span class=\"han\">孩子们</span> again: now they are the subject of <span class=\"han\">回家</span>."],
              ["One person, two jobs", "That middle person is the pivot. Swap <span class=\"han\">叫</span> for <span class=\"han\">请</span> or <span class=\"han\">让</span> to change the tone."]
            ],
            examples: [
              { zh: "我|wǒ · 想|xiǎng · 请|qǐng|m · 你|nǐ|p · 帮个忙|bāng ge máng · 。", en: "I'd like to ask you for a favour." },
              { zh: "王老师|Wáng lǎoshī · 让|ràng|m · 我们|wǒmen|p · 说中文|shuō Zhōngwén · 。", en: "Teacher Wang has us speak Chinese." },
              { zh: "妈妈|māma · 叫|jiào|m · 孩子们|háizimen|p · 回家|huí jiā · 。", en: "Mum tells the children to come home." }
            ],
            quiz: [
              { t: "order", ctx: [["A", "小雪，你去哪儿？"], ["B", "我去超市。＿＿。"]], parts: ["妈妈|māma", "叫|jiào", "我|wǒ", "买|mǎi", "水果|shuǐguǒ"],
                en: "A: Xiaoxue, where are you going? · B: To the supermarket. Mum told me to buy some fruit.",
                why: "<span class=\"han\">妈妈</span> tells <span class=\"han\">我</span>, and <span class=\"han\">我</span> buys the fruit: <span class=\"han\">我</span> is the pivot." },
              { t: "pick", ctx: [["A", "明天我想＿＿朋友们来家里吃饭。"], ["B", "好的，我下班后去买点儿菜。"]], opts: ["请", "给", "在"],
                en: "A: Tomorrow I'd like to invite some friends over for dinner. · B: OK, I'll buy some food after work.",
                why: "Inviting someone to do something: <b class=\"han\">请</b> + person + action." },
              { t: "pick", ctx: [["A", "家月，王老师让＿＿去找她。"], ["B", "好的，我现在就去找她。"]], opts: ["你", "她", "了"],
                en: "A: Jiayue, Teacher Wang wants you to go and see her. · B: OK, I'll go and find her now.",
                why: "<span class=\"han\">王老师</span> has <b class=\"han\">你</b> go: you're the pivot, the one who does the going." },
              { t: "pick", ctx: [["A", "你今天怎么这么早回家？"], ["B", "老师＿＿我们早点儿回家。"]], opts: ["让", "是", "在"],
                en: "A: Why are you home so early today? · B: The teacher let us go home early.",
                why: "Letting someone do something: <b class=\"han\">让</b> + person + action. <span class=\"han\">我们</span> is the pivot." },
              { t: "order", ctx: [["A", "周末你做什么？"], ["B", "＿＿。"]], parts: ["朋友|péngyou", "请|qǐng", "我|wǒ", "看|kàn", "电影|diànyǐng"],
                en: "A: What are you doing at the weekend? · B: A friend has invited me to a film.",
                why: "<span class=\"han\">朋友</span> invites <span class=\"han\">我</span>, and <span class=\"han\">我</span> watches the film: <span class=\"han\">朋友<b>请</b>我看电影</span>." }
            ]
          }
        ]
      },
      {
        n: 2, zh: "还是打车去北大吧", py: "Háishi dǎchē qù Běi-Dà ba", en: "Let's take a taxi to Peking University instead",
        points: [
          {
            id: "haishi", zh: "固定格式“还是……吧”", en: "还是……吧 for the better choice", short: "还是……吧", vis: "haishi",
            formulas: [{ parts: [["还是", "m"], ["the better option", "f"], ["吧", "m"]] }],
            rule: "After weighing the options, use <b class=\"han\">还是……吧</b> to suggest the one that seems better: “we'd better…”, “let's just…”.",
            note: "This isn't the “or” <span class=\"han\">还是</span> of questions (<span class=\"han\">你喝茶还是咖啡？</span>). Here it means “all things considered”.",
            steps: [
              ["Two options", "Walk there, or take a taxi?"],
              ["A reason", "<span class=\"han\">太远了</span>: it's too far."],
              ["还是 + choice + 吧", "Put the better option between <span class=\"han\">还是</span> and <span class=\"han\">吧</span>: let's just take a taxi."]
            ],
            examples: [
              { zh: "我们|wǒmen · 还是|háishi|m · 打车去|dǎ chē qù|f · 吧|ba|m · 。", en: "Let's just take a taxi." },
              { zh: "那件衣服|nà jiàn yīfu · 很|hěn · 好看|hǎokàn · ， · 还是|háishi|m · 买那件|mǎi nà jiàn|f · 吧|ba|m · 。", en: "That one looks great. Better buy that one." },
              { zh: "你|nǐ · 第一次|dì-yī cì · 去北京|qù Běijīng · ， · 还是|háishi|m · 找个人接你|zhǎo ge rén jiē nǐ|f · 吧|ba|m · 。", en: "It's your first time in Beijing, so you'd better have someone meet you." }
            ],
            quiz: [
              { t: "order", ctx: [["A", "今天你怎么去公司？"], ["B", "打车太贵了，＿＿。"]], parts: ["我|wǒ", "还是|háishi", "坐地铁|zuò dìtiě", "去|qù", "吧|ba"],
                en: "A: How are you getting to work today? · B: A taxi is too expensive, I'd better take the subway.",
                why: "The better choice sits between the two words: <span class=\"han\">我<b>还是</b>坐地铁去<b>吧</b></span>." },
              { t: "pick", ctx: [["A", "明天有雨，我们＿＿。"], ["B", "好的，那就今天去。"]], opts: ["还是今天去吧", "还是明天去吧", "今天去还是吧"],
                en: "A: It's going to rain tomorrow, we'd better go today. · B: OK, today then.",
                why: "Rain tomorrow makes today the better choice, and the choice goes between <b class=\"han\">还是</b> and <b class=\"han\">吧</b>." },
              { t: "pick", ctx: [["A", "不好意思，我今天太忙了，你＿＿。"], ["B", "好的，我们去找天中帮忙。"]], opts: ["还是找别人吧", "找别人还是吧", "还是吧找别人"],
                en: "A: Sorry, I'm too busy today, you'd better ask someone else. · B: OK, we'll ask Tianzhong for help.",
                why: "<b class=\"han\">还是</b> + the better option + <b class=\"han\">吧</b>: <span class=\"han\">还是找别人吧</span>." },
              { t: "pick", say: "Which one means “Let's just eat at home”?", ctx: [], opts: ["我们还是在家吃吧。", "我们在家吃还是吧。", "我们还是吧在家吃。"],
                en: "Let's just eat at home.",
                why: "The choice <span class=\"han\">在家吃</span> sits between <b class=\"han\">还是</b> and <b class=\"han\">吧</b>." },
              { t: "order", ctx: [["A", "这件衣服太贵了。"], ["B", "那你＿＿。"]], parts: ["还是|háishi", "买|mǎi", "那件|nà jiàn", "吧|ba"],
                en: "A: This one is too expensive. · B: Then you'd better buy that one.",
                why: "Too expensive, so the other one is better: <span class=\"han\"><b>还是</b>买那件<b>吧</b></span>." }
            ]
          },
          {
            id: "duo", zh: "用“多”表达概数", en: "多 for “a bit more than”", short: "二十多 · 五块多", vis: "duo",
            formulas: [
              { cap: "10, 20, 100, 4万…", parts: [["round number", "n"], ["多", "m"], ["measure", "w"]] },
              { cap: "1–9, 15, 22…", parts: [["other number", "n"], ["measure", "w"], ["多", "m"]] }
            ],
            rule: "<b class=\"han\">多</b> after a number means “and a bit more”: twenty-odd, just over five. Where it goes depends on the number.",
            note: "A multiple of ten (10, 20, 100, 4万) takes <span class=\"han\">多</span> straight after the number: <b class=\"han\">二十多个</b>. Any other number takes it after the measure word: <b class=\"han\">五块多</b>.",
            steps: [
              ["多 = a bit more", "Not exactly the number. A little over it."],
              ["Round tens: number + 多 + measure", "<span class=\"han\">二十多个</span>: somewhere from 21 to 29."],
              ["Other numbers: measure + 多", "<span class=\"han\">五块多</span>: five kuai and a bit of change."]
            ],
            examples: [
              { zh: "北京大学|Běijīng Dàxué · 有|yǒu · 四万|sìwàn|n · 多|duō|m · 名|míng|w · 学生|xuésheng · 呢|ne · ！", en: "Peking University has over forty thousand students!" },
              { zh: "教室里|jiàoshì li · 有|yǒu · 二十|èrshí|n · 多|duō|m · 个|ge|w · 学生|xuésheng · 。", en: "There are twenty-odd students in the classroom." },
              { zh: "这两个苹果|zhè liǎng ge píngguǒ · 五|wǔ|n · 块|kuài|w · 多|duō|m · 钱|qián · 。", en: "These two apples cost just over five kuai." }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "你这件衣服多少钱？"], ["B", "＿＿。"]], opts: ["一百多块", "一百块多", "多一百块"],
                en: "A: How much was this jacket? · B: A bit over a hundred kuai.",
                why: "100 is a round number, so <b class=\"han\">多</b> goes right after it: <span class=\"han\">一百<b>多</b>块</span>." },
              { t: "pick", ctx: [["A", "你家的小狗几岁了？"], ["B", "＿＿。"]], opts: ["两岁多", "两多岁", "多两岁"],
                en: "A: How old is your puppy? · B: A bit over two.",
                why: "2 isn't a multiple of ten, so <b class=\"han\">多</b> goes after the measure word <span class=\"han\">岁</span>: <span class=\"han\">两岁<b>多</b></span>." },
              { t: "order", ctx: [["A", "家里还有苹果吗？"], ["B", "还有＿＿。"]], parts: ["十|shí", "多|duō", "个|ge"],
                en: "A: Are there any apples left at home? · B: There are still ten or so.",
                why: "10 is round: <span class=\"han\">十<b>多</b>个</span>." },
              { t: "pick", ctx: [["A", "你们学校有多少老师？"], ["B", "有＿＿老师。"]], opts: ["三十多个", "三十个多", "多三十个"],
                en: "A: How many teachers are there at your school? · B: Thirty-odd.",
                why: "30 is a multiple of ten, so <b class=\"han\">多</b> goes right after it: <span class=\"han\">三十<b>多</b>个</span>." },
              { t: "pick", ctx: [["A", "你学中文多长时间了？"], ["B", "＿＿了。"]], opts: ["一年多", "一多年", "多一年"],
                en: "A: How long have you been learning Chinese? · B: A bit over a year.",
                why: "1 isn't a multiple of ten, so <b class=\"han\">多</b> goes after <span class=\"han\">年</span>: <span class=\"han\">一年<b>多</b></span>." }
            ]
          },
          {
            id: "attr", zh: "动词短语作定语", en: "An action that describes a noun", short: "……的 + noun", vis: "attr",
            formulas: [{ parts: [["(someone) does something", "f"], ["的", "m"], ["noun", "p"]] }],
            rule: "To say <i>which</i> thing you mean, put a whole action (<span class=\"han\">学中文</span>) or “someone does something” (<span class=\"han\">朋友给我</span>) in front of the noun, joined by <b class=\"han\">的</b>.",
            note: "English puts this after the noun: “the cup a friend gave me”. Chinese always puts it first: <b class=\"han\">朋友给我的杯子</b>.",
            steps: [
              ["Start with the thing", "<span class=\"han\">杯子</span>: a cup. But which one?"],
              ["Describe it in front", "<span class=\"han\">朋友给我</span> + <span class=\"han\">的</span>: the one a friend gave me."],
              ["English is the mirror image", "English adds the description after the noun. Chinese puts it before."]
            ],
            examples: [
              { zh: "他们卖|tāmen mài|f · 的|de|m · 电影票|diànyǐngpiào|p · 也|yě · 很|hěn · 便宜|piányi · 。", en: "The film tickets they sell are cheap too." },
              { zh: "现在|xiànzài · 学中文|xué Zhōngwén|f · 的|de|m · 学生|xuésheng|p · 很|hěn · 多|duō · 。", en: "Lots of students are learning Chinese now." },
              { zh: "这|zhè · 是|shì · 朋友给我|péngyou gěi wǒ|f · 的|de|m · 杯子|bēizi|p · 。", en: "This is the cup a friend gave me." }
            ],
            quiz: [
              { t: "order", ctx: [["A", "＿＿？"], ["B", "很好吃，我很喜欢你做的菜。"]], parts: ["我|wǒ", "做|zuò", "的|de", "菜|cài", "好吃吗|hǎochī ma"],
                en: "A: Is the food I made good? · B: It's delicious, I love your cooking.",
                why: "Which food? The food I made: <span class=\"han\">我做<b>的</b>菜</span>, describer first." },
              { t: "pick", ctx: [["A", "这是谁＿＿的苹果？"], ["B", "我买的，很好吃。"]], opts: ["买", "是", "很"],
                en: "A: Who bought these apples? · B: I did, they're really good.",
                why: "Which apples? The ones someone bought: <span class=\"han\">谁<b>买</b>的苹果</span>. B answers <span class=\"han\">我买的</span>." },
              { t: "order", ctx: [["A", "我觉得＿＿很好看。"], ["B", "你穿也好看，想不想买一件？"]], parts: ["小雪|Xiǎoxuě", "穿|chuān", "的|de", "衣服|yīfu"],
                en: "A: I think the clothes Xiaoxue is wearing look nice. · B: They'd look good on you too. Want to buy one?",
                why: "<span class=\"han\">小雪穿</span> describes <span class=\"han\">衣服</span>, so it comes first, then <b class=\"han\">的</b>." },
              { t: "pick", ctx: [["A", "那个＿＿的人是谁？"], ["B", "是我们的新老师。"]], opts: ["在打电话", "打电话在", "电话在打"],
                en: "A: Who's that person on the phone? · B: Our new teacher.",
                why: "The action describes <span class=\"han\">人</span>, so the whole action goes before <b class=\"han\">的</b>: <span class=\"han\">在打电话的人</span>." },
              { t: "order", ctx: [["A", "＿＿在哪儿？"], ["B", "在桌子上。"]], parts: ["昨天|zuótiān", "买|mǎi", "的|de", "书|shū"],
                en: "A: Where's the book I bought yesterday? · B: On the table.",
                why: "Which book? The one bought yesterday: <span class=\"han\">昨天买<b>的</b>书</span>, describer first." }
            ]
          }
        ]
      },
      {
        n: 3, zh: "我想去西安旅游", py: "Wǒ xiǎng qù Xī'ān lǚyóu", en: "I want to visit Xi'an",
        points: [
          {
            id: "result", zh: "结果补语", en: "Complement of result", short: "学会 · 做好", vis: "result",
            formulas: [
              { cap: "did it", parts: [["subject", ""], ["verb", ""], ["result", "f"], ["了", ""]] },
              { cap: "didn't", parts: [["subject", ""], ["没(有)", "m"], ["verb", ""], ["result", "f"]] },
              { cap: "ask 1", parts: [["verb + result", "f"], ["了吗 / (了)没有", "m"]] },
              { cap: "ask 2", parts: [["verb", ""], ["没", "m"], ["verb", ""], ["result", "f"]] }
            ],
            rule: "Put a <b>verb or an adjective</b> right after the verb to say how the action turned out: <span class=\"han\">做<b>好</b></span> (cooked, so it's ready), <span class=\"han\">吃<b>完</b></span> (eaten, so it's finished), <span class=\"han\">来<b>晚</b></span> (came, and it was late).",
            note: "The negative is <b class=\"han\">没(有)</b> before the verb, and the <span class=\"han\">了</span> has to go: <span class=\"han\">我没吃完饭</span>, not <span class=\"han\">我没吃完饭了</span>. There are three ways to ask: <b class=\"han\">……了吗</b>, <b class=\"han\">……了没有</b>, and <b class=\"han\">学没学会</b>.",
            results: [
              { zh: "好", py: "hǎo", en: "done, ready, properly", ex: "菜|cài · 都|dōu · 做|zuò · 好|hǎo|f · 了|le · 。", tr: "All the dishes are done." },
              { zh: "完", py: "wán", en: "finished, used up", ex: "我|wǒ · 吃|chī · 完|wán|f · 饭|fàn · 了|le · 。", tr: "I've finished eating." },
              { zh: "晚", py: "wǎn", en: "late", ex: "小雪|Xiǎoxuě · 今天|jīntiān · 来|lái · 晚|wǎn|f · 了|le · 。", tr: "Xiaoxue came late today." },
              { zh: "对", py: "duì", en: "correct, right", ex: "这几个字|zhè jǐ ge zì · 都|dōu · 写|xiě · 对|duì|f · 了|le · 。", tr: "All of these characters are written correctly." },
              { zh: "懂", py: "dǒng", en: "understand", ex: "这本书|zhè běn shū · 我|wǒ · 没|méi · 看|kàn · 懂|dǒng|f · 。", tr: "I didn't understand this book." },
              { zh: "会", py: "huì", en: "have learned, can do it now", ex: "你|nǐ · 学|xué · 没|méi · 学|xué · 会|huì|f · ？", tr: "Have you learned it?" }
            ],
            steps: [
              ["Just the action", "<span class=\"han\">我学了。</span> I studied. Did it work out? The sentence doesn't say."],
              ["Add the result", "Right after the verb: <span class=\"han\">学 + 会</span>. Now it worked: I've learned it. The book's results: <span class=\"han\">好 完 晚 对 懂</span> (and <span class=\"han\">会</span>)."],
              ["Negative: 没, and 了 drops", "<span class=\"han\">我没学会。</span> 没 goes before the verb and <span class=\"han\">了</span> disappears."],
              ["Three ways to ask", "<span class=\"han\">……了吗？</span> · <span class=\"han\">……了没有？</span> · <span class=\"han\">学没学会？</span>"]
            ],
            examples: [
              { zh: "菜|cài · 都|dōu · 做|zuò · 好|hǎo|f · 了|le · 。", en: "All the dishes are done.", tag: "做 + 好" },
              { zh: "我|wǒ · 吃|chī · 完|wán|f · 饭|fàn · 了|le · 。", en: "I've finished eating.", tag: "吃 + 完" },
              { zh: "小雪|Xiǎoxuě · 今天|jīntiān · 来|lái · 晚|wǎn|f · 了|le · 。", en: "Xiaoxue came late today.", tag: "来 + 晚" },
              { zh: "我|wǒ · 没|méi|m · 吃|chī · 完|wán|f · 饭|fàn · 。", en: "I haven't finished eating.", tag: "negative · no 了" },
              { zh: "你|nǐ · 吃|chī · 完|wán|f · 饭|fàn · 了吗|le ma|m · ？", en: "Have you finished eating?", tag: "ask 1" },
              { zh: "小雪|Xiǎoxuě · 来|lái · 晚|wǎn|f · 了|le · 没有|méiyǒu|m · ？", en: "Was Xiaoxue late?", tag: "ask 2" },
              { zh: "你|nǐ · 学|xué · 没|méi|m · 学|xué · 会|huì|f · ？", en: "Have you learned it?", tag: "ask 3" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "小明，你＿＿衣服没有？"], ["B", "我穿好了。"]], opts: ["穿好", "好穿", "穿了好"],
                en: "A: Xiaoming, have you got your clothes on? · B: Yes, I'm dressed.",
                why: "The result goes straight after the verb: <span class=\"han\">穿<b>好</b>衣服</span>. B answers <span class=\"han\">穿好了</span>." },
              { t: "pick", ctx: [["A", "老师，我写完了。"], ["B", "很好，这几个字都＿＿了。（对）"]], opts: ["写对", "对写", "写了对"],
                en: "A: Teacher, I've finished writing. · B: Good, all of these characters are right.",
                why: "<span class=\"han\">写</span> + the result <span class=\"han\">对</span>: <span class=\"han\">写对了</span>, written correctly." },
              { t: "pick", ctx: [["A", "这本书你＿＿？"], ["B", "没看懂，我有很多问题。"]], opts: ["看懂了吗", "看了懂吗", "懂看了吗"],
                en: "A: Did you understand this book? · B: Not really, I have a lot of questions.",
                why: "Verb + result + <b class=\"han\">了吗</b>: <span class=\"han\">看懂了吗</span>. B's negative is <span class=\"han\">没看懂</span>: 没 + verb + result, with no 了." },
              { t: "order", ctx: [["A", "你吃完饭了吗？"], ["B", "＿＿，我还很饿。"]], parts: ["我|wǒ", "没|méi", "吃|chī", "完|wán", "饭|fàn"],
                en: "A: Have you finished eating? · B: I haven't finished my meal, I'm still hungry.",
                why: "<b class=\"han\">没</b> goes before the verb: <span class=\"han\">我<b>没</b>吃完饭</span>. No 了." },
              { t: "pick", ctx: [["A", "这个字你＿＿？"], ["B", "学会了，谢谢老师。"]], opts: ["学没学会", "学会没学", "没学学会"],
                en: "A: Have you learned this character? · B: Yes, I've got it, thank you, teacher.",
                why: "The third way to ask: verb + <b class=\"han\">没</b> + verb + result: <span class=\"han\">学没学会</span>." },
              { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我没做好菜。", "我没做好菜了。", "我没有做菜好。"],
                en: "I haven't finished cooking.",
                why: "<span class=\"han\">没</span> + verb + result, and the <span class=\"han\">了</span> has to go." },
              { t: "order", ctx: [["A", "小雪＿＿？"], ["B", "没有，她八点就到了。"]], parts: ["来|lái", "晚|wǎn", "了|le", "没有|méiyǒu"],
                en: "A: Was Xiaoxue late? · B: No, she got here at eight.",
                why: "Verb + result + <span class=\"han\">了</span> + <b class=\"han\">没有</b>: <span class=\"han\">来晚了没有</span>." }
            ]
          },
          {
            id: "redup1", zh: "动词重叠（1）", en: "Verb reduplication: a short, casual try", short: "想想 · 休息休息", vis: "redup1",
            formulas: [
              { cap: "1 syllable", parts: [["A", "f"], ["(一)", "m"], ["A", "f"]] },
              { cap: "2 syllables", parts: [["AB", "f"], ["AB", "m"]] },
              { cap: "separable", parts: [["A", "f"], ["A", "m"], ["B", ""]] }
            ],
            rule: "Say an action twice to make it <b>short and light</b>: “have a go”, “a bit”, “just try it”. It sounds relaxed and is mostly spoken. It works for action verbs you can repeat or keep up, like <span class=\"han\">想 看 听 问 休息</span>.",
            note: "One syllable: <b class=\"han\">想想</b> or <b class=\"han\">想一想</b>. Two syllables: the whole word, <b class=\"han\">休息休息</b>. A separable word like <span class=\"han\">帮忙</span> only doubles the verb half: <b class=\"han\">帮帮忙</b>.",
            steps: [
              ["An action you can repeat", "<span class=\"han\">想</span> think. A verb for something you do, so it can be said again."],
              ["One syllable: A(一)A", "<span class=\"han\">想想</span> or <span class=\"han\">想一想</span>: think it over for a moment."],
              ["Two syllables: ABAB", "<span class=\"han\">休息休息</span>: the whole word repeats. Have a little rest."],
              ["Separable word: AAB", "<span class=\"han\">帮忙</span> becomes <span class=\"han\">帮帮忙</span>: only the verb half doubles, 忙 stays once."]
            ],
            examples: [
              { zh: "那你|nà nǐ · 再|zài · 想|xiǎng|m · 一|yi|m · 想|xiǎng|m · ， · 你|nǐ · 想好了|xiǎng hǎo le · ， · 我来|wǒ lái · 买票|mǎi piào · 。", en: "Then think about it again. Once you've decided, I'll buy the ticket.", tag: "A 一 A" },
              { zh: "我|wǒ · 有点儿|yǒudiǎnr · 累|lèi · ， · 现在|xiànzài · 想|xiǎng · 休息休息|xiūxi xiūxi|m · 。", en: "I'm a bit tired. I'd like to rest for a while now.", tag: "ABAB" },
              { zh: "你|nǐ · 能|néng · 过来|guòlai · 帮帮忙|bāngbang máng|m · 吗|ma · ？", en: "Can you come over and give me a hand?", tag: "AAB" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "家月，学校里有没有超市？"], ["B", "我也不知道，你去＿＿老师吧。"]], opts: ["问问", "问了问", "问问问"],
                en: "A: Jiayue, is there a supermarket at school? · B: I don't know either, go and ask the teacher.",
                why: "A casual suggestion, not done yet: <span class=\"han\">问<b>问</b>老师</span>. (<span class=\"han\">问了问</span> is for something that already happened.)" },
              { t: "pick", ctx: [["A", "那个人是谁？"], ["B", "你不认识？那我给你＿＿。"]], opts: ["介绍介绍", "介绍了介绍", "介绍一介绍"],
                en: "A: Who is that person? · B: You don't know them? Let me introduce you.",
                why: "Two syllables repeat as a whole word: <span class=\"han\">介绍介绍</span> (ABAB), with no <span class=\"han\">一</span> in between." },
              { t: "pick", ctx: [["A", "他的歌真好听！"], ["B", "是吗？让我＿＿。"]], opts: ["听听", "听了听", "听听了"],
                en: "A: His song is really nice! · B: Is it? Let me have a listen.",
                why: "Not yet done, just a try: <span class=\"han\">让我听听</span>." },
              { t: "order", ctx: [["A", "周末你想做什么？"], ["B", "＿＿。"]], parts: ["我|wǒ", "想|xiǎng", "在家|zài jiā", "休息|xiūxi", "休息|xiūxi"],
                en: "A: What would you like to do at the weekend? · B: I'd like to rest at home for a bit.",
                why: "<span class=\"han\">休息</span> has two syllables, so the whole word repeats: <span class=\"han\">休息休息</span>." },
              { t: "pick", ctx: [["A", "这个问题我不会做。"], ["B", "没关系，我来＿＿。"]], opts: ["帮帮忙", "帮忙帮忙", "帮忙忙"],
                en: "A: I can't do this question. · B: No problem, let me help.",
                why: "<span class=\"han\">帮忙</span> is separable, so only <span class=\"han\">帮</span> doubles: <span class=\"han\">帮帮忙</span> (AAB)." },
              { t: "order", ctx: [["A", "小雪，＿＿？"], ["B", "好的，我马上过来。"]], parts: ["你|nǐ", "能|néng", "过来|guòlai", "帮帮|bāngbang", "忙|máng", "吗|ma"],
                en: "A: Xiaoxue, can you come over and help? · B: OK, I'll be right there.",
                why: "<span class=\"han\">帮忙</span> becomes <span class=\"han\">帮帮忙</span>, the <span class=\"han\">忙</span> stays on the end." }
            ]
          },
          {
            id: "redup2", zh: "动词重叠（2）", en: "Verb reduplication: it already happened", short: "看了看 · 休息了一下", vis: "redup2",
            formulas: [
              { cap: "1 syllable", parts: [["A", "f"], ["了", "m"], ["A", "f"]] },
              { cap: "2 syllables", parts: [["AB", "f"], ["了", "m"], ["一下", "f"]] },
              { cap: "separable", parts: [["A", "f"], ["了", "m"], ["AB", "f"]] }
            ],
            rule: "When the short action <b>already took place</b>, <b class=\"han\">了</b> slips into the middle: <span class=\"han\">看<b>了</b>看</span>, “took a look”. Two-syllable verbs usually can't double here, so they take <span class=\"han\">了一下</span> instead.",
            note: "Not yet done: <span class=\"han\">看看</span>. Already done: <b class=\"han\">看了看</b>. Two syllables: <b class=\"han\">休息了一下</b>, never <span class=\"han\">休息休息了</span>. Separable: <b class=\"han\">帮了帮忙</b>.",
            steps: [
              ["It already happened", "<span class=\"han\">看看</span> is for a casual try that hasn't happened yet. Once it has, <span class=\"han\">了</span> has to come in."],
              ["One syllable: A了A", "<span class=\"han\">看了看</span>: <span class=\"han\">了</span> sits between the two. I took a look."],
              ["Two syllables: AB了一下", "<span class=\"han\">休息</span> doesn't double. Say <span class=\"han\">休息了一下</span>: I had a short rest."],
              ["Separable word: A了AB", "<span class=\"han\">帮了帮忙</span>: the verb half doubles around <span class=\"han\">了</span>, and 忙 stays on the end."]
            ],
            examples: [
              { zh: "我|wǒ · 看|kàn|f · 了|le|m · 看|kàn|f · 网上的|wǎng shàng de · 介绍|jièshào · 。", en: "I took a look at the introduction online.", tag: "A 了 A" },
              { zh: "我|wǒ · 休息|xiūxi|f · 了|le|m · 一下|yíxià|f · ， · 现在|xiànzài · 觉得|juéde · 不|bù · 累|lèi · 了|le · 。", en: "I rested for a bit and don't feel tired now.", tag: "AB 了 一下" },
              { zh: "他|tā · 昨天|zuótiān · 来|lái · 帮|bāng|f · 了|le|m · 帮忙|bāng máng|f · 。", en: "He came yesterday and helped out a bit.", tag: "A 了 AB" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "昨天你在家吗？"], ["B", "我有点儿事，＿＿了一下。"]], opts: ["出去", "出去出去", "出了去"],
                en: "A: Were you at home yesterday? · B: I had something to do and went out for a bit.",
                why: "Two syllables take <b class=\"han\">了一下</b>: <span class=\"han\">出去<b>了一下</b></span>." },
              { t: "pick", ctx: [["A", "你的手机是不是在桌子上？"], ["B", "我在桌子上＿＿，但没有。"]], opts: ["找了找", "找找", "找了找了"],
                en: "A: Is your phone on the table? · B: I looked on the table, but it wasn't there.",
                why: "It already happened, so <span class=\"han\">了</span> goes in the middle: <span class=\"han\">找<b>了</b>找</span>." },
              { t: "pick", ctx: [["A", "昨天下午你做什么了？"], ["B", "我在房间看了看书，＿＿字。"]], opts: ["写了写", "写写", "写一写了"],
                en: "A: What did you do yesterday afternoon? · B: I read a bit in my room and did some writing.",
                why: "<span class=\"han\">写字</span> is separable, so it's A了AB: <span class=\"han\">写<b>了</b>写字</span>." },
              { t: "order", ctx: [["A", "你今天去哪儿了？"], ["B", "＿＿。"]], parts: ["我|wǒ", "去|qù", "超市|chāoshì", "看|kàn", "了|le", "看|kàn"],
                en: "A: Where did you go today? · B: I went to the supermarket and had a look around.",
                why: "<span class=\"han\">看</span> + <b class=\"han\">了</b> + <span class=\"han\">看</span>: it already happened." },
              { t: "order", ctx: [["A", "你昨天不是很累吗？"], ["B", "＿＿，现在好多了。"]], parts: ["我|wǒ", "休息|xiūxi", "了|le", "一下|yíxià"],
                en: "A: Weren't you very tired yesterday? · B: I took a short rest, I'm much better now.",
                why: "<span class=\"han\">休息</span> has two syllables: <span class=\"han\">休息<b>了一下</b></span>." },
              { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["他昨天来帮了帮忙。", "他昨天来帮帮忙。", "他昨天来帮忙了帮。"],
                en: "He came yesterday and helped out a bit.",
                why: "Yesterday is done, so <span class=\"han\">了</span> goes in: <span class=\"han\">帮<b>了</b>帮忙</span> (A了AB)." }
            ]
          }
        ]
      },
      {
        n: 4, zh: "你穿红色的很好看", py: "Nǐ chuān hóngsè de hěn hǎokàn", en: "You look pretty good in red",
        points: [
          {
            id: "guo", zh: "动态助词“过”", en: "过 for “have done it before”", short: "去过 · 吃过", vis: "guo",
            formulas: [
              { cap: "did it", parts: [["subject", ""], ["verb", ""], ["过", "m"], ["object", ""]] },
              { cap: "never", parts: [["subject", ""], ["没(有)", "f"], ["verb", ""], ["过", "m"], ["object", ""]] },
              { cap: "ask 1 · 2", parts: [["verb + 过 + object", ""], ["吗 / 没有", "f"]] },
              { cap: "ask 3", parts: [["verb", ""], ["没", "f"], ["verb", ""], ["过", "m"], ["object", ""]] }
            ],
            rule: "Put <b class=\"han\">过</b> right after a verb to say that something <b>happened at some point in the past</b> and is over: “have been to”, “have eaten”, “have seen”. It is not still going on.",
            note: "The negative is <b class=\"han\">没(有)</b> before the verb, and this time <span class=\"han\">过</span> <b>stays</b>: <span class=\"han\">她没去过中国</span>. There are three ways to ask: <b class=\"han\">……过……吗</b>, <b class=\"han\">……过……没有</b>, and <b class=\"han\">去没去过</b>.",
            steps: [
              ["Just the verb", "<span class=\"han\">她去中国。</span> She goes to China. Nothing says it already happened."],
              ["Add 过", "<span class=\"han\">她去过中国。</span> She has been to China: it happened once, and it's over."],
              ["Negative: 没, and 过 stays", "<span class=\"han\">她没去过中国。</span> She has never been. 没 goes before the verb and <span class=\"han\">过</span> stays."],
              ["Three ways to ask", "<span class=\"han\">……过……吗？</span> · <span class=\"han\">……过……没有？</span> · <span class=\"han\">去没去过？</span>"]
            ],
            examples: [
              { zh: "她|tā · 去|qù · 过|guo|m · 中国|Zhōngguó · 。", en: "She has been to China.", tag: "did it" },
              { zh: "我|wǒ · 吃|chī · 过|guo|m · 饺子|jiǎozi · ， · 很|hěn · 好吃|hǎochī · 。", en: "I've had dumplings. They're delicious.", tag: "did it" },
              { zh: "她|tā · 没|méi|f · 去|qù · 过|guo|m · 中国|Zhōngguó · 。", en: "She has never been to China.", tag: "never · 过 stays" },
              { zh: "我们|wǒmen · 来|lái · 过|guo|m · 这家商场|zhè jiā shāngchǎng · 吗|ma|f · ？", en: "Have we been to this shopping centre before?", tag: "ask 1" },
              { zh: "陈天中|Chén Tiānzhōng · 吃|chī · 过|guo|m · 饺子|jiǎozi · 没有|méiyǒu|f · ？", en: "Has Chen Tianzhong had dumplings?", tag: "ask 2" },
              { zh: "你|nǐ · 看|kàn · 没|méi|f · 看|kàn · 过|guo|m · 那个电影|nàge diànyǐng · ？", en: "Have you seen that film?", tag: "ask 3" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "今天晚上我想看个电影。"], ["B", "这个电影不错，＿＿，你也看看吧。"]], opts: ["我看过", "我看了过", "我过看"],
                en: "A: Tonight I'd like to see a film. · B: This film is good, I've seen it. You should see it too.",
                why: "B has seen it before: verb + <b class=\"han\">过</b>, <span class=\"han\">我看<b>过</b></span>." },
              { t: "pick", ctx: [["A", "这家超市的苹果好吃吗？"], ["B", "＿＿，我也不知道。"]], opts: ["我没吃过", "我不吃过", "我没吃了"],
                en: "A: Are the apples at this supermarket good? · B: I've never tried them, I don't know either.",
                why: "Never done it: <b class=\"han\">没</b> + verb + <b class=\"han\">过</b>, and the 过 stays: <span class=\"han\">我没吃过</span>." },
              { t: "pick", ctx: [["A", "＿＿北京没有？"], ["B", "没去过，我很想去。"]], opts: ["你去过", "你去了过", "你过去"],
                en: "A: Have you been to Beijing? · B: No, I'd love to go.",
                why: "Ask 2: verb + <span class=\"han\">过</span> + object + <b class=\"han\">没有</b>: <span class=\"han\">你去过北京没有？</span>" },
              { t: "order", ctx: [["A", "你吃过饺子吗？"], ["B", "＿＿。"]], parts: ["我|wǒ", "没|méi", "吃|chī", "过|guo", "饺子|jiǎozi"],
                en: "A: Have you ever had dumplings? · B: No, I've never had dumplings.",
                why: "<span class=\"han\">没</span> goes before the verb and <span class=\"han\">过</span> stays: <span class=\"han\">我没吃过饺子</span>." },
              { t: "pick", ctx: [["A", "你＿＿那个电影？"], ["B", "看过，很好看。"]], opts: ["看没看过", "看过没看", "没看看过"],
                en: "A: Have you seen that film? · B: Yes, it's really good.",
                why: "Ask 3: verb + <b class=\"han\">没</b> + verb + <b class=\"han\">过</b>: <span class=\"han\">看没看过</span>." },
              { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["她没去过中国。", "她没去中国过。", "她没去了中国。"],
                en: "She has never been to China.",
                why: "<span class=\"han\">过</span> comes right after the verb, before the object, and it stays in the negative." },
              { t: "order", ctx: [["A", "陈天中＿＿？"], ["B", "吃过，他很喜欢。"]], parts: ["吃|chī", "过|guo", "饺子|jiǎozi", "没有|méiyǒu"],
                en: "A: Has Chen Tianzhong had dumplings? · B: Yes, he loves them.",
                why: "Verb + 过 + object + <b class=\"han\">没有</b>: <span class=\"han\">吃过饺子没有</span>." }
            ]
          },
          {
            id: "yinwei", zh: "因果复句“因为……，所以……”", en: "因为……所以……: because … so …", short: "因为……所以……", vis: "yinwei",
            formulas: [
              { cap: "as a pair", parts: [["因为", "m"], ["reason", "f"], ["所以", "m"], ["result", "p"]] },
              { cap: "just 因为", parts: [["因为", "m"], ["reason", "f"], ["result", "p"]] },
              { cap: "just 所以", parts: [["reason", "f"], ["所以", "m"], ["result", "p"]] }
            ],
            rule: "<b class=\"han\">因为</b> gives the <b>reason</b> and <b class=\"han\">所以</b> gives the <b>result</b>. Together they make a cause-and-effect sentence: “because …, so …”.",
            note: "Chinese says both words. English only uses one, never “because … so …”. You can use the pair, or just one of them: <span class=\"han\">因为我生病了，今天没去上班</span> is fine too.",
            steps: [
              ["A reason and a result", "<span class=\"han\">我生病了</span> (I was ill) and <span class=\"han\">今天没去上班</span> (I didn't go to work). One caused the other."],
              ["因为 marks the reason", "<span class=\"han\">因为</span> goes in front of the reason."],
              ["所以 marks the result", "<span class=\"han\">所以</span> goes in front of the result. Together they work as a pair."],
              ["Both, or just one", "You can keep only <span class=\"han\">因为</span> or only <span class=\"han\">所以</span>. Tap a word to switch it off and on."]
            ],
            examples: [
              { zh: "就是|jiùshì · 因为|yīnwèi|m · 没穿过|méi chuān guo|f · ， · 所以|suǒyǐ|m · 要试试|yào shìshi|p · 啊|a · ！", en: "It's exactly because I've never worn it that I want to try it on!", tag: "the pair" },
              { zh: "因为|yīnwèi|m · 我生病了|wǒ shēngbìng le|f · ， · 今天没去上班|jīntiān méi qù shàngbān|p · 。", en: "I was ill, so I didn't go to work today.", tag: "just 因为" },
              { zh: "我没去过他家|wǒ méi qù guo tā jiā|f · ， · 所以|suǒyǐ|m · 让他来车站接我|ràng tā lái chēzhàn jiē wǒ|p · 。", en: "I've never been to his home, so I asked him to pick me up at the station.", tag: "just 所以" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "你今天回来这么早啊！"], ["B", "＿＿。"]], opts: ["因为我有点儿累，所以早点儿回来了", "所以我有点儿累，因为早点儿回来了", "因为我有点儿累，因为早点儿回来了"],
                en: "A: You're home early today! · B: I'm a bit tired, so I came back early.",
                why: "The reason comes first with <b class=\"han\">因为</b>, then the result with <b class=\"han\">所以</b>." },
              { t: "pick", ctx: [["A", "你为什么想去西安旅游？"], ["B", "＿＿那儿有很多好吃的。"]], opts: ["因为", "所以", "还是"],
                en: "A: Why do you want to travel to Xi'an? · B: Because there's lots of good food there.",
                why: "<span class=\"han\">为什么</span> asks for the reason, so the answer starts with <b class=\"han\">因为</b>." },
              { t: "order", ctx: [["A", "天气这么好，你为什么不去外边玩玩？"], ["B", "＿＿。"]], parts: ["因为|yīnwèi", "我|wǒ", "有点儿累|yǒudiǎnr lèi", "所以|suǒyǐ", "想|xiǎng", "在家|zài jiā", "休息|xiūxi"],
                en: "A: The weather is so nice, why not go out and play? · B: I'm a bit tired, so I want to rest at home.",
                why: "Reason after <b class=\"han\">因为</b>, then <b class=\"han\">所以</b> and the result: <span class=\"han\">因为我有点儿累，所以想在家休息</span>." },
              { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["因为我生病了，所以今天没去上班。", "所以我生病了，因为今天没去上班。", "因为我生病了，因为今天没去上班。"],
                en: "I was ill, so I didn't go to work today.",
                why: "<b class=\"han\">因为</b> with the reason, <b class=\"han\">所以</b> with the result. Never the other way round." },
              { t: "pick", ctx: [["A", "你怎么让他来车站接你？"], ["B", "我没去过他家，＿＿让他来车站接我。"]], opts: ["所以", "因为", "但是"],
                en: "A: Why did you ask him to pick you up at the station? · B: I've never been to his home, so I asked him to pick me up.",
                why: "The reason is already said, so what follows is the result: <b class=\"han\">所以</b>." },
              { t: "order", ctx: [["A", "你为什么没去上班？"], ["B", "＿＿。"]], parts: ["因为|yīnwèi", "我|wǒ", "生病|shēngbìng", "了|le"],
                en: "A: Why didn't you go to work? · B: Because I was ill.",
                why: "Just the reason, with <b class=\"han\">因为</b> in front." }
            ]
          },
          {
            id: "dephrase", zh: "“的”字短语", en: "的 phrase: “the … one”", short: "红色的 · 买的", vis: "dephrase",
            formulas: [
              { cap: "with noun", parts: [["describer", "f"], ["的", "m"], ["noun", "p"]] },
              { cap: "的 phrase", parts: [["noun · pronoun · verb · adjective", "f"], ["的", "m"]] }
            ],
            rule: "Put <b class=\"han\">的</b> after a noun, pronoun, verb or adjective and you get a <b>“the … one”</b> phrase that works like a noun. When everyone knows what the thing is, you can leave the noun out.",
            note: "<span class=\"han\">红色的</span> = <span class=\"han\">红色的书包</span> (the red one). <span class=\"han\">买的</span> = <span class=\"han\">买的面包</span> (the one that was bought). <span class=\"han\">便宜的</span> = <span class=\"han\">便宜的衣服</span> (the cheap one).",
            steps: [
              ["Describer + 的 + noun", "<span class=\"han\">红色的书包</span>: the red school bag."],
              ["Everybody knows the noun", "You are both looking at the bags, so saying <span class=\"han\">书包</span> again is a waste."],
              ["Drop the noun", "<span class=\"han\">红色的</span>: the red one. <span class=\"han\">的</span> now stands in for the noun."],
              ["Many kinds of words work", "Nouns, pronouns, verbs and adjectives: <span class=\"han\">红色的 · 我的 · 妈妈买的 · 便宜的</span>."]
            ],
            examples: [
              { zh: "红色|hóngsè|f · 的|de|m · 、 · 绿色|lǜsè|f · 的|de|m · 、 · 黑色|hēisè|f · 的|de|m · ， · 你|nǐ · 想|xiǎng · 买|mǎi · 哪个|nǎge · ？", en: "The red one, the green one, the black one: which would you like to buy?", tag: "= 红色的书包" },
              { zh: "这个面包|zhège miànbāo · 是|shì · 爸爸买|bàba mǎi|f · 的|de|m · ， · 妈妈|māma · 买|mǎi|f · 的|de|m · 在|zài · 那儿|nàr · 。", en: "This bread was bought by Dad. The one Mum bought is over there.", tag: "= 买的面包" },
              { zh: "这件衣服|zhè jiàn yīfu · 太|tài · 贵|guì · 了|le · ， · 还是|háishi · 买|mǎi · 那件|nà jiàn · 便宜|piányi|f · 的|de|m · 吧|ba · 。", en: "This one is too expensive. You'd better buy the cheap one.", tag: "= 便宜的衣服" }
            ],
            quiz: [
              { t: "pick", ctx: [["A", "你看见我的书了吗？"], ["B", "桌子上那本是＿＿吗？"]], opts: ["你的", "你的书的", "的你"],
                en: "A: Have you seen my book? · B: Is the one on the desk yours?",
                why: "Everyone knows it's a book, so leave it out: <span class=\"han\">你<b>的</b></span>, “yours”." },
              { t: "pick", ctx: [["A", "小明，来吃个苹果吧。你吃哪个？"], ["B", "我要这个＿＿。"]], opts: ["红的", "红", "的红"],
                en: "A: Xiaoming, have an apple. Which one do you want? · B: I'll take this red one.",
                why: "Adjective + <b class=\"han\">的</b> stands in for the noun: <span class=\"han\">红的</span> = the red one." },
              { t: "pick", ctx: [["A", "今天的饭菜是爸爸做的，好吃吗？"], ["B", "好吃，但我更喜欢吃妈妈＿＿。"]], opts: ["做的", "做", "的做"],
                en: "A: Dad made today's meal, is it good? · B: It's good, but I like what Mum makes even more.",
                why: "Verb + <b class=\"han\">的</b>: <span class=\"han\">妈妈做的</span>, “the ones Mum makes”." },
              { t: "order", ctx: [["A", "你想买哪件衣服？"], ["B", "＿＿。"]], parts: ["我|wǒ", "想|xiǎng", "买|mǎi", "便宜|piányi", "的|de"],
                en: "A: Which piece of clothing do you want to buy? · B: I'd like to buy the cheap one.",
                why: "<span class=\"han\">便宜<b>的</b></span> replaces <span class=\"han\">便宜的衣服</span>." },
              { t: "pick", say: "Which sentence means “The one Mum bought is over there”?", ctx: [], opts: ["妈妈买的在那儿。", "妈妈的买在那儿。", "妈妈买在那儿的。"],
                en: "The one Mum bought is over there.",
                why: "The action comes first, then <b class=\"han\">的</b>: <span class=\"han\">妈妈买的</span>." },
              { t: "order", ctx: [["A", "你喜欢哪个书包？"], ["B", "＿＿。"]], parts: ["我|wǒ", "喜欢|xǐhuan", "黑色|hēisè", "的|de"],
                en: "A: Which school bag do you like? · B: I like the black one.",
                why: "<span class=\"han\">黑色<b>的</b></span>, with the noun left out." }
            ]
          }
        ]
      },
{
  n: 5, zh: "第一次去中国朋友家", py: "Dì-yī cì qù Zhōngguó péngyou jiā", en: "Visiting a Chinese friend's home for the first time",
  points: [
    {
      id: "qulai1", zh: "简单趋向补语（1）", en: "Verb + 来 / 去: which way it goes", short: "出来 · 下去", vis: "qulai1",
      formulas: [
        { cap: "toward me", parts: [["verb", ""], ["来", "m"]] },
        { cap: "away from me", parts: [["verb", ""], ["去", "m"]] },
        { cap: "special", parts: [["起", ""], ["来", "m"]] }
      ],
      rule: "Put <b class=\"han\">来</b> or <b class=\"han\">去</b> right after a verb to say <b>which way the action goes, measured from the speaker</b>. <b class=\"han\">来</b> moves <b>toward</b> the speaker, <b class=\"han\">去</b> moves <b>away from</b> the speaker. The verbs used most are <span class=\"han\">上 下 进 出 回 过</span>.",
      note: "Other verbs fit too: <span class=\"han\">叫 开 买 拿 请 送 要 找 走</span>, as in <span class=\"han\">她拿来一本中文书</span>. <b class=\"han\">起来</b> is a special case: it means <b>get up</b> (out of bed), or movement upward.",
      steps: [
        ["Verb + 来 / 去", "<span class=\"han\">你进来吧。</span> Come in. A verb, then <span class=\"han\">来</span> or <span class=\"han\">去</span>."],
        ["来: toward the speaker", "<span class=\"han\">我在外边呢，你出来吧。</span> I'm outside, so coming out moves toward me."],
        ["去: away from the speaker", "<span class=\"han\">你下去接她吧。</span> I'm up here, so going down moves away from me."],
        ["Other verbs fit too", "<span class=\"han\">她拿来一本中文书。</span> She brought a Chinese book. 叫, 开, 买, 拿, 请, 送, 要, 找 and 走 all work."],
        ["起来 is special", "<span class=\"han\">你起来吧。</span> Get up. It means getting out of bed, or moving upward."]
      ],
      examples: [
        { zh: "我|wǒ · 不|bù · 上|shàng · 去|qù|m · 了|le · ， · 就|jiù · 在|zài · 下面|xiàmian · 等|děng · 你|nǐ · 。", en: "I'm not going up. I'll wait for you down here.", tag: "away from me" },
        { zh: "家月|Jiāyuè · 到|dào · 下边|xiàbian · 了|le · ， · 你|nǐ · 下|xià · 去|qù|m · 接|jiē · 她|tā · 吧|ba · 。", en: "Jiayue has got downstairs. Go down and meet her.", tag: "away from me" },
        { zh: "我|wǒ · 在|zài · 外边|wàibian · 呢|ne · ， · 你|nǐ · 出|chū · 来|lái|m · 吧|ba · 。", en: "I'm outside. Come out!", tag: "toward me" },
        { zh: "她|tā · 拿|ná · 来|lái|m · 一|yì|n · 本|běn|w · 中文书|Zhōngwén shū · 。", en: "She brought a Chinese book.", tag: "other verbs" },
        { zh: "你|nǐ · 别|bié · 过|guò · 来|lái|m · 拿|ná · 了|le · ， · 我|wǒ · 给|gěi · 你|nǐ · 送|sòng · 去|qù|m · 。", en: "Don't come over to get it. I'll bring it to you.", tag: "来 and 去" },
        { zh: "今天|jīntiān · 早上|zǎoshang · 5点|wǔ diǎn · 她|tā · 就|jiù · 起来|qǐlái|m · 了|le · 。", en: "She got up at 5 this morning.", tag: "起来" },
        { zh: "你|nǐ · 起来|qǐlái|m · 吧|ba · ， · 让|ràng · 小妹妹|xiǎo mèimei · 坐|zuò · 这儿|zhèr · 。", en: "Get up, and let the little girl sit here.", tag: "起来" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "这就是我家，＿＿看看吧。"], ["B", "你家真漂亮！"]], opts: ["你进来", "你进去", "你出来"],
          en: "A: This is my home, come in and have a look. · B: Your home is really beautiful!",
          why: "A is at home and B is arriving, so going in moves <b>toward</b> the speaker: <b class=\"han\">进来</b>." },
        { t: "pick", ctx: [["A", "这些人都是你＿＿的吗？"], ["B", "对，他们都是我的朋友，你有事可以让他们帮忙。"]], opts: ["叫来", "叫去", "叫出"],
          en: "A: Did you call all these people over? · B: Yes, they're all my friends. If you need anything they can help.",
          why: "The people have come to where the speaker is: <b class=\"han\">叫来</b>." },
        { t: "pick", ctx: [["A", "喂！刘小雪，你什么时候下来？我们都在下面等你呢。"], ["B", "不好意思，我现在就＿＿。"]], opts: ["下去", "下来", "上去"],
          en: "A: Hey, Liu Xiaoxue, when are you coming down? We're all waiting for you downstairs. · B: Sorry, I'm coming down right now.",
          why: "B is the speaker, and B is upstairs. Going down moves <b>away from</b> B, so <b class=\"han\">下去</b>. A, downstairs, says <span class=\"han\">下来</span>." },
        { t: "pick", ctx: [["A", "我在楼下，你快＿＿吧。"], ["B", "好，等我一下。"]], opts: ["下来", "下去", "上来"],
          en: "A: I'm downstairs, come down quickly. · B: OK, wait a moment.",
          why: "A is downstairs and wants B to come toward A: <b class=\"han\">下来</b>." },
        { t: "order", ctx: [["A", "我在楼上等你呢。"], ["B", "好，＿＿。"]], parts: ["我|wǒ", "现在|xiànzài", "就|jiù", "上|shàng", "去|qù"],
          en: "A: I'm waiting upstairs. · B: OK, I'll come up right now.",
          why: "B is the speaker and is downstairs. Going up moves <b>away from</b> B, so <span class=\"han\">上<b>去</b></span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我在外边呢，你出来吧。", "我在外边呢，你来出吧。", "我在外边呢，你出吧来。"],
          en: "I'm outside. Come out!",
          why: "The verb comes first and <span class=\"han\">来</span> follows it: <span class=\"han\">出来</span>." },
        { t: "pick", ctx: [["A", "你怎么还在睡觉？都8点了！"], ["B", "好好好，我现在就＿＿。"]], opts: ["起来", "起去", "出来"],
          en: "A: Why are you still asleep? It's already 8 o'clock! · B: OK, OK, I'm getting up right now.",
          why: "<b class=\"han\">起来</b> is the special one: it means to get up." }
      ]
    },
    {
      id: "qulai2", zh: "简单趋向补语（2）", en: "Direction word + an object", short: "进教室来 · 买回", vis: "qulai2",
      formulas: [
        { cap: "place", parts: [["verb", ""], ["place", "p"], ["来 / 去", "m"]] },
        { cap: "thing, before", parts: [["verb", ""], ["thing", "p"], ["来 / 去", "m"]] },
        { cap: "thing, after", parts: [["verb", ""], ["来 / 去", "m"], ["thing", "p"]] },
        { cap: "上 下 进 出 回 过", parts: [["verb", ""], ["direction", "m"], ["object", "p"]] }
      ],
      rule: "When a verb has a direction word <b>and</b> an object, the object's position depends on what it is. A <b>place</b> goes <b>before</b> <span class=\"han\">来 / 去</span>: <span class=\"han\">进教室来</span>. A <b>thing</b> can go <b>before or after</b> it: <span class=\"han\">拿礼物来</span> or <span class=\"han\">送来一本书</span>.",
      note: "Verbs like <span class=\"han\">开 买 拿 请 送 要 找 走</span> can also take <span class=\"han\">上 下 进 出 回 过</span>. Then the verb usually has an object, and the object goes <b>after</b> the direction word: <span class=\"han\">买回了很多水果</span>. Put <span class=\"han\">了</span> right behind the direction word.",
      steps: [
        ["A place goes before 来 / 去", "<span class=\"han\">你们快进教室来吧。</span> Come into the classroom, quick! The place sits between 进 and 来."],
        ["A thing can go either side", "<span class=\"han\">你们还拿这么多礼物来了！</span> or <span class=\"han\">家月给我送来了一本书。</span> The thing can come before or after 来."],
        ["Verb + 上 / 下 / 进 / 出 / 回 / 过 + object", "<span class=\"han\">爸爸今天买回了很多水果。</span> Dad bought lots of fruit back. The object follows the direction word, and 了 sits right behind it."]
      ],
      examples: [
        { zh: "你们|nǐmen · 太|tài · 客气|kèqi · 了|le · ， · 还|hái · 拿|ná · 这么|zhème · 多|duō · 礼物|lǐwù · 来|lái|m · ！", en: "You're too kind, bringing so many gifts!", tag: "thing before 来" },
        { zh: "家月|Jiāyuè · 给|gěi · 我|wǒ · 送|sòng · 来|lái|m · 了|le · 一|yì|n · 本|běn|w · 书|shū · 。", en: "Jiayue sent me a book.", tag: "thing after 来" },
        { zh: "上课|shàngkè · 了|le · ， · 你们|nǐmen · 快|kuài · 进|jìn · 教室|jiàoshì · 来|lái|m · 吧|ba · 。", en: "Class has started. Come into the classroom quickly.", tag: "place before 来" },
        { zh: "爸爸|bàba · 今天|jīntiān · 买|mǎi · 回|huí|m · 了|le · 很|hěn · 多|duō · 水果|shuǐguǒ · 。", en: "Dad bought lots of fruit today.", tag: "verb + 回 + object" },
        { zh: "妈妈|māma · 拿|ná · 出|chū|m · 了|le · 二十|èrshí · 块|kuài · 钱|qián · ， · 让|ràng · 小雪|Xiǎoxuě · 自己|zìjǐ · 去|qù · 买|mǎi · 点儿|diǎnr · 吃|chī · 的|de · 。", en: "Mum took out twenty yuan and let Xiaoxue go and buy something to eat.", tag: "verb + 出 + object" },
        { zh: "他|tā · 进|jìn · 商店|shāngdiàn · 去|qù|m · 了|le · 。", en: "He went into the shop.", tag: "place before 去" },
        { zh: "我|wǒ · 给|gěi · 你|nǐ · 送|sòng · 去|qù|m · 一|yì|n · 杯|bēi|w · 茶|chá · 。", en: "I'll take you a cup of tea.", tag: "thing after 去" }
      ],
      quiz: [
        { t: "order", ctx: [["A", "小李没来吃饭吗？"], ["B", "他吃完了，已经＿＿了。"]], parts: ["回|huí", "公司|gōngsī", "去|qù"],
          en: "A: Isn't Xiao Li coming to eat? · B: He has finished, he has already gone back to the office.",
          why: "A place goes <b>before</b> <span class=\"han\">去</span>: <span class=\"han\">回公司去</span>." },
        { t: "pick", ctx: [["A", "这么多水果是谁＿＿的？"], ["B", "家月和李文。你现在想吃吗？我去洗一洗。"]], opts: ["送来", "送去", "送进"],
          en: "A: Who sent all this fruit? · B: Jiayue and Li Wen. Do you want some now? I'll go and wash it.",
          why: "The fruit has arrived where the speaker is: <b class=\"han\">送来</b>." },
        { t: "pick", ctx: [["A", "你看见天中了吗？"], ["B", "我看见他＿＿书店了。"]], opts: ["走进", "走进去", "走来"],
          en: "A: Have you seen Tianzhong? · B: I saw him walk into the bookshop.",
          why: "Verb + direction word + object, and the place follows the direction word: <span class=\"han\">走进书店了</span>. (If you add <span class=\"han\">去</span>, the place must come before it: <span class=\"han\">走进书店去了</span>.)" },
        { t: "order", ctx: [["A", "上课了，你们快＿＿吧！"], ["B", "好的，老师。"]], parts: ["进|jìn", "教室|jiàoshì", "来|lái"],
          en: "A: Class has started, come into the classroom quickly! · B: OK, teacher.",
          why: "The place sits between the verb and <span class=\"han\">来</span>: <span class=\"han\">进教室来</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["他进商店去了。", "他进去商店了。", "他去进商店了。"],
          en: "He went into the shop.",
          why: "A place goes between the verb and <span class=\"han\">去</span>: <span class=\"han\">进商店去了</span>." },
        { t: "pick", ctx: [["A", "这些水果是哪儿来的？"], ["B", "爸爸今天＿＿很多水果。"]], opts: ["买回了", "回买了", "买了回"],
          en: "A: Where did this fruit come from? · B: Dad bought lots of fruit today.",
          why: "Verb first, then the direction word, then <span class=\"han\">了</span>: <span class=\"han\">买回了</span>, and the object comes last." },
        { t: "order", ctx: [["A", "妈妈给小雪钱了吗？"], ["B", "给了，妈妈＿＿。"]], parts: ["拿|ná", "出|chū", "了|le", "二十块钱|èrshí kuài qián"],
          en: "A: Did Mum give Xiaoxue some money? · B: Yes, Mum took out twenty yuan.",
          why: "Verb + direction word + <span class=\"han\">了</span> + object: <span class=\"han\">拿出了二十块钱</span>." }
      ]
    },
    {
      id: "doule", zh: "固定格式“都……了”", en: "都……了: already", short: "都……了", vis: "doule",
      formulas: [
        { cap: "time", parts: [["都", "m"], ["time", "f"], ["了", "m"]] },
        { cap: "action / state", parts: [["subject", ""], ["都", "m"], ["verb phrase", "f"], ["了", "m"]] }
      ],
      rule: "<b class=\"han\">都……了</b> wraps a time, an amount or an action and says <b>“already”</b>: it has reached that point. It usually adds <b>emphasis</b>, often with a hint of impatience or dissatisfaction.",
      note: "Put <span class=\"han\">都</span> in front and <span class=\"han\">了</span> at the end of what you are stressing: <span class=\"han\">都12点了</span>, <span class=\"han\">我都去过北京了</span>. This <span class=\"han\">都</span> means “already”, not “all”.",
      steps: [
        ["Plain 了: it has become…", "<span class=\"han\">12点了。</span> It's twelve o'clock. A simple statement."],
        ["Add 都: already!", "<span class=\"han\">都12点了！</span> It's <b>already</b> twelve. 都 and 了 wrap the time."],
        ["Emphasis, often impatience", "<span class=\"han\">都8点半了，你还不起床吗？</span> It's already half past eight, still not up?"],
        ["Actions and states too", "<span class=\"han\">我都去过北京了。</span> I've already been to Beijing. <span class=\"han\">你的病都好了。</span> You're already better."]
      ],
      examples: [
        { zh: "都|dōu|m · 12点|shí'èr diǎn · 了|le|m · ， · 我们|wǒmen · 吃饭|chīfàn · 吧|ba · 。", en: "It's already 12. Let's eat.", tag: "time" },
        { zh: "都|dōu|m · 8点半|bā diǎn bàn · 了|le|m · ， · 你|nǐ · 还|hái · 不|bù · 起床|qǐchuáng · 吗|ma · ？", en: "It's already half past eight. Aren't you getting up yet?", tag: "time · impatient" },
        { zh: "我|wǒ · 都|dōu|m · 去|qù · 过|guo · 北京|Běijīng · 了|le|m · ， · 不|bù · 想|xiǎng · 再|zài · 去|qù · 了|le · 。", en: "I've already been to Beijing, so I don't want to go again.", tag: "action" },
        { zh: "你的病|nǐ de bìng · 都|dōu|m · 好|hǎo · 了|le|m · ， · 去|qù · 上班|shàngbān · 吧|ba · 。", en: "You're better already. Go to work.", tag: "state" },
        { zh: "孩子|háizi · 都|dōu|m · 六岁|liù suì · 了|le|m · 。", en: "The child is already six.", tag: "age" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "＿＿，我们快走吧。"], ["B", "没事，9点前到就不晚。"]], opts: ["都8点半了", "8点半都了", "都了8点半"],
          en: "A: It's already half past eight, let's hurry. · B: It's fine, as long as we get there before 9 it's not late.",
          why: "<b class=\"han\">都</b> in front, <b class=\"han\">了</b> at the end: <span class=\"han\">都8点半了</span>." },
        { t: "pick", ctx: [["A", "你这么晚回来，我们＿＿。"], ["B", "没关系，我在公司吃饭了。"]], opts: ["都吃完饭了", "吃都完饭了", "都吃完饭"],
          en: "A: You're back so late, we've already finished eating. · B: No problem, I ate at the office.",
          why: "The frame is <b class=\"han\">都……了</b>: <span class=\"han\">都吃完饭了</span>. Without the final <span class=\"han\">了</span> it isn't the pattern." },
        { t: "pick", ctx: [["A", "你的病＿＿，为什么还不去上班？"], ["B", "我想再休息休息。"]], opts: ["都好了", "好都了", "都好"],
          en: "A: You're already better, so why aren't you going to work? · B: I want to rest a bit more.",
          why: "An action or state sits inside the frame: <span class=\"han\">病<b>都</b>好<b>了</b></span>." },
        { t: "order", ctx: [["A", "现在几点了？"], ["B", "＿＿，快去睡觉吧。"]], parts: ["都|dōu", "十二点|shí'èr diǎn", "了|le"],
          en: "A: What time is it? · B: It's already twelve, go to bed.",
          why: "<span class=\"han\">都</span> first, the time in the middle, <span class=\"han\">了</span> last." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我都去过北京了，不想再去了。", "我去过都北京了，不想再去了。", "我都去过北京，不想再去了。"],
          en: "I've already been to Beijing, so I don't want to go again.",
          why: "<span class=\"han\">都</span> goes before the verb phrase and <span class=\"han\">了</span> closes it." },
        { t: "pick", ctx: [["A", "你怎么不再买一件？"], ["B", "我＿＿买了五件了。"]], opts: ["都", "才", "还"],
          en: "A: Why don't you buy another one? · B: I've already bought five.",
          why: "<b class=\"han\">都……了</b> means “already”: <span class=\"han\">我都买了五件了</span>." },
        { t: "order", ctx: [["A", "我们再走一会儿吧。"], ["B", "＿＿，不想再走了。"]], parts: ["我|wǒ", "都|dōu", "累|lèi", "了|le"],
          en: "A: Let's walk a bit more. · B: I'm already tired, I don't want to walk any more.",
          why: "A state fits too: <span class=\"han\">我都累了</span>." }
      ]
    }
  ]
},
{
  n: 6, zh: "小雪，生日快乐！", py: "Xiǎoxuě, shēngrì kuàilè!", en: "Happy birthday, Xiaoxue!",
  points: [
    {
      id: "adjredup", zh: "形容词重叠", en: "Adjective doubling: 大大的, 漂漂亮亮的", short: "大大的 · 漂漂亮亮", vis: "adjredup",
      formulas: [
        { cap: "one syllable", parts: [["A", ""], ["A", "m"], ["的", "m"]] },
        { cap: "two syllables", parts: [["A", ""], ["A", "m"], ["B", ""], ["B", "m"], ["的", "m"]] },
        { cap: "in a sentence", parts: [["subject", ""], ["AA / AABB", "f"], ["的", "m"]] }
      ],
      rule: "Say an adjective twice to make it <b>stronger and warmer</b>. A one-syllable adjective <b>A</b> becomes <b class=\"han\">AA</b> (<span class=\"han\">小 → 小小</span>); a two-syllable adjective <b>AB</b> usually becomes <b class=\"han\">AABB</b> (<span class=\"han\">漂亮 → 漂漂亮亮</span>). It is often used to show <b>fondness</b>: you like what you are describing.",
      note: "A doubled adjective normally ends in <b class=\"han\">的</b>: <span class=\"han\">小小的</span>, <span class=\"han\">漂漂亮亮的</span>. It can sit before a noun (<span class=\"han\">大大的生日蛋糕</span>) or after the subject (<span class=\"han\">猫小小的</span>). It already means “very”, so don't put <span class=\"han\">很</span> in front of it.",
      steps: [
        ["One syllable: A", "<span class=\"han\">我再给她买个大的生日蛋糕。</span> I'll buy her another big birthday cake."],
        ["Say it twice: AA", "<span class=\"han\">我再给她买个大大的生日蛋糕。</span> A nice, big cake: stronger and warmer."],
        ["Two syllables: AB", "<span class=\"han\">她是个漂亮的女孩。</span> She is a pretty girl."],
        ["Double both: AABB", "<span class=\"han\">她是个漂漂亮亮的女孩。</span> A truly lovely girl."],
        ["It shows fondness", "<span class=\"han\">这是只小小的猫。</span> What a tiny cat! You can hear that the speaker likes it."]
      ],
      examples: [
        { zh: "我|wǒ · 再|zài · 给|gěi · 她|tā · 买|mǎi · 个|ge · 大大|dàdà|f · 的|de|m · 生日蛋糕|shēngrì dàngāo · 。", en: "I'll buy her another big birthday cake.", tag: "AA" },
        { zh: "这只猫|zhè zhī māo · 小小|xiǎoxiǎo|f · 的|de|m · ， · 真|zhēn · 让|ràng · 人|rén · 喜欢|xǐhuan · 。", en: "This cat is so small. It really makes you love it.", tag: "AA · fondness" },
        { zh: "一雪|Yīxuě · 的|de · 女儿|nǚ'ér · 每天|měitiān · 都|dōu · 漂漂亮亮|piàopiàoliàngliàng|f · 的|de|m · 。", en: "Yixue's daughter looks lovely every day.", tag: "AABB" },
        { zh: "她|tā · 的|de · 眼睛|yǎnjing · 大大|dàdà|f · 的|de|m · 。", en: "Her eyes are big and round.", tag: "AA" },
        { zh: "我的|wǒ de · 房间|fángjiān · 干干净净|gānganjìngjìng|f · 的|de|m · 。", en: "My room is nice and clean.", tag: "AABB" },
        { zh: "他|tā · 给|gěi · 我|wǒ · 一杯|yì bēi · 热热|rèrè|f · 的|de|m · 茶|chá · 。", en: "He gave me a cup of nice hot tea.", tag: "AA before a noun" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "今天买的苹果＿＿。"], ["B", "我吃了一个，也很好吃。"]], opts: ["红红的", "红的红", "很红红的", "红红"],
          en: "A: The apples I bought today are nice and red. · B: I ate one, and it's tasty too.",
          why: "Say the one-syllable adjective twice and end with <b class=\"han\">的</b>: <span class=\"han\">红 → 红红的</span>." },
        { t: "pick", ctx: [["A", "这家饭店的饺子＿＿，我一次能吃二十个。"], ["B", "吃吧，我知道你爱吃饺子。"]], opts: ["小小的", "小的小", "很小小的", "小小"],
          en: "A: The dumplings at this restaurant are nice and small, I can eat twenty at a time. · B: Go ahead, I know you love dumplings.",
          why: "A doubled adjective takes <b class=\"han\">的</b> and shows fondness: <span class=\"han\">小小的</span>. No <span class=\"han\">很</span> in front." },
        { t: "pick", ctx: [["A", "这几天你在家＿＿休息，别出去了。"], ["B", "好的，我也觉得太累了。"]], opts: ["好好", "好好的", "很好好", "好好好"],
          en: "A: Stay at home and have a proper rest these few days, don't go out. · B: OK, I feel too tired as well.",
          why: "<b class=\"han\">好好</b> is <span class=\"han\">好</span> doubled, “properly”. It sits right before the verb <span class=\"han\">休息</span>, with no <span class=\"han\">的</span>." },
        { t: "order", ctx: [["A", "你看，那是我女儿。"], ["B", "她＿＿。"]], parts: ["每天|měitiān", "都|dōu", "漂漂亮亮|piàopiàoliàngliàng", "的|de"],
          en: "A: Look, that's my daughter. · B: She looks lovely every day.",
          why: "Two-syllable <span class=\"han\">漂亮</span> becomes <b class=\"han\">AABB</b>, <span class=\"han\">漂漂亮亮</span>, and ends with <span class=\"han\">的</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我的房间干干净净的。", "我的房间干净干净的。", "我的房间很干干净净的。"],
          en: "My room is nice and clean.",
          why: "<span class=\"han\">干净</span> (AB) becomes <b class=\"han\">干干净净</b> (AABB), not ABAB, and <span class=\"han\">很</span> isn't added." },
        { t: "pick", ctx: [["A", "你想要什么样的杯子？"], ["B", "我想要＿＿杯子。"]], opts: ["大大的", "大大", "很大大的", "大的大"],
          en: "A: What kind of cup would you like? · B: I'd like a nice big cup.",
          why: "Before a noun a doubled adjective takes <b class=\"han\">的</b>: <span class=\"han\">大大的杯子</span>." },
        { t: "pick", ctx: [["A", "孩子们今天怎么样？"], ["B", "他们高高＿＿的。"]], opts: ["兴兴", "兴", "高兴", "兴高"],
          en: "A: How are the kids today? · B: They're in high spirits.",
          why: "<span class=\"han\">高兴</span> is AB, so it doubles as AABB: <b class=\"han\">高高兴兴</b>." }
      ]
    },
    {
      id: "shenmede", zh: "固定短语“什么的”", en: "什么的: “… and so on”", short: "……什么的", vis: "shenmede",
      formulas: [
        { cap: "a list", parts: [["item", ""], ["item", ""], ["item", ""], ["什么的", "m"]] },
        { cap: "with 和", parts: [["item", ""], ["item", ""], ["和", ""], ["item", ""], ["什么的", "m"]] }
      ],
      rule: "<b class=\"han\">什么的</b> goes at the <b>end of a list</b> and means “… and so on”, “… and the like”. You name a few things and let it cover the rest.",
      note: "The structure is <b class=\"han\">……什么的</b>. Separate the items with <span class=\"han\">、</span>, and you may join the last two with <span class=\"han\">和</span>. <span class=\"han\">什么的</span> always comes <b>after</b> the last item, never before the list.",
      steps: [
        ["Name a few things", "<span class=\"han\">桌子上有电脑、杯子、书……</span> A computer, a cup, a book… and more."],
        ["Close with 什么的", "<span class=\"han\">桌子上有电脑、杯子、书什么的。</span> A computer, a cup, a book and so on."],
        ["和 can join the last two", "<span class=\"han\">桌子上有电脑、杯子、书和画笔什么的。</span> 什么的 still comes last."],
        ["Any list works", "<span class=\"han\">她拿来了一些水、面包和苹果什么的。</span> She brought some water, bread, apples and so on."]
      ],
      examples: [
        { zh: "画|huà · 我们的家|wǒmen de jiā · ！ · 有|yǒu · 爸爸|bàba · 、 · 妈妈|māma · 、 · 弟弟|dìdi · ， · 还有|háiyǒu · 黑色的狗|hēisè de gǒu · 、 · 白色的猫|báisè de māo · 什么的|shénme de|m · 。", en: "Draw our home! There's Dad, Mum, my little brother, and a black dog, a white cat and so on.", tag: "a long list" },
        { zh: "桌子上|zhuōzi shang · 有|yǒu · 电脑|diànnǎo · 、 · 杯子|bēizi · 、 · 书|shū · 和|hé · 画笔|huàbǐ · 什么的|shénme de|m · 。", en: "On the table there's a computer, a cup, books, paintbrushes and so on.", tag: "with 和" },
        { zh: "她|tā · 拿来了|nálái le · 一些|yìxiē · 水|shuǐ · 、 · 面包|miànbāo · 和|hé · 苹果|píngguǒ · 什么的|shénme de|m · 。", en: "She brought some water, bread, apples and so on.", tag: "with 和" },
        { zh: "我|wǒ · 喜欢|xǐhuan · 米饭|mǐfàn · 、 · 面条儿|miàntiáor · 、 · 饺子|jiǎozi · 什么的|shénme de|m · 。", en: "I like rice, noodles, dumplings and the like." },
        { zh: "周末|zhōumò · 我|wǒ · 常常|chángcháng · 看|kàn · 电影|diànyǐng · 、 · 打|dǎ · 篮球|lánqiú · 什么的|shénme de|m · 。", en: "At weekends I often watch films, play basketball and so on." },
        { zh: "商店|shāngdiàn · 里|li · 有|yǒu · 衣服|yīfu · 、 · 鞋|xié · 和|hé · 裤子|kùzi · 什么的|shénme de|m · 。", en: "The shop has clothes, shoes, trousers and so on." }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你爱吃什么？"], ["B", "＿＿，我都爱吃。"]], opts: ["饺子、面条、包子什么的", "什么的饺子、面条、包子", "饺子、什么的面条、包子", "饺子、面条、包子的什么"],
          en: "A: What do you like to eat? · B: Dumplings, noodles, buns and so on, I like them all.",
          why: "<b class=\"han\">什么的</b> goes at the very end, after the last item." },
        { t: "order", ctx: [["A", "那间教室里有些什么？"], ["B", "＿＿。"]], parts: ["有|yǒu", "桌子|zhuōzi", "和|hé", "电脑|diànnǎo", "什么的|shénme de"],
          en: "A: What's in that classroom? · B: There are desks, computers and so on.",
          why: "Join the last two items with <span class=\"han\">和</span> and close the list with <b class=\"han\">什么的</b>: <span class=\"han\">有桌子和电脑什么的</span>." },
        { t: "pick", ctx: [["A", "休息的时候，你喜欢做些什么？"], ["B", "＿＿。"]], opts: ["我喜欢看电影、打篮球什么的", "我喜欢什么的看电影、打篮球", "我喜欢看电影什么的、打篮球", "我喜欢看电影、打篮球的什么"],
          en: "A: When you rest, what do you like to do? · B: I like watching films, playing basketball and so on.",
          why: "List what you like, then <b class=\"han\">什么的</b> last: <span class=\"han\">看电影、打篮球什么的</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我买了面包、苹果什么的。", "我买了什么的面包、苹果。", "我买了面包什么的、苹果。"],
          en: "I bought bread, apples and so on.",
          why: "<span class=\"han\">什么的</span> closes the list; it can't come before it or in the middle." },
        { t: "pick", ctx: [["A", "你包里有什么？"], ["B", "有书、手机＿＿。"]], opts: ["什么的", "的什么", "什么", "和什么的"],
          en: "A: What's in your bag? · B: Books, my phone and so on.",
          why: "The set phrase is <b class=\"han\">什么的</b>, placed right after the last item." },
        { t: "order", ctx: [["A", "周末你做什么？"], ["B", "＿＿。"]], parts: ["我|wǒ", "看书|kàn shū", "和|hé", "看电影|kàn diànyǐng", "什么的|shénme de"],
          en: "A: What do you do at weekends? · B: I read, watch films and so on.",
          why: "<span class=\"han\">和</span> joins the last two things, then <span class=\"han\">什么的</span> ends the list." },
        { t: "pick", ctx: [["A", "超市里有什么？"], ["B", "＿＿。"]], opts: ["有水果、牛奶和面包什么的", "有水果、牛奶和什么的面包", "什么的有水果、牛奶和面包", "有水果什么的、牛奶和面包"],
          en: "A: What's in the supermarket? · B: Fruit, milk, bread and so on.",
          why: "Whole list first, <b class=\"han\">什么的</b> at the end: <span class=\"han\">水果、牛奶和面包什么的</span>." }
      ]
    },
    {
      id: "dede", zh: "结构助词“地”", en: "地: how an action is done", short: "高高兴兴地玩", vis: "dede",
      formulas: [
        { cap: "basic", parts: [["adjective", ""], ["地", "m"], ["verb", "f"]] },
        { cap: "doubled", parts: [["AA / AABB", ""], ["地", "m"], ["verb", "f"]] },
        { cap: "with 很", parts: [["很 + adjective", ""], ["地", "m"], ["verb", "f"]] }
      ],
      rule: "<b class=\"han\">地</b> sits between an <b>adjective</b> and a <b>verb</b> to show <b>how</b>, or in what state, the action is done: <span class=\"han\">高高兴兴地玩</span>, “play happily”.",
      note: "<b class=\"han\">地</b> sounds just like <span class=\"han\">的</span> (<i>de</i>) but has a different job: <b class=\"han\">的</b> comes before a <b>noun</b> (<span class=\"han\">高兴的孩子</span>), <b class=\"han\">地</b> comes before a <b>verb</b> (<span class=\"han\">高兴地玩</span>). It often follows a doubled adjective (<span class=\"han\">早早地</span>, <span class=\"han\">高高兴兴地</span>), but a plain phrase works too: <span class=\"han\">很快地</span>.",
      steps: [
        ["A plain action", "<span class=\"han\">老师到了教室。</span> The teacher got to the classroom."],
        ["How? Add 地", "<span class=\"han\">老师早早地到了教室。</span> The teacher got to the classroom early."],
        ["Not only doubled words", "<span class=\"han\">爸爸很快地吃完早饭。</span> Dad finished breakfast quickly."],
        ["Two-syllable: AABB + 地", "<span class=\"han\">我们高高兴兴地玩。</span> We play happily."],
        ["Before a verb 地, before a noun 的", "<span class=\"han\">高高兴兴的孩子</span> is “a happy child”, but <span class=\"han\">高高兴兴地玩</span> is “play happily”."]
      ],
      examples: [
        { zh: "过生日|guò shēngrì · 就|jiù · 要|yào · 吃|chī · 好吃的|hǎochī de · ， · 还|hái · 要|yào · 高高兴兴|gāogāoxìngxìng|f · 地|de|m · 玩|wán · 。", en: "On your birthday you must eat something tasty, and play happily too.", tag: "AABB + 地" },
        { zh: "老师|lǎoshī · 早早|zǎozǎo|f · 地|de|m · 到了|dàole · 教室|jiàoshì · 。", en: "The teacher got to the classroom early.", tag: "AA + 地" },
        { zh: "爸爸|bàba · 很快|hěn kuài|f · 地|de|m · 吃完|chīwán · 早饭|zǎofàn · ， · 就|jiù · 去|qù · 上班|shàngbān · 了|le · 。", en: "Dad finished breakfast very quickly, then went to work.", tag: "很快 + 地" },
        { zh: "孩子们|háizimen · 高高兴兴|gāogāoxìngxìng|f · 地|de|m · 唱歌|chàng gē · 。", en: "The children sing happily." },
        { zh: "请|qǐng · 你|nǐ · 慢慢|mànmàn|f · 地|de|m · 说|shuō · 。", en: "Please speak slowly." },
        { zh: "她|tā · 好好|hǎohǎo|f · 地|de|m · 睡了一觉|shuì le yí jiào · 。", en: "She had a good sleep." }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你姐姐去哪儿了？"], ["B", "她生病了，＿＿回房间休息了。（早）"]], opts: ["早早地", "早早的", "很早的", "早地"],
          en: "A: Where did your older sister go? · B: She was ill, so she went back to her room early to rest.",
          why: "Double <span class=\"han\">早</span> and add <b class=\"han\">地</b> before the verb: <span class=\"han\">早早地回房间</span>." },
        { t: "pick", ctx: [["A", "你回家＿＿睡一觉，明天也别来上班了。（好）"], ["B", "好的，您也别太累了。"]], opts: ["好好地", "好好的", "很好的", "好地好"],
          en: "A: Go home and get a good sleep, and don't come to work tomorrow either. · B: OK, and don't overwork yourself.",
          why: "<span class=\"han\">好好</span> + <b class=\"han\">地</b> + verb: <span class=\"han\">好好地睡一觉</span>." },
        { t: "pick", ctx: [["A", "小明喜欢你送的礼物吗？"], ["B", "喜欢，他拿到礼物＿＿说：“这个礼物太好了！”（高兴）"]], opts: ["高高兴兴地", "高高兴兴的", "高兴高兴地", "很高兴的"],
          en: "A: Does Xiaoming like the gift you gave? · B: Yes, when he got it he said happily: “This gift is great!”",
          why: "<span class=\"han\">高兴</span> becomes AABB, then <b class=\"han\">地</b> before the verb <span class=\"han\">说</span>: <span class=\"han\">高高兴兴地说</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["他慢慢地走回家。", "他慢慢的走回家。", "他地慢慢走回家。"],
          en: "He walked home slowly.",
          why: "<b class=\"han\">地</b> comes right after the word that says how, and before the verb: <span class=\"han\">慢慢地走</span>." },
        { t: "order", ctx: [["A", "孩子们今天怎么样？"], ["B", "他们＿＿。"]], parts: ["高高兴兴|gāogāoxìngxìng", "地|de", "唱|chàng", "歌|gē"],
          en: "A: How are the kids today? · B: They sing happily.",
          why: "Manner word + <b class=\"han\">地</b> + verb: <span class=\"han\">高高兴兴地唱歌</span>." },
        { t: "pick", ctx: [["A", "你喜欢这个孩子吗？"], ["B", "喜欢，他是个＿＿孩子。"]], opts: ["高高兴兴的", "高高兴兴地", "高高兴兴", "很高兴地"],
          en: "A: Do you like this child? · B: Yes, he's a cheerful kid.",
          why: "Before a <b>noun</b> it is <b class=\"han\">的</b>; <span class=\"han\">地</span> is only for verbs." },
        { t: "order", ctx: [["A", "爸爸吃早饭了吗？"], ["B", "吃了，他＿＿，就去上班了。"]], parts: ["很快|hěn kuài", "地|de", "吃完|chīwán", "早饭|zǎofàn"],
          en: "A: Has Dad had breakfast? · B: Yes, he finished it quickly, then went to work.",
          why: "<span class=\"han\">很快</span> + <b class=\"han\">地</b> + verb: <span class=\"han\">很快地吃完早饭</span>." }
      ]
    }
  ]
},
{
  n: 7, zh: "他篮球打得很好", py: "Tā lánqiú dǎ de hěn hǎo", en: "He plays basketball very well",
  points: [
    {
      id: "yijiu", zh: "紧缩复句“一……就……”", en: "一……就……: as soon as … then …", short: "一……就……", vis: "yijiu",
      formulas: [
        { cap: "same subject", parts: [["subject", ""], ["一", "m"], ["action 1", ""], ["就", "m"], ["action 2", ""]] },
        { cap: "different subjects", parts: [["subject 1", ""], ["一", "m"], ["action 1", ""], ["subject 2", "p"], ["就", "m"], ["action 2", ""]] }
      ],
      rule: "<b class=\"han\">一……就……</b> says the second action follows <b>right after</b> the first. It also makes the first action the condition or cause and the second the result: “as soon as …, then …”.",
      note: "When the <b>subject is the same</b>, say it once: before <span class=\"han\">一</span> or before <span class=\"han\">就</span>. When the <b>subjects are different</b>, each one goes before its own word: <span class=\"han\">我一到家，妈妈就打来电话了</span>.",
      steps: [
        ["Two actions in a row", "<span class=\"han\">他回家，看电视。</span> He gets home, then he watches TV. Two actions, one after the other."],
        ["Frame them with 一 and 就", "<span class=\"han\">他一回家就看电视。</span> <b>As soon as</b> he gets home, he watches TV. <span class=\"han\">一</span> goes before the first action, <span class=\"han\">就</span> before the second."],
        ["Same subject: say it once", "<span class=\"han\">他一回家就看电视。</span> or <span class=\"han\">一回家他就看电视。</span> Put the subject before <span class=\"han\">一</span> or before <span class=\"han\">就</span>, not both."],
        ["Different subjects: one each", "<span class=\"han\">我一到家，妈妈就打来电话了。</span> As soon as I got home, Mum called. Each subject goes before its own word."]
      ],
      examples: [
        { zh: "你|nǐ · 怎么|zěnme · 一|yī|m · 下课|xiàkè · 就|jiù|m · 往外|wǎngwài · 跑|pǎo · ？", en: "Why do you run outside as soon as class ends?", tag: "same subject" },
        { zh: "我|wǒ · 一|yī|m · 到家|dào jiā · ， · 妈妈|māma · 就|jiù|m · 打来|dǎlái · 电话|diànhuà · 了|le · 。", en: "As soon as I got home, Mum called.", tag: "different subjects" },
        { zh: "一|yī|m · 到|dào · 星期六|xīngqīliù · ， · 陈天中|Chén Tiānzhōng · 就|jiù|m · 跟|gēn · 同学|tóngxué · 去|qù · 打|dǎ · 篮球|lánqiú · 。", en: "As soon as Saturday comes, Chen Tianzhong goes to play basketball with his classmates.", tag: "subject before 就" },
        { zh: "他|tā · 一|yī|m · 回家|huíjiā · 就|jiù|m · 看|kàn · 电视|diànshì · 。", en: "He watches TV as soon as he gets home.", tag: "same subject" },
        { zh: "我|wǒ · 一|yī|m · 看见|kànjiàn · 她|tā · 就|jiù|m · 笑|xiào · 了|le · 。", en: "I smiled as soon as I saw her.", tag: "same subject" },
        { zh: "老师|lǎoshī · 一|yī|m · 进|jìn · 教室|jiàoshì · ， · 学生|xuésheng · 就|jiù|m · 不|bù · 说话|shuōhuà · 了|le · 。", en: "As soon as the teacher came into the classroom, the students stopped talking.", tag: "different subjects" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你今天早点儿回来。"], ["B", "好的，我＿＿就回来。"]], opts: ["一下班", "下班一", "就下班"],
          en: "A: Come back a bit earlier today. · B: OK, I'll be back as soon as I finish work.",
          why: "<span class=\"han\">一</span> goes right before the first action: <span class=\"han\">我<b>一下班</b>就回来</span>." },
        { t: "order", ctx: [["A", "我一下飞机，＿＿。"], ["B", "因为我给她打电话了，让她去接你。"]], parts: ["她|tā", "就|jiù", "来|lái", "接|jiē", "我|wǒ"],
          en: "A: As soon as I got off the plane, she came to pick me up. · B: Because I called her and asked her to pick you up.",
          why: "Different subjects, so each goes before its own word: <span class=\"han\">我一……，她就……</span>." },
        { t: "pick", ctx: [["A", "你看，小猫＿＿就过来了。"], ["B", "是啊，因为它爱吃鱼。"]], opts: ["一看见鱼", "看见一鱼", "就看见鱼"],
          en: "A: Look, the kitten comes over as soon as it sees fish. · B: Yes, because it loves fish.",
          why: "<span class=\"han\">一</span> + the first action, then <span class=\"han\">就</span> + the second: <span class=\"han\">小猫<b>一看见鱼</b>就过来了</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["他一回家就看电视。", "他回家一就看电视。", "他一回家看电视就。"],
          en: "He watches TV as soon as he gets home.",
          why: "<span class=\"han\">一</span> sits right before the first action and <span class=\"han\">就</span> right before the second." },
        { t: "order", ctx: [["A", "你们几点吃饭？"], ["B", "＿＿。"]], parts: ["妈妈|māma", "一|yī", "回家|huíjiā", "我们|wǒmen", "就|jiù", "吃饭|chīfàn"],
          en: "A: What time do you eat? · B: As soon as Mum gets home, we eat.",
          why: "Two subjects: <span class=\"han\">妈妈一回家，我们就吃饭</span>." },
        { t: "pick", ctx: [["A", "你们什么时候出发？"], ["B", "＿＿，我们就出发。"]], opts: ["他一来", "他来一", "一他来"],
          en: "A: When do you set off? · B: As soon as he arrives, we set off.",
          why: "The subject comes first, then <span class=\"han\">一</span>, then the action: <span class=\"han\">他一来</span>." },
        { t: "pick", ctx: [["A", "你回家以后做什么？"], ["B", "我一回家＿＿。"]], opts: ["就洗澡", "一洗澡", "洗澡就"],
          en: "A: What do you do after you get home? · B: I take a shower as soon as I get home.",
          why: "<span class=\"han\">就</span> goes right before the second action: <span class=\"han\">我一回家<b>就洗澡</b></span>." }
      ]
    },
    {
      id: "zhuang1", zh: "状态补语（1）", en: "得: how well the action goes", short: "跑得快 · 玩得很高兴", vis: "zhuang1",
      formulas: [
        { cap: "describe", parts: [["subject", ""], ["verb", ""], ["得", "m"], ["adjective phrase", "f"]] },
        { cap: "negative", parts: [["subject", ""], ["verb", ""], ["得", "m"], ["不", "f"], ["adjective", ""]] },
        { cap: "ask 1", parts: [["verb + 得 + adjective", ""], ["吗", "f"]] },
        { cap: "ask 2", parts: [["verb", ""], ["得", "m"], ["adjective", ""], ["不", "f"], ["adjective", ""]] },
        { cap: "ask 3", parts: [["verb", ""], ["得", "m"], ["怎么样", "f"]] }
      ],
      rule: "A <b>complement of state</b> comes after a verb and says <b>how the action goes</b>: how fast, how well, how happily. The structure is <b class=\"han\">verb + 得 + adjective phrase</b>.",
      note: "The negative puts <b class=\"han\">不</b> before the adjective: <span class=\"han\">跑得不快</span>. There are three ways to ask: add <b class=\"han\">吗</b> at the end, say the adjective twice with <b class=\"han\">不</b> between (<span class=\"han\">来得早不早</span>), or use <b class=\"han\">怎么样</b> (<span class=\"han\">玩得怎么样</span>).",
      steps: [
        ["Verb + 得 + how it went", "<span class=\"han\">他跑得快。</span> He runs fast. <span class=\"han\">得</span> links the action to how it goes."],
        ["Negative: 不 before the adjective", "<span class=\"han\">他跑得不快。</span> He doesn't run fast. <span class=\"han\">不</span> goes right before the adjective."],
        ["Three ways to ask", "<span class=\"han\">跑得快吗？</span> · <span class=\"han\">来得早不早？</span> · <span class=\"han\">玩得怎么样？</span>"]
      ],
      examples: [
        { zh: "我|wǒ · 踢|tī · 得|de|m · 还|hái · 可以|kěyǐ · 。", en: "I play (football) okay.", tag: "describe" },
        { zh: "他们|tāmen · 玩|wán · 得|de|m · 很|hěn · 高兴|gāoxìng · 。", en: "They had a really good time.", tag: "describe" },
        { zh: "白家月|Bái Jiāyuè · 跑|pǎo · 得|de|m · 不|bù|f · 快|kuài · 。", en: "Bai Jiayue doesn't run fast.", tag: "negative" },
        { zh: "你|nǐ · 跑|pǎo · 得|de|m · 快|kuài · 吗|ma|f · ？", en: "Do you run fast?", tag: "ask 1" },
        { zh: "他|tā · 来|lái · 得|de|m · 早|zǎo · 不|bù|f · 早|zǎo · ？", en: "Did he come early?", tag: "ask 2" },
        { zh: "他们|tāmen · 玩|wán · 得|de|m · 怎么样|zěnmeyàng|f · ？", en: "How did they get on?", tag: "ask 3" },
        { zh: "她|tā · 说|shuō · 得|de|m · 很|hěn · 快|kuài · 。", en: "She speaks very fast.", tag: "describe" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你听，她唱得怎么样？"], ["B", "＿＿。"]], opts: ["她唱得很好听", "她唱很好听", "她得唱很好听"],
          en: "A: Listen, how is she singing? · B: She sings beautifully.",
          why: "Verb + <b class=\"han\">得</b> + adjective phrase: <span class=\"han\">她唱<b>得</b>很好听</span>." },
        { t: "pick", ctx: [["A", "妹妹喜欢吃这个菜吗？"], ["B", "不太喜欢，她吃得＿＿。"]], opts: ["不多", "没多", "多不"],
          en: "A: Does your sister like this dish? · B: Not really, she doesn't eat much of it.",
          why: "The negative puts <b class=\"han\">不</b> before the adjective: <span class=\"han\">吃得<b>不</b>多</span>." },
        { t: "pick", ctx: [["A", "你昨天晚上＿＿？"], ["B", "睡得很好，谢谢。"]], opts: ["睡得怎么样", "睡怎么样得", "得睡怎么样"],
          en: "A: How did you sleep last night? · B: Very well, thanks.",
          why: "Ask 3: verb + <b class=\"han\">得</b> + <b class=\"han\">怎么样</b>: <span class=\"han\">睡得怎么样</span>." },
        { t: "order", ctx: [["A", "你昨天睡得好吗？"], ["B", "＿＿。"]], parts: ["我|wǒ", "睡|shuì", "得|de", "不|bù", "太|tài", "好|hǎo"],
          en: "A: Did you sleep well yesterday? · B: Not very well.",
          why: "<span class=\"han\">得</span> follows the verb, and <span class=\"han\">不</span> goes before the adjective: <span class=\"han\">我睡得不太好</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["她跑得不快。", "她不跑得快。", "她跑不得快。"],
          en: "She doesn't run fast.",
          why: "<span class=\"han\">得</span> sits right after the verb, then <span class=\"han\">不</span> before the adjective: <span class=\"han\">跑得不快</span>." },
        { t: "pick", ctx: [["A", "他每天来得＿＿？"], ["B", "很早，七点就到了。"]], opts: ["早不早", "不早早", "早吗不"],
          en: "A: Does he come early every day? · B: Very early, he's here at seven.",
          why: "Ask 2: adjective + <b class=\"han\">不</b> + adjective: <span class=\"han\">来得早不早</span>." },
        { t: "order", ctx: [["A", "你们昨天玩得怎么样？"], ["B", "＿＿。"]], parts: ["我们|wǒmen", "玩|wán", "得|de", "很|hěn", "高兴|gāoxìng"],
          en: "A: How was your day yesterday? · B: We had a really good time.",
          why: "Verb + <span class=\"han\">得</span> + adjective phrase: <span class=\"han\">我们玩得很高兴</span>." }
      ]
    },
    {
      id: "zhuang2", zh: "状态补语（2）", en: "得 with an object or a separable verb", short: "游泳游得 · 篮球打得", vis: "zhuang2",
      formulas: [
        { cap: "repeat the verb", parts: [["subject", ""], ["verb + object", ""], ["verb again", "f"], ["得", "m"], ["adjective phrase", ""]] },
        { cap: "object first", parts: [["subject", ""], ["object", "p"], ["verb", ""], ["得", "m"], ["adjective phrase", ""]] }
      ],
      rule: "<b class=\"han\">得</b> has to come <b>right after a verb</b>. If the verb already has an object, there are two ways to do it: say the verb again after the object (<span class=\"han\">打篮球打得</span>), or move the object in front of the verb (<span class=\"han\">篮球打得</span>).",
      note: "A <b>separable verb</b> such as <span class=\"han\">游泳</span> or <span class=\"han\">唱歌</span> works the same way: repeat its verb part before <span class=\"han\">得</span>, as in <span class=\"han\">游泳<b>游</b>得不快</span>.",
      steps: [
        ["The verb already has an object", "<span class=\"han\">他打篮球……</span> 得 can't come after <span class=\"han\">篮球</span>, because 得 must sit right after a verb."],
        ["Repeat the verb", "<span class=\"han\">他打篮球打得很好。</span> He plays basketball very well. The second <span class=\"han\">打</span> is the one that takes 得."],
        ["Or put the object first", "<span class=\"han\">他篮球打得很好。</span> / <span class=\"han\">你篮球打得怎么样？</span> The object moves up and the verb is said once."],
        ["Separable verbs repeat too", "<span class=\"han\">我游泳游得不快。</span> I don't swim fast. Repeat the verb part: <span class=\"han\">游</span> + 泳, then <span class=\"han\">游</span> + 得."]
      ],
      examples: [
        { zh: "我|wǒ · 游泳|yóuyǒng · 游|yóu|f · 得|de|m · 不|bù · 快|kuài · 。", en: "I don't swim fast.", tag: "separable verb" },
        { zh: "你|nǐ · 篮球|lánqiú|p · 打|dǎ · 得|de|m · 怎么样|zěnmeyàng · ？", en: "How well do you play basketball?", tag: "object first" },
        { zh: "白家月|Bái Jiāyuè · 写|xiě · 汉字|Hànzì · 写|xiě|f · 得|de|m · 很|hěn · 好看|hǎokàn · 。", en: "Bai Jiayue writes Chinese characters beautifully.", tag: "repeat the verb" },
        { zh: "他|tā · 踢|tī · 足球|zúqiú · 踢|tī|f · 得|de|m · 很|hěn · 好|hǎo · 。", en: "He plays football very well.", tag: "repeat the verb" },
        { zh: "我|wǒ · 汉语|Hànyǔ|p · 说|shuō · 得|de|m · 不|bù · 太|tài · 好|hǎo · 。", en: "I don't speak Chinese very well.", tag: "object first" },
        { zh: "她|tā · 做饭|zuòfàn · 做|zuò|f · 得|de|m · 怎么样|zěnmeyàng · ？", en: "How well does she cook?", tag: "separable verb" }
      ],
      quiz: [
        { t: "order", ctx: [["A", "安妮唱歌唱得好听吗？"], ["B", "＿＿。"]], parts: ["她|tā", "唱歌|chànggē", "唱|chàng", "得|de", "很|hěn", "好听|hǎotīng"],
          en: "A: Does Annie sing well? · B: She sings very well.",
          why: "Repeat the verb part of the separable verb: <span class=\"han\">唱歌<b>唱</b>得很好听</span>." },
        { t: "pick", ctx: [["A", "你足球踢得＿＿？"], ["B", "我踢得还可以。"]], opts: ["怎么样", "怎么", "什么"],
          en: "A: How well do you play football? · B: I play okay.",
          why: "Object first, then ask with <b class=\"han\">怎么样</b>: <span class=\"han\">你足球踢得怎么样？</span>" },
        { t: "pick", ctx: [["A", "家月中文说得＿＿？"], ["B", "说得很好。"]], opts: ["好不好", "好吗不", "不好好"],
          en: "A: How good is Jiayue's Chinese? · B: She speaks it very well.",
          why: "Ask 2 also works here: adjective + <b class=\"han\">不</b> + adjective: <span class=\"han\">说得好不好</span>." },
        { t: "order", ctx: [["A", "家月中文说得好不好？"], ["B", "＿＿。"]], parts: ["她|tā", "中文|zhōngwén", "说|shuō", "得|de", "很|hěn", "好|hǎo"],
          en: "A: Does Jiayue speak good Chinese? · B: Yes, she speaks Chinese very well.",
          why: "Object first, verb once: <span class=\"han\">她中文说得很好</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我游泳游得不快。", "我游泳得不快。", "我游得泳不快。"],
          en: "I don't swim fast.",
          why: "<span class=\"han\">得</span> must come right after a verb, so the verb is repeated: <span class=\"han\">游泳<b>游</b>得</span>." },
        { t: "pick", ctx: [["A", "他写汉字写得好看吗？"], ["B", "他＿＿很好看。"]], opts: ["写汉字写得", "写汉字得", "写得汉字"],
          en: "A: Does he write characters nicely? · B: He writes them beautifully.",
          why: "Verb + object, then the verb again, then <b class=\"han\">得</b>: <span class=\"han\">写汉字写得很好看</span>." },
        { t: "order", ctx: [["A", "你爸爸做饭做得怎么样？"], ["B", "＿＿。"]], parts: ["他|tā", "做饭|zuòfàn", "做|zuò", "得|de", "很|hěn", "好|hǎo"],
          en: "A: How well does your dad cook? · B: He cooks very well.",
          why: "<span class=\"han\">做饭</span> is a separable verb, so repeat <span class=\"han\">做</span>: <span class=\"han\">他做饭做得很好</span>." }
      ]
    }
  ]
},
{
  n: 8, zh: "虽然你忘了，但是我记得", py: "Suīrán nǐ wàng le, dànshì wǒ jìde", en: "Even though you forgot, I remembered",
  points: [
    {
      id: "bi1", zh: "比较句（1）", en: "比: A is more … than B", short: "今天比昨天冷", vis: "bi1",
      formulas: [
        { cap: "compare", parts: [["A", "p"], ["比", "m"], ["B", "p"], ["adjective", "f"]] },
        { cap: "with a phrase", parts: [["A", ""], ["比", "m"], ["B", ""], ["adjectival phrase", "f"]] }
      ],
      rule: `Use the preposition <b class="han">比</b> to say that two things differ in a quality or state: <b>A 比 B + adjective</b>. <b class="han">比</b> sits between the two things, and the adjective comes last. <span class="han">今天比昨天冷</span> means “today is colder than yesterday”.`,
      note: `The adjective can also be a short phrase like <span class="han">有意思</span>: <span class="han">踢足球比打篮球有意思</span>. A and B don't have to be single words: <span class="han">左边的比右边的好看</span> compares “the one on the left” with “the one on the right”.`,
      steps: [
        ["One thing has a quality", `<span class="han">今天冷。</span> It's cold today. Nothing is being compared yet.`],
        ["Put 比 and B after it", `<span class="han">今天比昨天冷。</span> Today is colder than yesterday. 比 goes between A and B, and the adjective goes last.`],
        ["The adjective can be a phrase", `<span class="han">踢足球比打篮球有意思。</span> Playing football is more fun than playing basketball.`],
        ["A and B can be any two things", `<span class="han">左边的比右边的好看。</span> The one on the left looks nicer than the one on the right.`]
      ],
      examples: [
        { zh: "我|wǒ · 也|yě · 觉得|juéde · 左边的|zuǒbian de · 比|bǐ|m · 右边的|yòubian de · 好看|hǎokàn|f · 。", en: "I think the one on the left looks nicer than the one on the right, too.", tag: "pick one" },
        { zh: "今天|jīntiān · 比|bǐ|m · 昨天|zuótiān · 冷|lěng|f · 。", en: "Today is colder than yesterday.", tag: "weather" },
        { zh: "他|tā · 觉得|juéde · 踢足球|tī zúqiú · 比|bǐ|m · 打篮球|dǎ lánqiú · 有意思|yǒu yìsi|f · 。", en: "He thinks playing football is more fun than playing basketball.", tag: "activities" },
        { zh: "哥哥|gēge · 比|bǐ|m · 我|wǒ · 高|gāo|f · 。", en: "My older brother is taller than me.", tag: "people" },
        { zh: "坐地铁|zuò dìtiě · 比|bǐ|m · 坐公交车|zuò gōngjiāochē · 快|kuài|f · 。", en: "Taking the metro is faster than taking the bus.", tag: "activities" },
        { zh: "这家书店|zhè jiā shūdiàn · 比|bǐ|m · 前边那家|qiánbian nà jiā · 大|dà|f · 。", en: "This bookshop is bigger than the one up ahead.", tag: "places" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "这家饭店有包子、饺子和面条儿。你想吃什么？"], ["B", "饺子吧，我觉得＿＿。"]], opts: ["饺子比包子好吃", "饺子包子比好吃", "比饺子包子好吃", "饺子好吃比包子"],
          en: "A: This restaurant has baozi, dumplings and noodles. What would you like? · B: Dumplings, I think they taste better than baozi.",
          why: `<b class="han">比</b> goes between the two things and the adjective comes last: <span class="han">饺子<b>比</b>包子好吃</span>.` },
        { t: "order", ctx: [["A", "这家书店＿＿。"], ["B", "对，前边那家书店太小了。"]], parts: ["比|bǐ", "前边那家|qiánbian nà jiā", "大|dà"],
          en: "A: This bookshop is bigger than the one up ahead. · B: Yes, the bookshop up ahead is too small.",
          why: `A 比 B + adjective: <span class="han">这家书店比前边那家大</span>.` },
        { t: "pick", ctx: [["A", "这条黑色的裤子＿＿。"], ["B", "是，我也觉得有点儿长，还是买那条白色的吧。"]], opts: ["比那条白色的长", "比长那条白色的", "长比那条白色的", "那条白色的比长"],
          en: "A: These black trousers are longer than the white ones. · B: Yes, I think they're a bit long too. Let's buy the white ones.",
          why: `<span class="han">比</span> + B, then the adjective: <span class="han">这条黑色的裤子比那条白色的长</span>.` },
        { t: "order", ctx: [["A", "你和哥哥，谁高？"], ["B", "＿＿。"]], parts: ["哥哥|gēge", "比|bǐ", "我|wǒ", "高|gāo"],
          en: "A: Who is taller, you or your brother? · B: My brother is taller than me.",
          why: `A 比 B + adjective: <span class="han">哥哥比我高</span>.` },
        { t: "pick", ctx: [["A", "坐地铁和坐公交车，哪个快？"], ["B", "我觉得＿＿。"]], opts: ["坐地铁比坐公交车快", "坐地铁坐公交车比快", "比坐地铁坐公交车快", "坐地铁快比坐公交车"],
          en: "A: Metro or bus, which is faster? · B: I think the metro is faster than the bus.",
          why: `The adjective <span class="han">快</span> comes last: <span class="han">坐地铁<b>比</b>坐公交车快</span>.` },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["今天比昨天冷。", "今天昨天比冷。", "今天冷比昨天。", "比今天昨天冷。"],
          en: "Today is colder than yesterday.",
          why: `Put <b class="han">比</b> between A and B, then the adjective: <span class="han">今天比昨天冷</span>.` },
        { t: "order", ctx: [["A", "弟弟喜欢什么运动？"], ["B", "他觉得＿＿。"]], parts: ["踢足球|tī zúqiú", "比|bǐ", "打篮球|dǎ lánqiú", "有意思|yǒu yìsi"],
          en: "A: What sport does your younger brother like? · B: He thinks football is more fun than basketball.",
          why: `The adjective can be a phrase: <span class="han">踢足球比打篮球有意思</span>.` }
      ]
    },
    {
      id: "bi2", zh: "比较句（2）", en: "比 + 更 / 还: even more", short: "比……更 / 还……", vis: "bi2",
      formulas: [
        { cap: "even more", parts: [["A", ""], ["比", "m"], ["B", ""], ["更 / 还", "f"], ["adjective", ""]] },
        { cap: "not allowed", parts: [["A", ""], ["比", "m"], ["B", ""], ["很 / 非常", "f"], ["adjective", ""]] }
      ],
      rule: `In a <b class="han">比</b> sentence you <b>can't</b> put a degree adverb like <b class="han">很</b> or <b class="han">非常</b> before the adjective. To say “even more”, use <b class="han">更</b> or <b class="han">还</b> instead: <span class="han">今天比昨天更热</span>.`,
      note: `Think of it as a second step: <span class="han">昨天很热</span> (yesterday was hot), <span class="han">今天更热</span> (today is hotter still). With <span class="han">比</span> and no extra word, the sentence already means “more than”: <span class="han">今天比昨天热</span>.`,
      steps: [
        ["A plain 比 sentence", `<span class="han">今天比昨天热。</span> Today is hotter than yesterday. Nothing extra is needed.`],
        ["很 and 非常 don't fit", `<span class="han">今天比昨天很热</span> ✗. After <span class="han">比</span>, you can't put <span class="han">很</span> or <span class="han">非常</span> before the adjective.`],
        ["更 or 还 makes it stronger", `<span class="han">今天比昨天更热。</span> / <span class="han">今天比昨天还热。</span> Today is even hotter than yesterday.`],
        ["B already has the quality", `<span class="han">牛奶很好喝，奶茶比牛奶还好喝。</span> Milk is already good; milk tea is even better.`]
      ],
      examples: [
        { zh: "我|wǒ · 看|kàn · 网上|wǎngshang · 说|shuō · 这个电影|zhège diànyǐng · 比|bǐ|m · 那个|nàge · 爱情片|àiqíngpiàn · 更|gèng|f · 有意思|yǒu yìsi · 。", en: "I saw online that this film is even more interesting than that romance.", tag: "更" },
        { zh: "今天|jīntiān · 比|bǐ|m · 昨天|zuótiān · 更|gèng|f · 热|rè · 。", en: "Today is even hotter than yesterday.", tag: "更" },
        { zh: "我|wǒ · 觉得|juéde · 奶茶|nǎichá · 比|bǐ|m · 牛奶|niúnǎi · 还|hái|f · 好喝|hǎohē · 。", en: "I think milk tea tastes even better than milk.", tag: "还" },
        { zh: "哥哥|gēge · 比|bǐ|m · 我|wǒ · 还|hái|f · 高|gāo · 。", en: "My older brother is even taller than me.", tag: "还" },
        { zh: "北京|Běijīng · 的|de · 冬天|dōngtiān · 比|bǐ|m · 这儿|zhèr · 更|gèng|f · 冷|lěng · 。", en: "Winter in Beijing is even colder than here.", tag: "更" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你想不想喝红茶？我家的红茶很好喝。"], ["B", "我喜欢绿茶，＿＿。"]], opts: ["绿茶比红茶更好喝", "绿茶比红茶很好喝", "绿茶比红茶非常好喝", "绿茶更比红茶好喝"],
          en: "A: Would you like some black tea? The black tea at my place is really good. · B: I like green tea. It's even better than black tea.",
          why: `After <span class="han">比</span> use <b class="han">更</b> or <b class="han">还</b>, never <span class="han">很</span> or <span class="han">非常</span>: <span class="han">绿茶比红茶<b>更</b>好喝</span>.` },
        { t: "order", ctx: [["A", "今天晚上真冷啊！"], ["B", "＿＿，你明天早上起床后多穿点儿。"]], parts: ["今天|jīntiān", "比|bǐ", "昨天|zuótiān", "还|hái", "冷|lěng"],
          en: "A: It's so cold tonight! · B: It's even colder than yesterday. Wear more when you get up tomorrow morning.",
          why: `A 比 B + <b class="han">还</b> + adjective: <span class="han">今天比昨天还冷</span>.` },
        { t: "pick", ctx: [["A", "妈妈，您的床＿＿。"], ["B", "你觉得我的床更舒服，那你就在这儿睡吧。"]], opts: ["比我的更舒服", "比我的很舒服", "更比我的舒服", "比我的非常舒服"],
          en: "A: Mum, your bed is even more comfortable than mine. · B: You think my bed is more comfortable? Then sleep here.",
          why: `<b class="han">更</b> goes right before the adjective, after <span class="han">比</span> + B: <span class="han">比我的更舒服</span>.` },
        { t: "order", ctx: [["A", "哪个电影好看？"], ["B", "我看网上说＿＿。"]], parts: ["这个电影|zhège diànyǐng", "比|bǐ", "那个|nàge", "更|gèng", "有意思|yǒu yìsi"],
          en: "A: Which film is good? · B: I saw online that this one is even more interesting than that one.",
          why: `<span class="han">更</span> sits between B and the adjective: <span class="han">这个电影比那个更有意思</span>.` },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我觉得奶茶比牛奶还好喝。", "我觉得奶茶比牛奶很好喝。", "我觉得奶茶比牛奶非常好喝。", "我觉得奶茶还比牛奶好喝。"],
          en: "I think milk tea tastes even better than milk.",
          why: `<span class="han">很</span> and <span class="han">非常</span> can't follow <span class="han">比</span>. Use <b class="han">还</b> or <b class="han">更</b>.` },
        { t: "pick", ctx: [["A", "北京的冬天很冷。"], ["B", "我们那儿的冬天＿＿。"]], opts: ["比北京还冷", "比北京很冷", "比北京非常冷", "还比北京冷"],
          en: "A: Winters in Beijing are very cold. · B: Winters where we live are even colder than Beijing.",
          why: `Beijing is already cold, so ours is <span class="han">比北京<b>还</b>冷</span> (even colder).` },
        { t: "order", ctx: [["A", "你高吗？"], ["B", "我很高，＿＿。"]], parts: ["哥哥|gēge", "比|bǐ", "我|wǒ", "更|gèng", "高|gāo"],
          en: "A: Are you tall? · B: I'm tall, but my older brother is even taller.",
          why: `<span class="han">我很高</span> sets the base, then <span class="han">哥哥比我更高</span> goes one step further.` }
      ]
    },
    {
      id: "suiran", zh: "转折复句“虽然……，但是……”", en: "虽然……但是……: although … but …", short: "虽然……但是……", vis: "suiran",
      formulas: [
        { cap: "as a pair", parts: [["虽然", "m"], ["one side", "f"], ["但是", "m"], ["the other side", "p"]] },
        { cap: "just 但是", parts: [["one side", "f"], ["但是", "m"], ["the other side", "p"]] },
        { cap: "just 虽然", parts: [["虽然", "m"], ["one side", "f"], ["the other side", "p"]] }
      ],
      rule: `<b class="han">虽然……，但是……</b> joins two ideas that pull against each other: “<b>although</b> …, <b>but</b> …”. <b class="han">虽然</b> introduces the thing you concede and <b class="han">但是</b> introduces the point that goes the other way.`,
      note: `You can use both words as a pair, or just one of them: <span class="han">外边下雪了，但是不太冷</span> has only <span class="han">但是</span>, and <span class="han">虽然觉得有点儿累，我还是走回家了</span> has only <span class="han">虽然</span> (with <span class="han">还是</span> in the second part).`,
      steps: [
        ["Two ideas that clash", `<span class="han">你忘了，我记得。</span> You forgot; I remember. The two halves point opposite ways.`],
        ["Use 虽然 and 但是 as a pair", `<span class="han">虽然你忘了，但是我记得。</span> Although you forgot, I remember.`],
        ["Just 但是 is fine", `<span class="han">外边下雪了，但是不太冷。</span> It's snowing outside, but it's not too cold.`],
        ["Or just 虽然", `<span class="han">虽然觉得有点儿累，我还是走回家了。</span> Although I felt a bit tired, I still walked home.`]
      ],
      examples: [
        { zh: "虽然|suīrán|m · 你|nǐ · 忘了|wàng le · ， · 但是|dànshì|m · 我|wǒ · 记得|jìde · 。", en: "Although you forgot, I remember.", tag: "pair" },
        { zh: "外边|wàibian · 下雪|xià xuě · 了|le · ， · 但是|dànshì|m · 不太|bú tài · 冷|lěng · 。", en: "It's snowing outside, but it's not too cold.", tag: "just 但是" },
        { zh: "虽然|suīrán|m · 觉得|juéde · 有点儿|yǒudiǎnr · 累|lèi · ， · 我|wǒ · 还是|háishi · 走|zǒu · 回家|huí jiā · 了|le · 。", en: "Although I felt a bit tired, I still walked home.", tag: "just 虽然" },
        { zh: "虽然|suīrán|m · 今天|jīntiān · 很|hěn · 冷|lěng · ， · 但是|dànshì|m · 我|wǒ · 想|xiǎng · 出去|chūqù · 玩|wán · 。", en: "Although it's very cold today, I want to go out and play.", tag: "pair" },
        { zh: "这件|zhè jiàn · 衣服|yīfu · 很|hěn · 好看|hǎokàn · ， · 但是|dànshì|m · 太|tài · 贵|guì · 了|le · 。", en: "This piece of clothing looks great, but it's too expensive.", tag: "just 但是" },
        { zh: "虽然|suīrán|m · 我|wǒ · 很|hěn · 累|lèi · ， · 还是|háishi · 去|qù · 上班|shàngbān · 了|le · 。", en: "Although I'm very tired, I still went to work.", tag: "just 虽然" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "这儿有到学校的公交车吗？"], ["B", "虽然有，但是＿＿。"]], opts: ["要等很长时间", "车很多", "我很喜欢坐", "很快就到了"],
          en: "A: Is there a bus to the school from here? · B: There is, but you have to wait a long time.",
          why: `<b class="han">但是</b> brings in the other side, something that goes against “there is a bus”: <span class="han">要等很长时间</span>.` },
        { t: "pick", ctx: [["A", "你喜欢打篮球吗？"], ["B", "＿＿，但是打得不太好。"]], opts: ["虽然我很喜欢", "因为我很喜欢", "我很喜欢虽然", "所以我很喜欢"],
          en: "A: Do you like playing basketball? · B: I like it a lot, but I'm not very good at it.",
          why: `<b class="han">虽然</b> introduces the idea you concede, and <span class="han">但是</span> follows: <span class="han">虽然我很喜欢，但是打得不太好</span>.` },
        { t: "order", ctx: [["A", "你觉得这条白色的裤子怎么样？"], ["B", "＿＿。"]], parts: ["虽然|suīrán", "好看|hǎokàn", "但是|dànshì", "有点儿|yǒudiǎnr", "贵|guì"],
          en: "A: What do you think of these white trousers? · B: They look nice, but they're a bit expensive.",
          why: `Pair them up: <span class="han">虽然好看，但是有点儿贵</span>. 虽然 comes first, 但是 starts the other side.` },
        { t: "pick", ctx: [["A", "外边下雨了，你还去吗？"], ["B", "＿＿，我还是想去。"]], opts: ["虽然下雨了", "因为下雨了", "下雨了虽然", "所以下雨了"],
          en: "A: It's raining outside. Are you still going? · B: Although it's raining, I still want to go.",
          why: `<span class="han">虽然</span> can stand alone when the second part has <span class="han">还是</span>: <span class="han">虽然下雨了，我还是想去</span>.` },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["虽然他很忙，但是他来了。", "虽然他很忙，所以他来了。", "因为他很忙，但是他来了。", "虽然他很忙，因为他来了。"],
          en: "Although he's busy, he came.",
          why: `<span class="han">虽然</span> pairs with <span class="han">但是</span>. <span class="han">所以</span> and <span class="han">因为</span> are for cause and result, not contrast.` },
        { t: "order", ctx: [["A", "今天冷吗？"], ["B", "＿＿。"]], parts: ["外边|wàibian", "下雪了|xià xuě le", "但是|dànshì", "不太|bú tài", "冷|lěng"],
          en: "A: Is it cold today? · B: It's snowing outside, but it's not too cold.",
          why: `Just <span class="han">但是</span> is fine: <span class="han">外边下雪了，但是不太冷</span>.` },
        { t: "pick", ctx: [["A", "你记得他家在哪儿吗？"], ["B", "虽然我忘了他的名字，＿＿我记得他家。"]], opts: ["但是", "所以", "因为", "虽然"],
          en: "A: Do you remember where he lives? · B: Although I forgot his name, I remember his home.",
          why: `The second half goes the other way, so it starts with <b class="han">但是</b>.` }
      ]
    }
  ]
},
{
  n: 9, zh: "我去买杯奶茶", py: "Wǒ qù mǎi bēi nǎichá", en: "I'm going to buy a cup of bubble tea",
  points: [
    {
      id: "meiyou", zh: "比较句（3）“没有”", en: "没有: “not as … as”", short: "没有 · 那么", vis: "meiyou",
      formulas: [
        { cap: "not as … as", parts: [["A", ""], ["没有", "m"], ["B", ""], ["adjective", "f"]] },
        { cap: "stress B", parts: [["A", ""], ["没有", "m"], ["B", ""], ["这么 / 那么", "f"], ["adjective", ""]] },
        { cap: "ask", parts: [["A", ""], ["有", "m"], ["B", ""], ["adjective", ""], ["吗", "f"]] }
      ],
      rule: "<b class=\"han\">没有</b> says that A is <b>not as … as</b> B: <b class=\"han\">A没有B + adjective</b>. It means the same as <span class=\"han\">不如</span> and <span class=\"han\">不及</span>. B is the one that comes out ahead.",
      note: "You can put <b class=\"han\">这么</b> or <b class=\"han\">那么</b> before the adjective to stress how high B is: <span class=\"han\">昨天没有今天这么冷</span>, <span class=\"han\">儿子的个子没有他那么高</span>. In a question the positive form <b class=\"han\">有</b> is used: <span class=\"han\">妹妹有姐姐高吗？</span>",
      steps: [
        ["A 没有 B + adjective", "<span class=\"han\">昨天没有今天冷。</span> Yesterday wasn't as cold as today. B (today) comes out ahead."],
        ["Add 这么 / 那么", "<span class=\"han\">昨天没有今天这么冷。</span> <span class=\"han\">这么</span> or <span class=\"han\">那么</span> stresses how high B is: <span class=\"han\">儿子的个子没有他那么高。</span>"],
        ["Ask with 有", "<span class=\"han\">妹妹有姐姐高吗？</span> Is the younger sister as tall as the elder? A question uses <span class=\"han\">有</span>, not <span class=\"han\">没有</span>."]
      ],
      examples: [
        { zh: "儿子的个子|érzi de gèzi · 没有|méiyǒu|m · 他|tā · 那么|nàme|f · 高|gāo · 。", en: "The son isn't as tall as him.", tag: "not as … as · 那么" },
        { zh: "昨天|zuótiān · 没有|méiyǒu|m · 今天|jīntiān · 这么|zhème|f · 冷|lěng · 。", en: "Yesterday wasn't as cold as today.", tag: "not as … as · 这么" },
        { zh: "这块手表|zhè kuài shǒubiǎo · 没有|méiyǒu|m · 那块|nà kuài · 好看|hǎokàn · 。", en: "This watch isn't as nice as that one.", tag: "not as … as" },
        { zh: "妹妹|mèimei · 有|yǒu|m · 姐姐|jiějie · 高|gāo · 吗|ma|f · ？", en: "Is the younger sister as tall as the elder sister?", tag: "ask" },
        { zh: "那件衣服|nà jiàn yīfu · 有|yǒu|m · 这件|zhè jiàn · 好看|hǎokàn · 吗|ma|f · ？", en: "Is that piece of clothing as nice as this one?", tag: "ask" },
        { zh: "这家饭店|zhè jiā fàndiàn · 没有|méiyǒu|m · 那家|nà jiā · 贵|guì · 。", en: "This restaurant isn't as expensive as that one.", tag: "not as … as" },
        { zh: "我|wǒ · 没有|méiyǒu|m · 哥哥|gēge · 高|gāo · 。", en: "I'm not as tall as my elder brother.", tag: "not as … as" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "我女儿今年六岁多了，你儿子几岁了？"], ["B", "四岁多，没有＿＿。"]], opts: ["她那么大", "比她大", "那么她大"],
          en: "A: My daughter is over six this year. How old is your son? · B: Just over four. He isn't as old as her.",
          why: "<b class=\"han\">没有</b> + B + <b class=\"han\">那么</b> + adjective: <span class=\"han\">没有她那么大</span>. 她 is B, the one who comes out ahead." },
        { t: "pick", ctx: [["A", "这件黑色的衣服好看吗？"], ["B", "好看，但＿＿，还是买那件白色的吧。"]], opts: ["没有那件白色的好看", "没有那件白色的很好看", "比那件白色的好看"],
          en: "A: Does this black one look nice? · B: It does, but it isn't as nice as the white one, so let's get the white one.",
          why: "A 没有 B + adjective: <span class=\"han\">没有那件白色的好看</span>. No <span class=\"han\">很</span> before the adjective, and 比 would say the opposite." },
        { t: "order", ctx: [["A", "今天＿＿吗？"], ["B", "没有，我觉得昨天更热。"]], parts: ["有|yǒu", "昨天|zuótiān", "那么|nàme", "热|rè"],
          en: "A: Is it as hot today as yesterday? · B: No, I think yesterday was hotter.",
          why: "A question uses the positive <b class=\"han\">有</b>: <span class=\"han\">今天有昨天那么热吗？</span>" },
        { t: "pick", ctx: [["A", "你妹妹有你高吗？"], ["B", "没有，她＿＿我高。"]], opts: ["没有", "比", "很"],
          en: "A: Is your younger sister as tall as you? · B: No, she isn't as tall as me.",
          why: "Not as tall: <span class=\"han\">她<b>没有</b>我高</span>. 比 would mean she is taller." },
        { t: "order", ctx: [["A", "你觉得这家饭店怎么样？"], ["B", "＿＿。"]], parts: ["这家饭店|zhè jiā fàndiàn", "没有|méiyǒu", "那家|nà jiā", "好吃|hǎochī"],
          en: "A: What do you think of this restaurant? · B: It isn't as good as that one.",
          why: "A + <span class=\"han\">没有</span> + B + adjective: <span class=\"han\">这家饭店没有那家好吃</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["昨天没有今天这么冷。", "昨天没有今天很冷。", "昨天不有今天这么冷。"],
          en: "Yesterday wasn't as cold as today.",
          why: "<span class=\"han\">这么 / 那么</span> can stress the adjective, but <span class=\"han\">很</span> can't be used in this comparison, and the word is <span class=\"han\">没有</span>, not <span class=\"han\">不有</span>." },
        { t: "pick", ctx: [["A", "妹妹＿＿姐姐高吗？"], ["B", "没有，她还小。"]], opts: ["有", "没有", "比"],
          en: "A: Is the younger sister as tall as the elder? · B: No, she's still little.",
          why: "In the question the positive form is used: <span class=\"han\">妹妹<b>有</b>姐姐高吗？</span> The answer is <span class=\"han\">没有</span>." }
      ]
    },
    {
      id: "li", zh: "动词“离”", en: "离: how far from … to …", short: "离 · 远 · 近", vis: "li",
      formulas: [
        { cap: "distance", parts: [["A", ""], ["离", "m"], ["B", ""], ["how far", "f"]] },
        { cap: "time left", parts: [["现在", ""], ["离", "m"], ["event", ""], ["还有 + time", "f"]] }
      ],
      rule: "<b class=\"han\">离</b> says how far apart two things are, in <b>space</b> or in <b>time</b>: <b class=\"han\">A离B……</b>, “A is … from B”.",
      note: "For places you add how far it is: <span class=\"han\">学校离医院不远</span>, <span class=\"han\">咖啡店离这儿有点儿远</span>. For time, it counts what is left until B: <span class=\"han\">现在离我的生日还有三天</span>. B goes right after <span class=\"han\">离</span>.",
      steps: [
        ["A 离 B + how far", "<span class=\"han\">咖啡店离这儿有点儿远。</span> The café is a bit far from here. <span class=\"han\">离</span> measures the gap between A and B."],
        ["Places: far or near", "<span class=\"han\">学校离医院不远。</span> The school isn't far from the hospital. <span class=\"han\">不</span> goes before the adjective."],
        ["Time: how long is left", "<span class=\"han\">现在离我的生日还有三天。</span> It's three days until my birthday. Here 离 counts time."]
      ],
      examples: [
        { zh: "咖啡店|kāfēidiàn · 离|lí|m · 这儿|zhèr · 有点儿远|yǒudiǎnr yuǎn|f · 。", en: "The café is a bit far from here.", tag: "space" },
        { zh: "学校|xuéxiào · 离|lí|m · 医院|yīyuàn · 不远|bù yuǎn|f · 。", en: "The school isn't far from the hospital.", tag: "space" },
        { zh: "现在|xiànzài · 离|lí|m · 我的生日|wǒ de shēngrì · 还有|háiyǒu|f · 三天|sān tiān · 。", en: "It's three days until my birthday.", tag: "time" },
        { zh: "我家|wǒ jiā · 离|lí|m · 公司|gōngsī · 很|hěn · 近|jìn|f · 。", en: "My home is very close to the company.", tag: "space" },
        { zh: "你家|nǐ jiā · 离|lí|m · 学校|xuéxiào · 远|yuǎn|f · 吗|ma · ？", en: "Is your home far from the school?", tag: "ask" },
        { zh: "现在|xiànzài · 离|lí|m · 下班|xiàbān · 还有|háiyǒu|f · 一个小时|yí ge xiǎoshí · 。", en: "There's still an hour until we finish work.", tag: "time" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你每天都开车去上班吗？"], ["B", "是啊，公司＿＿。"]], opts: ["离我家很远", "我家离很远", "很远离我家"],
          en: "A: Do you drive to work every day? · B: Yes, the company is far from my home.",
          why: "A + <b class=\"han\">离</b> + B + how far: <span class=\"han\">公司离我家很远</span>." },
        { t: "pick", ctx: [["A", "我们酒店＿＿。"], ["B", "太好了，我很想去商场看看。"]], opts: ["离商场很近", "商场离很近", "很近离商场"],
          en: "A: Our hotel is very close to the shopping centre. · B: Great, I'd love to go and have a look.",
          why: "<span class=\"han\">我们酒店离商场很近</span>: 离 comes right before B, and the distance comes last." },
        { t: "pick", ctx: [["A", "现在＿＿还有一个小时。"], ["B", "那想想下班后我们去哪儿吃饭吧。"]], opts: ["离下班", "下班离", "在下班"],
          en: "A: There's still an hour until we finish work. · B: Then let's think about where to eat after work.",
          why: "<b class=\"han\">离</b> also counts time: <span class=\"han\">现在离下班还有一个小时</span>." },
        { t: "order", ctx: [["A", "你家离车站远吗？"], ["B", "＿＿。"]], parts: ["我家|wǒ jiā", "离|lí", "车站|chēzhàn", "很|hěn", "近|jìn"],
          en: "A: Is your home far from the station? · B: My home is very close to the station.",
          why: "<span class=\"han\">我家离车站很近</span>: A, 离, B, then how close." },
        { t: "pick", ctx: [["A", "现在＿＿考试还有几天？"], ["B", "还有三天。"]], opts: ["离", "在", "给"],
          en: "A: How many days are there until the exam now? · B: Three more days.",
          why: "Time left until B: <span class=\"han\">现在<b>离</b>考试还有几天</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["咖啡店离这儿有点儿远。", "咖啡店从这儿有点儿远。", "咖啡店离有点儿远这儿。"],
          en: "The café is a bit far from here.",
          why: "<span class=\"han\">A离B + how far</span>: the distance goes after B, and the word for the gap is <span class=\"han\">离</span>." }
      ]
    },
    {
      id: "shiliang", zh: "时量补语（1）", en: "How long: 学了两年", short: "学了两年 · 等了一个小时", vis: "shiliang",
      formulas: [
        { cap: "how long", parts: [["subject", ""], ["verb", ""], ["了", "m"], ["time", "f"]] },
        { cap: "thing object", parts: [["subject", ""], ["verb", ""], ["了", "m"], ["time", "f"], ["object", "p"]] },
        { cap: "pronoun / name", parts: [["subject", ""], ["verb", ""], ["了", "m"], ["pronoun / name", "p"], ["time", "f"]] },
        { cap: "repeat verb", parts: [["subject", ""], ["verb + object", "p"], ["verb", ""], ["了", "m"], ["time", "f"]] },
        { cap: "still going", parts: [["verb", ""], ["了", "m"], ["time", "f"], ["了", "m"]] }
      ],
      rule: "A word for a <b>stretch of time</b> goes <b>right after the verb</b> and says how long an action or state lasts: <b class=\"han\">subject + verb + time</b>, as in <span class=\"han\">他们学了两年</span>.",
      note: "With an object, a <b>thing</b> usually goes <b>after</b> the time (<span class=\"han\">看了一个晚上电视</span>), but a <b>pronoun or a name</b> goes <b>before</b> it (<span class=\"han\">等了她一个小时</span>). You can also repeat the verb: <span class=\"han\">学中文学了两年</span>. A separable word must repeat its verb: <span class=\"han\">游泳游了一个下午</span>. If <b class=\"han\">了</b> also comes at the end, the action is <b>still going on</b>: <span class=\"han\">跑步跑了两个小时了</span>.",
      steps: [
        ["Verb + how long", "<span class=\"han\">他们学了两年。</span> They studied for two years. The time goes straight after the verb."],
        ["Where the object goes", "<span class=\"han\">我看了一个晚上电视。</span> A thing goes after the time. <span class=\"han\">李文等了她一个小时。</span> A pronoun or name goes before it."],
        ["Repeat the verb", "<span class=\"han\">他们学中文学了两年。</span> You can repeat the verb. A separable word must: <span class=\"han\">安妮游泳游了一个下午。</span>"],
        ["Final 了: still going", "<span class=\"han\">陈天中跑步跑了两个小时。</span> It's over. Add <span class=\"han\">了</span> at the end and he's still running."]
      ],
      examples: [
        { zh: "走|zǒu · 半个多小时|bàn ge duō xiǎoshí|f · 就|jiù · 到了|dào le · 。", en: "It takes just over half an hour to walk there.", tag: "verb + time" },
        { zh: "他们|tāmen · 学|xué · 了|le|m · 两年|liǎng nián|f · 。", en: "They studied for two years.", tag: "verb + time" },
        { zh: "我们|wǒmen · 休息|xiūxi · 十分钟|shí fēnzhōng|f · 。", en: "We'll rest for ten minutes.", tag: "verb + time" },
        { zh: "我|wǒ · 看|kàn · 了|le|m · 一个晚上|yí ge wǎnshang|f · 电视|diànshì|p · 。", en: "I watched TV for a whole evening.", tag: "thing: after the time" },
        { zh: "李文|Lǐ Wén · 等|děng · 了|le|m · 她|tā|p · 一个小时|yí ge xiǎoshí|f · 。", en: "Li Wen waited for her for an hour.", tag: "pronoun: before the time" },
        { zh: "我|wǒ · 找|zhǎo · 了|le|m · 陈天中|Chén Tiānzhōng|p · 二十多分钟|èrshí duō fēnzhōng|f · 。", en: "I looked for Chen Tianzhong for over twenty minutes.", tag: "name: before the time" },
        { zh: "他们|tāmen · 学中文|xué Zhōngwén|p · 学|xué · 了|le|m · 两年|liǎng nián|f · 。", en: "They studied Chinese for two years.", tag: "repeat the verb" },
        { zh: "安妮|Ānnī · 游泳|yóuyǒng|p · 游|yóu · 了|le|m · 一个下午|yí ge xiàwǔ|f · 。", en: "Annie swam for the whole afternoon.", tag: "separable word" },
        { zh: "他|tā · 写|xiě · 了|le|m · 半个小时|bàn ge xiǎoshí|f · 汉字|Hànzì|p · 了|le|m · 。", en: "He has been writing characters for half an hour (and still is).", tag: "still going" },
        { zh: "陈天中|Chén Tiānzhōng · 跑步|pǎobù|p · 跑|pǎo · 了|le|m · 两个小时|liǎng ge xiǎoshí|f · 了|le|m · 。", en: "Chen Tianzhong has been running for two hours (and is still running).", tag: "still going" },
        { zh: "我|wǒ · 昨天|zuótiān · 睡|shuì · 了|le|m · 八个小时|bā ge xiǎoshí|f · 。", en: "I slept for eight hours yesterday.", tag: "verb + time" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "儿子今天出去打了＿＿。"], ["B", "这是他的爱好，一有时间就去打球。"]], opts: ["一下午球", "球一下午", "一球下午"],
          en: "A: My son went out and played ball for the whole afternoon today. · B: It's his hobby; whenever he has time he goes to play.",
          why: "A thing noun goes after the time: <span class=\"han\">打了<b>一下午</b>球</span>." },
        { t: "pick", ctx: [["A", "你＿＿，我去给你拿杯水来。"], ["B", "你别忙了，我说完话就回去了。"]], opts: ["坐一会儿", "一会儿坐", "坐了一会儿"],
          en: "A: Sit for a while, I'll get you a glass of water. · B: Don't go to any trouble, I'll go back once I've finished talking.",
          why: "The time goes right after the verb: <span class=\"han\">坐一会儿</span>. It hasn't happened yet, so no <span class=\"han\">了</span>." },
        { t: "pick", ctx: [["A", "你的小猫找到了吗？"], ["B", "没有，我都找＿＿。"]], opts: ["了一天了", "一天找了", "找了一天了"],
          en: "A: Have you found your cat? · B: No, I've been looking for it all day.",
          why: "<span class=\"han\">了</span> after the verb and another <span class=\"han\">了</span> at the end: still going. <span class=\"han\">我都找了一天了</span>." },
        { t: "order", ctx: [["A", "他学中文学了多长时间？"], ["B", "＿＿。"]], parts: ["他|tā", "学中文|xué Zhōngwén", "学|xué", "了|le", "两年|liǎng nián"],
          en: "A: How long has he studied Chinese? · B: He studied Chinese for two years.",
          why: "Repeat the verb: <span class=\"han\">学中文学了两年</span>." },
        { t: "order", ctx: [["A", "他来晚了，你等了多长时间？"], ["B", "＿＿。"]], parts: ["我|wǒ", "等|děng", "了|le", "他|tā", "半个小时|bàn ge xiǎoshí"],
          en: "A: He was late. How long did you wait? · B: I waited for him for half an hour.",
          why: "A pronoun goes <b>before</b> the time: <span class=\"han\">等了他半个小时</span>." },
        { t: "pick", ctx: [["A", "安妮昨天做什么了？"], ["B", "她游泳＿＿一个下午。"]], opts: ["游了", "游泳了", "了游"],
          en: "A: What did Annie do yesterday? · B: She swam for a whole afternoon.",
          why: "A separable word repeats its verb: <span class=\"han\">游泳<b>游了</b>一个下午</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我们休息十分钟。", "我们十分钟休息。", "我们休息在十分钟。"],
          en: "We'll rest for ten minutes.",
          why: "The time goes after the verb: <span class=\"han\">休息十分钟</span>." }
      ]
    }
  ]
}
    ]
  };
})();
