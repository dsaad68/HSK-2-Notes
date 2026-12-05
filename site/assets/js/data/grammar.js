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
     The lessons below repeat theirs. */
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
    11: ["我最喜欢吃中国菜", "Wǒ zuì xǐhuan chī Zhōngguó cài", "I like Chinese food the most"],
    12: ["这里比北京冷多了", "Zhèlǐ bǐ Běijīng lěng duō le", "It's much colder here than in Beijing"],
    13: ["我们爱上中文课", "Wǒmen ài shàng Zhōngwén kè", "We love attending Chinese class"],
    14: ["一个人过年多没意思啊", "Yí ge rén guònián duō méi yìsi a", "It's boring to celebrate the Spring Festival alone"],
    15: ["我想再去一次中国", "Wǒ xiǎng zài qù yí cì Zhōngguó", "I want to go to China again"]
  };

  window.HSK_GRAMMAR = {
    LESSONS: [
      {
        n: 1, zh: "她请我们吃了北京烤鸭", py: "Tā qǐng wǒmen chīle Běijīng kǎoyā", en: "She treated us to Peking duck",
        points: [
          {
            id: "ba", zh: "语气助词“吧”", en: "吧 to check a guess", short: "吧？", vis: "ba",
            formulas: [{ parts: [["statement", ""], ["吧？", "m"]] }],
            rule: "Add <span class=\"han\">吧</span> to a statement when you think it is probably true and want to check. <span class=\"han\">你是老师吧？</span> means “You’re a teacher, right?”",
            note: "<span class=\"han\">你是老师吗？</span> means “Are you a teacher?” <span class=\"han\">吗</span> forms a yes-or-no question. <span class=\"han\">吧</span> signals what you think the answer is likely to be.",
            steps: [
              ["Start with a statement", "<span class=\"han\">陈天中是泰国人。</span> means “Chen Tianzhong is Thai.”"],
              ["Ask a yes-or-no question", "Add <span class=\"han\">吗</span> to ask “Is he Thai?”"],
              ["Check what you think is true", "Add <span class=\"han\">吧</span> to ask “He’s Thai, right?”"]
            ],
            examples: [
              { zh: "你们|nǐmen · 就是|jiù shì · 她的|tā de · 学生|xuésheng · 吧|ba|m · ？", en: "So you must be her students?" },
              { zh: "她|tā · 唱歌|chàng gē · 很|hěn · 好听|hǎotīng · 吧|ba|m · ？", en: "She sings really well, doesn't she?" },
              { zh: "陈天中|Chén Tiānzhōng · 是|shì · 泰国人|Tàiguó rén · 吧|ba|m · ？", en: "Chen Tianzhong is from Thailand, I suppose?" }
            ],
            quiz: [
              { t: "pick", say: "A is fairly sure the phone is B's and just wants to check.", ctx: [["A", "这是你的手机＿＿？"], ["B", "对，是我的手机，谢谢你！"]], opts: ["吧", "吗", "呢"],
                en: "A: This is your phone, right? · B: Yes, it's my phone. Thank you!",
                why: "A thinks it is B’s phone and uses <span class=\"han\">吧</span> to check." },
              { t: "order", ctx: [["A", "很晚了，＿＿？"], ["B", "那我们明天再去学校找她。"]], parts: ["老师|lǎoshī", "回家|huí jiā", "了|le", "吧|ba"],
                en: "A: It's late. The teacher has gone home, I guess? · B: Then let's go to the school to find her tomorrow.",
                why: "It's late, so A guesses: <span class=\"han\">老师回家了<b>吧</b></span>. 吧 always goes at the very end." },
              { t: "pick", ctx: [["A", "你＿＿？认识你很高兴。"], ["B", "是。认识你，我也很高兴。"]], opts: ["是小雪吧", "吧是小雪", "是吧小雪"],
                en: "A: You must be Xiaoxue? Nice to meet you. · B: Yes. Nice to meet you too.",
                why: "First the whole question, then <b class=\"han\">吧</b>: <span class=\"han\">你是小雪吧？</span>" },
              { t: "pick", say: "Which one is a guess? (You think the answer is yes.)", ctx: [], opts: ["你是老师吧？", "你是老师吗？", "你是老师。"],
                en: "You're a teacher, right?",
                why: "<span class=\"han\">吧</span> checks a guess. <span class=\"han\">吗</span> asks a yes-or-no question. The last option is a statement." },
              { t: "order", ctx: [["A", "＿＿？"], ["B", "是啊，我很喜欢唱歌。"]], parts: ["你|nǐ", "很|hěn", "喜欢|xǐhuan", "唱歌|chàng gē", "吧|ba"],
                en: "A: You love singing, don't you? · B: Yes, I really like singing.",
                why: "A has noticed and guesses: <span class=\"han\">你很喜欢唱歌<b>吧</b></span>, with 吧 at the very end." }
            ]
          },
          {
            id: "shide", zh: "“是……的”句", en: "是……的 to ask about or emphasise a detail", short: "是……的", vis: "shide",
            formulas: [{ parts: [["（是）", "m"], ["detail", "f"], ["verb phrase", ""], ["的", "m"]] }],
            rule: "When it is already clear that something happened, use <span class=\"han\">是……的</span> to ask about or emphasise a detail. <span class=\"han\">我是坐飞机来的</span> means “I came by plane.” The detail is how I came.",
            note: "In many statements and questions, <span class=\"han\">是</span> can be left out: <span class=\"han\">你（是）怎么来的？</span>. To deny a detail with this pattern, use <span class=\"han\">不是……的</span>: <span class=\"han\">我们不是坐出租车去的</span> means “We didn’t go by taxi.”",
            steps: [
              ["Start with the event", "<span class=\"han\">我来北京了。</span> means “I came to Beijing.” Now let’s say when I came."],
              ["Focus on the detail", "In <span class=\"han\">我是昨天来的</span>, <span class=\"han\">昨天</span> comes after <span class=\"han\">是</span>. The focus is “yesterday.”"],
              ["Change the detail", "Use the same pattern to ask when, where, how, or with whom something happened."],
              ["Keep 是 in 不是", "You can often leave out <span class=\"han\">是</span> in positive examples. To deny the detail, keep <span class=\"han\">是</span> in <span class=\"han\">不是</span>."]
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
                why: "To deny the detail in this pattern, use <b class=\"han\">不是……的</b>." },
              { t: "order", ctx: [["A", "你今天是几点到学校的？"], ["B", "＿＿。"]], parts: ["我|wǒ", "是|shì", "八点|bā diǎn", "到|dào", "的|de"],
                en: "A: What time did you get to school today? · B: I got here at eight.",
                why: "The detail is the time: <span class=\"han\">我<b>是</b>八点到<b>的</b></span>." },
              { t: "pick", ctx: [["A", "你是什么时候来中国的？"], ["B", "我是去年＿＿。"]], opts: ["来的", "来了", "来吧"],
                en: "A: When did you come to China? · B: I came last year.",
                why: "A asks <i>when</i> with 是……的, so B answers the same way and closes with <b class=\"han\">的</b>: <span class=\"han\">我是去年来的</span>." }
            ]
          },
          {
            id: "pivot", zh: "兼语句", en: "请、让 and 叫 with a person and an action", short: "请 · 让 · 叫", vis: "pivot",
            formulas: [{ parts: [["someone", ""], ["请 / 让 / 叫", "m"], ["someone else", "p"], ["does something", ""]] }],
            rule: "In <span class=\"han\">妈妈叫孩子们回家</span>, Mum tells the children to come home. <span class=\"han\">孩子们</span> are the people Mum tells and the ones who go home. Put them between <span class=\"han\">叫</span> and the action.",
            note: "Use <span class=\"han\">请</span> to invite or ask politely. <span class=\"han\">让</span> can mean “let” or “have someone do something.” <span class=\"han\">叫</span> can mean “tell someone to do something.”",
            steps: [
              ["Find the two verbs", "In <span class=\"han\">妈妈叫孩子们回家</span>, <span class=\"han\">叫</span> means “tell” and <span class=\"han\">回家</span> means “go home.”"],
              ["Who does Mum tell?", "Mum tells <span class=\"han\">孩子们</span>, the children."],
              ["Who goes home?", "The children go home. <span class=\"han\">孩子们</span> connects the two verbs."],
              ["Change the first verb", "<span class=\"han\">请</span> can turn the instruction into a polite request. <span class=\"han\">让</span> can mean allowing someone to act or having them do it."]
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
            id: "haishi", zh: "固定格式“还是……吧”", en: "还是……吧 to suggest a better option", short: "还是……吧", vis: "haishi",
            formulas: [{ parts: [["还是", "m"], ["the better option", "f"], ["吧", "m"]] }],
            rule: "Use <span class=\"han\">还是……吧</span> to suggest the option that seems better in the situation. <span class=\"han\">我们还是打车去吧</span> means “Let’s take a taxi after all.”",
            note: "The other option can be understood from the conversation. Put what you suggest after <span class=\"han\">还是</span> and use <span class=\"han\">吧</span> at the end to soften the suggestion.",
            steps: [
              ["Think of the options", "You could walk or take a taxi."],
              ["Give a reason", "<span class=\"han\">太远了</span> means “It’s too far.”"],
              ["Suggest what to do", "<span class=\"han\">我们还是打车去吧。</span> means “Let’s take a taxi after all.”"]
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
            id: "duo", zh: "用“多”表达概数", en: "多 for approximate numbers", short: "二十多 · 五块多", vis: "duo",
            formulas: [
              { cap: "rough count", parts: [["round number", "n"], ["多", "m"], ["measure word", "w"]] },
              { cap: "part of another unit", parts: [["number", "n"], ["divisible unit", "w"], ["多", "m"]] }
            ],
            rule: "Use <span class=\"han\">多</span> to show that a quantity is above the stated number. <span class=\"han\">二十多个</span> is “twenty-something,” and <span class=\"han\">五块多</span> is “a little over five yuan.”",
            note: "Put <span class=\"han\">多</span> before the measure word for a rough count like <span class=\"han\">二十多个</span>. Put it after the measure word to add part of a unit, as in <span class=\"han\">五块多</span> or <span class=\"han\">五个多小时</span>. The unit must be something you can divide, such as money or time.",
            steps: [
              ["Start with a number", "<span class=\"han\">多</span> adds an unspecified amount above the number you say."],
              ["Give a rough count", "In <span class=\"han\">二十多个</span>, <span class=\"han\">多</span> comes before <span class=\"han\">个</span>. The count is in the twenties and above twenty."],
              ["Add part of a unit", "In <span class=\"han\">五块多</span>, <span class=\"han\">多</span> comes after <span class=\"han\">块</span>. The price is five yuan and some change."]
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
                why: "The meaning is two years and part of another year, so <b class=\"han\">多</b> goes after the measure word <span class=\"han\">岁</span>: <span class=\"han\">两岁<b>多</b></span>." },
              { t: "order", ctx: [["A", "家里还有苹果吗？"], ["B", "还有＿＿。"]], parts: ["十|shí", "多|duō", "个|ge"],
                en: "A: Are there any apples left at home? · B: There are still more than ten.",
                why: "10 is round: <span class=\"han\">十<b>多</b>个</span>." },
              { t: "pick", ctx: [["A", "你们学校有多少老师？"], ["B", "有＿＿老师。"]], opts: ["三十多个", "三十个多", "多三十个"],
                en: "A: How many teachers are there at your school? · B: Thirty-odd.",
                why: "30 is a multiple of ten, so <b class=\"han\">多</b> goes right after it: <span class=\"han\">三十<b>多</b>个</span>." },
              { t: "pick", ctx: [["A", "你学中文多长时间了？"], ["B", "＿＿了。"]], opts: ["一年多", "一多年", "多一年"],
                en: "A: How long have you been learning Chinese? · B: A bit over a year.",
                why: "The meaning is one year and part of another year, so <b class=\"han\">多</b> goes after <span class=\"han\">年</span>: <span class=\"han\">一年<b>多</b></span>." }
            ]
          },
          {
            id: "attr", zh: "动词短语作定语", en: "Describing a noun with an action and 的", short: "……的 + noun", vis: "attr",
            formulas: [{ parts: [["(someone) does something", "f"], ["的", "m"], ["noun", "p"]] }],
            rule: "To say which person or thing you mean, put the action before the noun and link the two with <span class=\"han\">的</span>. <span class=\"han\">朋友给我的杯子</span> means “the cup a friend gave me.”",
            note: "The full description is <span class=\"han\">朋友给我的</span>. It comes before <span class=\"han\">杯子</span> in Chinese. The English description “a friend gave me” comes after “the cup.”",
            steps: [
              ["Start with the noun", "<span class=\"han\">杯子</span> means “cup.” Add a description to say which cup you mean."],
              ["Put the description first", "<span class=\"han\">朋友给我的</span> describes the cup. Put it right before <span class=\"han\">杯子</span>."],
              ["Read the whole phrase", "<span class=\"han\">朋友给我的杯子</span> means “the cup a friend gave me.” In English, the description follows “cup.”"]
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
            id: "result", zh: "结果补语", en: "What an action achieved", short: "学会 · 做好", vis: "result",
            formulas: [
              { cap: "show the result", parts: [["subject", ""], ["verb", ""], ["result", "f"], ["（了）", ""]] },
              { cap: "didn't", parts: [["subject", ""], ["没(有)", "m"], ["verb", ""], ["result", "f"]] },
              { cap: "ask 1", parts: [["verb + result", "f"], ["了吗 / (了)没有", "m"]] },
              { cap: "ask 2", parts: [["verb", ""], ["没", "m"], ["verb", ""], ["result", "f"]] }
            ],
            rule: "Put a result word directly after the verb to show what the action achieved or how it turned out. <span class=\"han\">学</span> means “study.” <span class=\"han\">学会</span> means you studied and successfully learned how to do it.",
            note: "In <span class=\"han\">我没学会</span>, put <span class=\"han\">没</span> before the verb and keep the result word <span class=\"han\">会</span>. To ask whether someone learned it, try <span class=\"han\">学会了吗？</span>, <span class=\"han\">学会了没有？</span> or <span class=\"han\">学没学会？</span>.",
            results: [
              { zh: "好", py: "hǎo", en: "done, ready, properly", ex: "菜|cài · 都|dōu · 做|zuò · 好|hǎo|f · 了|le · 。", tr: "All the dishes are done." },
              { zh: "完", py: "wán", en: "finished, used up", ex: "我|wǒ · 吃|chī · 完|wán|f · 饭|fàn · 了|le · 。", tr: "I've finished eating." },
              { zh: "晚", py: "wǎn", en: "late", ex: "小雪|Xiǎoxuě · 今天|jīntiān · 来|lái · 晚|wǎn|f · 了|le · 。", tr: "Xiaoxue came late today." },
              { zh: "对", py: "duì", en: "correct, right", ex: "这几个字|zhè jǐ ge zì · 都|dōu · 写|xiě · 对|duì|f · 了|le · 。", tr: "All of these characters are written correctly." },
              { zh: "懂", py: "dǒng", en: "understand", ex: "这本书|zhè běn shū · 我|wǒ · 没|méi · 看|kàn · 懂|dǒng|f · 。", tr: "I didn't understand this book." },
              { zh: "会", py: "huì", en: "have learned, can do it now", ex: "你|nǐ · 学|xué · 没|méi · 学|xué · 会|huì|f · ？", tr: "Have you learned it?" }
            ],
            steps: [
              ["Start with the action", "<span class=\"han\">我学了。</span> means “I studied.” The sentence leaves the outcome open."],
              ["Add what happened", "<span class=\"han\">学会</span> means you studied and learned how to do it. <span class=\"han\">会</span> goes directly after <span class=\"han\">学</span>."],
              ["Say the result didn’t happen", "In <span class=\"han\">我没学会</span>, put <span class=\"han\">没</span> before <span class=\"han\">学</span> and keep <span class=\"han\">会</span>."],
              ["Ask about the result", "Try <span class=\"han\">学会了吗？</span>, <span class=\"han\">学会了没有？</span> or <span class=\"han\">学没学会？</span>."]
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
            id: "redup1", zh: "动词重叠（1）", en: "Repeating a verb for a brief or casual action", short: "想想 · 休息休息", vis: "redup1",
            formulas: [
              { cap: "1 syllable", parts: [["A", "f"], ["(一)", "m"], ["A", "f"]] },
              { cap: "2 syllables", parts: [["AB", "f"], ["AB", "m"]] },
              { cap: "separable", parts: [["A", "f"], ["A", "m"], ["B", ""]] }
            ],
            rule: "Repeat a verb to make an action sound brief, casual, or like a try. <span class=\"han\">看看</span> means “take a look.” In a request, this can make the wording gentler.",
            note: "For one syllable, use <span class=\"han\">想想</span> or <span class=\"han\">想一想</span>. With a verb like <span class=\"han\">休息</span>, repeat the whole word: <span class=\"han\">休息休息</span>. With a verb–object word like <span class=\"han\">帮忙</span>, repeat the verb part: <span class=\"han\">帮帮忙</span>.",
            steps: [
              ["Start with the verb", "<span class=\"han\">想</span> means “think.” Repeat it to suggest thinking something over for a moment."],
              ["Repeat one syllable", "Say <span class=\"han\">想想</span> or <span class=\"han\">想一想</span>."],
              ["Repeat a two-syllable verb", "Say <span class=\"han\">休息休息</span> to suggest taking a short rest."],
              ["Repeat the verb part", "In <span class=\"han\">帮帮忙</span>, only <span class=\"han\">帮</span> is repeated. <span class=\"han\">忙</span> stays at the end."]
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
            id: "redup2", zh: "动词重叠（2）", en: "Saying you did something briefly", short: "看了看 · 休息了一下", vis: "redup2",
            formulas: [
              { cap: "1 syllable", parts: [["A", "f"], ["了", "m"], ["A", "f"]] },
              { cap: "2 syllables", parts: [["AB", "f"], ["了", "m"], ["一下", "f"]] },
              { cap: "separable", parts: [["A", "f"], ["了", "m"], ["AB", "f"]] }
            ],
            rule: "To say you already did something briefly, put <span class=\"han\">了</span> between two copies of a one-syllable verb. <span class=\"han\">看了看</span> means “took a look.”",
            note: "With a verb–object word like <span class=\"han\">帮忙</span>, use <span class=\"han\">帮了帮忙</span>. For <span class=\"han\">休息</span>, a common way to say “rested for a bit” is <span class=\"han\">休息了一下</span>.",
            steps: [
              ["Compare a suggestion and a report", "<span class=\"han\">看看</span> can mean “take a look.” <span class=\"han\">看了看</span> reports that someone took a look."],
              ["Put 了 in the middle", "With a one-syllable verb like <span class=\"han\">看</span>, use <span class=\"han\">看了看</span>."],
              ["Use 一下 with 休息", "<span class=\"han\">休息了一下</span> is a common way to say “rested for a bit.”"],
              ["Keep the object at the end", "In <span class=\"han\">帮了帮忙</span>, the verb part <span class=\"han\">帮</span> goes on both sides of <span class=\"han\">了</span>."]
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
            id: "guo", zh: "动态助词“过”", en: "过 for past experience", short: "去过 · 吃过", vis: "guo",
            formulas: [
              { cap: "did it", parts: [["subject", ""], ["verb", ""], ["过", "m"], ["object", ""]] },
              { cap: "negative", parts: [["subject", ""], ["没(有)", "f"], ["verb", ""], ["过", "m"], ["object", ""]] },
              { cap: "ask 1 · 2", parts: [["verb + 过 + object", ""], ["吗 / 没有", "f"]] },
              { cap: "ask 3", parts: [["verb", ""], ["没", "f"], ["verb", ""], ["过", "m"], ["object", ""]] }
            ],
            rule: "Put <span class=\"han\">过</span> directly after a verb to say you have done something before. <span class=\"han\">她去过中国</span> means “She’s been to China before.”",
            note: "To say she has never been, add <span class=\"han\">没</span> before the verb and keep <span class=\"han\">过</span>: <span class=\"han\">她没去过中国</span>. To ask about the experience, use <span class=\"han\">她去过中国吗？</span>. To count the visits, add a phrase like <span class=\"han\">两次</span>.",
            steps: [
              ["Start with the verb", "<span class=\"han\">她去中国</span> says that she goes to China. Add <span class=\"han\">过</span> to talk about her past experience."],
              ["Add 过 after the verb", "<span class=\"han\">她去过中国</span> means “She’s been to China before.”"],
              ["Say she has never been", "In <span class=\"han\">她没去过中国</span>, <span class=\"han\">没</span> comes before <span class=\"han\">去</span> and <span class=\"han\">过</span> stays."],
              ["Ask about the experience", "Try <span class=\"han\">她去过中国吗？</span>, <span class=\"han\">她去过中国没有？</span> or <span class=\"han\">她去没去过中国？</span>."]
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
            id: "yinwei", zh: "因果复句“因为……，所以……”", en: "Giving a reason and result with 因为 and 所以", short: "因为……所以……", vis: "yinwei",
            formulas: [
              { cap: "as a pair", parts: [["因为", "m"], ["reason", "f"], ["所以", "m"], ["result", "p"]] },
              { cap: "just 因为", parts: [["因为", "m"], ["reason", "f"], ["result", "p"]] },
              { cap: "just 所以", parts: [["reason", "f"], ["所以", "m"], ["result", "p"]] }
            ],
            rule: "<span class=\"han\">因为</span> introduces the reason and <span class=\"han\">所以</span> introduces what happened as a result. <span class=\"han\">因为我生病了，所以今天没去上班</span> means “I didn’t go to work today because I was ill.”",
            note: "Chinese can use both words in the same sentence. You can also use just <span class=\"han\">因为</span> to introduce the reason or just <span class=\"han\">所以</span> to introduce the result when the connection is clear.",
            steps: [
              ["Start with the two facts", "<span class=\"han\">我生病了</span> means “I was ill.” <span class=\"han\">今天没去上班</span> means “I didn’t go to work today.”"],
              ["Mark the reason", "Put <span class=\"han\">因为</span> before <span class=\"han\">我生病了</span>."],
              ["Mark the result", "Put <span class=\"han\">所以</span> before <span class=\"han\">今天没去上班</span>."],
              ["Try it with one connector", "Leave either connector out when the connection is clear. Use the buttons to try both versions."]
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
            id: "dephrase", zh: "“的”字短语", en: "Leaving out a noun after 的", short: "红色的 · 买的", vis: "dephrase",
            formulas: [
              { cap: "with noun", parts: [["describer", "f"], ["的", "m"], ["noun", "p"]] },
              { cap: "的 phrase", parts: [["noun · pronoun · verb · adjective", "f"], ["的", "m"]] }
            ],
            rule: "When it is clear which kind of thing you are talking about, you can leave the noun out after <span class=\"han\">的</span>. <span class=\"han\">红色的书包</span> means “the red bag,” and <span class=\"han\">红色的</span> means “the red one.”",
            note: "The same pattern works with descriptions like <span class=\"han\">我的</span> (“mine”), <span class=\"han\">妈妈买的</span> (“the one Mum bought”) and <span class=\"han\">便宜的</span> (“the cheap one”).",
            steps: [
              ["Describe the noun", "<span class=\"han\">红色的书包</span> means “the red bag.”"],
              ["Make the noun clear", "If you’re already talking about bags, everyone knows what <span class=\"han\">书包</span> refers to."],
              ["Leave out the noun", "<span class=\"han\">红色的</span> can now mean “the red one.”"],
              ["Try other descriptions", "<span class=\"han\">我的</span> means “mine” and <span class=\"han\">妈妈买的</span> means “the one Mum bought.”"]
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
      id: "qulai1", zh: "简单趋向补语（1）", en: "来 and 去 to show direction", short: "出来 · 下去", vis: "qulai1",
      formulas: [
        { cap: "toward me", parts: [["verb", ""], ["来", "m"]] },
        { cap: "away from me", parts: [["verb", ""], ["去", "m"]] },
        { cap: "special", parts: [["起", ""], ["来", "m"]] }
      ],
      rule: "Put <span class=\"han\">来</span> or <span class=\"han\">去</span> after a verb to show where the movement is headed. <span class=\"han\">出来</span> means “come out” towards the point of view, and <span class=\"han\">出去</span> means “go out” away from it.",
      note: "The speaker’s location is often the reference point. In <span class=\"han\">我在外边呢，你出来吧</span>, the person is coming out towards the speaker. <span class=\"han\">起来</span> commonly expresses an upward movement, as in “get up.”",
      steps: [
        ["Add a direction", "<span class=\"han\">你进来吧。</span> means “Come in.” <span class=\"han\">来</span> follows <span class=\"han\">进</span>."],
        ["Move towards the speaker", "In <span class=\"han\">我在外边呢，你出来吧</span>, the speaker is outside. The person comes out towards them."],
        ["Move away from the speaker", "<span class=\"han\">你下去接她吧。</span> means “Go downstairs and meet her.” The speaker is upstairs in this example."],
        ["Use direction with another action", "<span class=\"han\">她拿来一本中文书。</span> means “She brought a Chinese book.” <span class=\"han\">来</span> shows where she brought it."],
        ["Use 起来 for upward movement", "<span class=\"han\">你起来吧。</span> means “Get up.”"]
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
      id: "qulai2", zh: "简单趋向补语（2）", en: "Where an object goes with a direction word", short: "进教室来 · 买回", vis: "qulai2",
      formulas: [
        { cap: "place", parts: [["verb", ""], ["place", "p"], ["来 / 去", "m"]] },
        { cap: "thing, before", parts: [["verb", ""], ["thing", "p"], ["来 / 去", "m"]] },
        { cap: "thing, after", parts: [["verb", ""], ["来 / 去", "m"], ["thing", "p"]] },
        { cap: "上 下 进 出 回 过", parts: [["verb", ""], ["direction", "m"], ["object", "p"]] }
      ],
      rule: "A place goes before <span class=\"han\">来</span> or <span class=\"han\">去</span> in this pattern: <span class=\"han\">进教室来</span> means “come into the classroom.” A thing can go before or after the direction word, as in <span class=\"han\">拿礼物来</span> and <span class=\"han\">送来一本书</span>.",
      note: "With a direction word like <span class=\"han\">回</span> on its own, the object can follow it. In <span class=\"han\">买回了很多水果</span>, <span class=\"han\">买回</span> means “buy and bring back,” and <span class=\"han\">了</span> follows the verb and direction together.",
      steps: [
        ["Put the place before 来 or 去", "In <span class=\"han\">进教室来</span>, <span class=\"han\">教室</span> goes between <span class=\"han\">进</span> and <span class=\"han\">来</span>."],
        ["Put a thing before or after 来", "Compare <span class=\"han\">拿这么多礼物来了</span> with <span class=\"han\">送来了一本书</span>. The gifts come before <span class=\"han\">来</span> and the book comes after it."],
        ["Use a direction word on its own", "In <span class=\"han\">买回了很多水果</span>, the fruit comes after <span class=\"han\">买回了</span>. Dad bought it and brought it back."]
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
      id: "doule", zh: "固定格式“都……了”", en: "都……了 to emphasise “already”", short: "都……了", vis: "doule",
      formulas: [
        { cap: "time", parts: [["都", "m"], ["time", "f"], ["了", "m"]] },
        { cap: "action / state", parts: [["subject", ""], ["都", "m"], ["verb phrase", "f"], ["了", "m"]] }
      ],
      rule: "Use <span class=\"han\">都……了</span> to emphasise that something has already happened or reached a certain point. <span class=\"han\">都12点了！</span> means “It’s already twelve!”",
      note: "Put <span class=\"han\">都</span> before what you want to emphasise and <span class=\"han\">了</span> at the end. Depending on the situation, this pattern can sound surprised, impatient, or simply emphatic.",
      steps: [
        ["State the time", "<span class=\"han\">12点了。</span> means “It’s twelve o’clock.”"],
        ["Emphasise “already”", "<span class=\"han\">都12点了！</span> means “It’s already twelve!”"],
        ["Use the context to hear the tone", "In <span class=\"han\">都8点半了，你还不起床吗？</span>, the question shows that the speaker is impatient."],
        ["Use it for actions and states too", "<span class=\"han\">我都去过北京了</span> means “I’ve already been to Beijing.” <span class=\"han\">你的病都好了</span> means “You’re already better.”"]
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
      id: "adjredup", zh: "形容词重叠", en: "Repeating adjectives for a more vivid description", short: "大大的 · 漂漂亮亮", vis: "adjredup",
      formulas: [
        { cap: "one syllable", parts: [["A", ""], ["A", "m"], ["的", "m"]] },
        { cap: "two syllables", parts: [["A", ""], ["A", "m"], ["B", ""], ["B", "m"], ["的", "m"]] },
        { cap: "in a sentence", parts: [["subject", ""], ["AA / AABB", "f"], ["的", "m"]] }
      ],
      rule: "Some adjectives can be repeated to make the description more vivid. <span class=\"han\">大大的生日蛋糕</span> is “a nice big birthday cake,” and <span class=\"han\">小小的猫</span> is “a tiny cat.”",
      note: "A one-syllable example is <span class=\"han\">小 → 小小</span>. A common two-syllable pattern is <span class=\"han\">漂亮 → 漂漂亮亮</span>. The repeated form often takes <span class=\"han\">的</span> and is usually used on its own, without <span class=\"han\">很</span>.",
      steps: [
        ["Start with a one-syllable adjective", "<span class=\"han\">大的生日蛋糕</span> means “a big birthday cake.”"],
        ["Repeat one syllable", "<span class=\"han\">大大的生日蛋糕</span> means “a nice big birthday cake.”"],
        ["Start with a two-syllable adjective", "<span class=\"han\">漂亮的女孩</span> means “a pretty girl.”"],
        ["Repeat each syllable", "<span class=\"han\">漂漂亮亮的女孩</span> gives a more vivid description of the girl."],
        ["Listen for the tone", "In <span class=\"han\">小小的猫</span>, the repeated form means “tiny” and can sound affectionate."]
      ],
      examples: [
        { zh: "我|wǒ · 再|zài · 给|gěi · 她|tā · 买|mǎi · 个|ge · 大大|dàdà|f · 的|de|m · 生日蛋糕|shēngrì dàngāo · 。", en: "I'll buy her another big birthday cake.", tag: "AA" },
        { zh: "这只猫|zhè zhī māo · 小小|xiǎoxiǎo|f · 的|de|m · ， · 真|zhēn · 让|ràng · 人|rén · 喜欢|xǐhuan · 。", en: "This cat is so small. It’s adorable.", tag: "AA · fondness" },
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
          why: "A doubled adjective often takes <b class=\"han\">的</b> and gives a more vivid description: <span class=\"han\">小小的</span>. No <span class=\"han\">很</span> in front." },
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
      id: "shenmede", zh: "固定短语“什么的”", en: "什么的 for “and things like that”", short: "……什么的", vis: "shenmede",
      formulas: [
        { cap: "a list", parts: [["item", ""], ["item", ""], ["item", ""], ["什么的", "m"]] },
        { cap: "with 和", parts: [["item", ""], ["item", ""], ["和", ""], ["item", ""], ["什么的", "m"]] }
      ],
      rule: "Put <span class=\"han\">什么的</span> after an example or a short list to mean “and things like that” or “or something like that.” <span class=\"han\">书、画笔什么的</span> means “books, paintbrushes and things like that.”",
      note: "It works after activities too. In a written list, use <span class=\"han\">、</span> between items. You can join the last two with <span class=\"han\">和</span> before adding <span class=\"han\">什么的</span>.",
      steps: [
        ["Name some examples", "<span class=\"han\">电脑、杯子、书</span> lists a computer, a cup and some books."],
        ["Add 什么的", "<span class=\"han\">电脑、杯子、书什么的</span> means “a computer, a cup, books and things like that.”"],
        ["Join the last two with 和", "In <span class=\"han\">书和画笔什么的</span>, <span class=\"han\">和</span> joins books and paintbrushes. <span class=\"han\">什么的</span> still comes last."],
        ["Try a new list", "<span class=\"han\">水、面包和苹果什么的</span> means “water, bread, apples and things like that.”"]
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
      id: "dede", zh: "结构助词“地”", en: "地 to describe how someone does something", short: "高高兴兴地玩", vis: "dede",
      formulas: [
        { cap: "basic", parts: [["adjective", ""], ["地", "m"], ["verb", "f"]] },
        { cap: "doubled", parts: [["AA / AABB", ""], ["地", "m"], ["verb", "f"]] },
        { cap: "with 很", parts: [["很 + adjective", ""], ["地", "m"], ["verb", "f"]] }
      ],
      rule: "Put <span class=\"han\">地</span> between a description and a verb to show how the action is done. <span class=\"han\">高高兴兴地玩</span> means “play happily.”",
      note: "<span class=\"han\">的</span> and <span class=\"han\">地</span> both sound like “de” here. In <span class=\"han\">高兴的孩子</span>, the description is about the child. In <span class=\"han\">高兴地玩</span>, the description is about how the child plays.",
      steps: [
        ["Start with the action", "<span class=\"han\">老师到了教室。</span> means “The teacher arrived in the classroom.”"],
        ["Say how it happened", "In <span class=\"han\">老师早早地到了教室</span>, <span class=\"han\">早早地</span> tells us the teacher arrived early."],
        ["Use a phrase with 很", "<span class=\"han\">很快地吃完早饭</span> means “finish breakfast very quickly.”"],
        ["Use a repeated adjective", "<span class=\"han\">高高兴兴地玩</span> means “play happily.”"],
        ["Compare 地 and 的", "<span class=\"han\">高高兴兴的孩子</span> describes the child. <span class=\"han\">高高兴兴地玩</span> describes the way the child plays."]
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
      id: "yijiu", zh: "紧缩复句“一……就……”", en: "一……就…… for “as soon as” or “whenever”", short: "一……就……", vis: "yijiu",
      formulas: [
        { cap: "same subject", parts: [["subject", ""], ["一", "m"], ["action 1", ""], ["就", "m"], ["action 2", ""]] },
        { cap: "different subjects", parts: [["subject 1", ""], ["一", "m"], ["action 1", ""], ["subject 2", "p"], ["就", "m"], ["action 2", ""]] }
      ],
      rule: "Use <span class=\"han\">一……就……</span> when one thing leads straight to another. <span class=\"han\">我一到家，妈妈就打来电话了</span> means “As soon as I got home, Mum called.”",
      note: "It can also describe what happens every time: <span class=\"han\">他一有时间就去打球</span>. A shared subject usually appears once. With different subjects, put the first before <span class=\"han\">一</span> and the second before <span class=\"han\">就</span>.",
      steps: [
        ["Start with two actions", "<span class=\"han\">回家</span> means “get home” and <span class=\"han\">看电视</span> means “watch TV.”"],
        ["Link the actions", "<span class=\"han\">他一回家就看电视。</span> means “He watches TV as soon as he gets home.”"],
        ["Use one shared subject", "Both <span class=\"han\">他一回家就看电视</span> and <span class=\"han\">一回家他就看电视</span> work."],
        ["Name two different subjects", "In <span class=\"han\">我一到家，妈妈就打来电话了</span>, I got home and Mum called."]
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
      id: "zhuang1", zh: "状态补语（1）", en: "得 to describe how an action goes", short: "跑得快 · 玩得很高兴", vis: "zhuang1",
      formulas: [
        { cap: "describe", parts: [["subject", ""], ["verb", ""], ["得", "m"], ["adjective phrase", "f"]] },
        { cap: "negative", parts: [["subject", ""], ["verb", ""], ["得", "m"], ["不", "f"], ["adjective", ""]] },
        { cap: "ask 1", parts: [["verb + 得 + adjective", ""], ["吗", "f"]] },
        { cap: "ask 2", parts: [["verb", ""], ["得", "m"], ["adjective", ""], ["不", "f"], ["adjective", ""]] },
        { cap: "ask 3", parts: [["verb", ""], ["得", "m"], ["怎么样", "f"]] }
      ],
      rule: "Put <span class=\"han\">得</span> right after a verb to describe how someone does something. <span class=\"han\">他跑得快</span> means “He runs fast.”",
      note: "To say “He doesn’t run fast,” use <span class=\"han\">他跑得不快</span>. Ask a yes-or-no question with <span class=\"han\">跑得快吗？</span> or <span class=\"han\">跑得快不快？</span>. To ask for a description, use <span class=\"han\">跑得怎么样？</span>.",
      steps: [
        ["Put 得 after the verb", "<span class=\"han\">他跑得快</span> means “He runs fast.” <span class=\"han\">快</span> describes how he runs."],
        ["Put 不 before the description", "<span class=\"han\">他跑得不快</span> means “He doesn’t run fast.”"],
        ["Ask how he runs", "Use <span class=\"han\">跑得快吗？</span> or <span class=\"han\">跑得快不快？</span> to ask if he runs fast. Use <span class=\"han\">跑得怎么样？</span> to ask how he runs."]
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
      id: "zhuang2", zh: "状态补语（2）", en: "Where 得 goes when the verb has an object", short: "游泳游得 · 篮球打得", vis: "zhuang2",
      formulas: [
        { cap: "repeat the verb", parts: [["subject", ""], ["verb + object", ""], ["verb again", "f"], ["得", "m"], ["adjective phrase", ""]] },
        { cap: "object first", parts: [["subject", ""], ["object", "p"], ["verb", ""], ["得", "m"], ["adjective phrase", ""]] }
      ],
      rule: "<span class=\"han\">得</span> follows the verb directly. In <span class=\"han\">他打篮球打得很好</span>, the first <span class=\"han\">打</span> introduces basketball, and the second <span class=\"han\">打</span> takes <span class=\"han\">得很好</span>.",
      note: "You can also put the object before the verb: <span class=\"han\">他篮球打得很好</span>. In the repeated form of a verb–object word like <span class=\"han\">游泳</span>, repeat only the verb part: <span class=\"han\">游泳游得快</span>.",
      steps: [
        ["Find the object", "In <span class=\"han\">他打篮球</span>, <span class=\"han\">篮球</span> is the object. <span class=\"han\">得</span> needs to follow the verb."],
        ["Repeat the verb", "In <span class=\"han\">他打篮球打得很好</span>, the second <span class=\"han\">打</span> takes <span class=\"han\">得很好</span>."],
        ["Or put the object first", "<span class=\"han\">他篮球打得很好</span> also means “He plays basketball very well.”"],
        ["Repeat the verb part of 游泳", "In <span class=\"han\">游泳游得不快</span>, only <span class=\"han\">游</span> is repeated before <span class=\"han\">得</span>."]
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
      id: "bi1", zh: "比较句（1）", en: "比 to say “more … than”", short: "今天比昨天冷", vis: "bi1",
      formulas: [
        { cap: "compare", parts: [["A", "p"], ["比", "m"], ["B", "p"], ["adjective", "f"]] },
        { cap: "with a phrase", parts: [["A", ""], ["比", "m"], ["B", ""], ["adjectival phrase", "f"]] }
      ],
      rule: "Put <span class=\"han\">比</span> between the two things you are comparing and follow them with the quality you are comparing. <span class=\"han\">今天比昨天冷</span> means “Today is colder than yesterday.”",
      note: "You can compare whole activities. In <span class=\"han\">踢足球比打篮球有意思</span>, playing football and playing basketball are the two activities, and <span class=\"han\">有意思</span> means “interesting” or “fun.”",
      steps: [
        ["Start with the quality", "<span class=\"han\">今天冷</span> means “It’s cold today.”"],
        ["Add what you compare it with", "<span class=\"han\">今天比昨天冷</span> means “Today is colder than yesterday.”"],
        ["Compare two activities", "<span class=\"han\">踢足球比打篮球有意思</span> means “Playing football is more fun than playing basketball.”"],
        ["Compare two things you can point to", "<span class=\"han\">左边的比右边的好看</span> means “The one on the left looks nicer than the one on the right.”"]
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
      id: "bi2", zh: "比较句（2）", en: "更 and 还 for “even more” in comparisons", short: "比……更 / 还……", vis: "bi2",
      formulas: [
        { cap: "even more", parts: [["A", ""], ["比", "m"], ["B", ""], ["更 / 还", "f"], ["adjective", ""]] },
        { cap: "not allowed", parts: [["A", ""], ["比", "m"], ["B", ""], ["很 / 非常", "f"], ["adjective", ""]] }
      ],
      rule: "<span class=\"han\">今天比昨天热</span> already means “Today is hotter than yesterday.” Put <span class=\"han\">更</span> or <span class=\"han\">还</span> before <span class=\"han\">热</span> to emphasise that today is even hotter.",
      note: "In this comparison pattern, use <span class=\"han\">更</span> or <span class=\"han\">还</span> before the adjective. <span class=\"han\">很</span> and <span class=\"han\">非常</span> describe degree without making this kind of comparison: <span class=\"han\">今天很热</span> means “It’s very hot today.”",
      steps: [
        ["Start with a comparison", "<span class=\"han\">今天比昨天热</span> means “Today is hotter than yesterday.”"],
        ["Use 很 for a plain description", "<span class=\"han\">今天很热</span> means “It’s very hot today.” For the comparison, say <span class=\"han\">今天比昨天热</span>."],
        ["Emphasise the comparison", "<span class=\"han\">今天比昨天更热</span> and <span class=\"han\">今天比昨天还热</span> both mean “Today is even hotter than yesterday.”"],
        ["Use a strong comparison point", "In <span class=\"han\">牛奶很好喝，奶茶比牛奶还好喝</span>, milk tastes good and milk tea tastes even better."]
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
          why: `To say “even better,” put <b class="han">更</b> before <span class="han">好喝</span>: <span class="han">绿茶比红茶<b>更</b>好喝</span>.` },
        { t: "order", ctx: [["A", "今天晚上真冷啊！"], ["B", "＿＿，你明天早上起床后多穿点儿。"]], parts: ["今天|jīntiān", "比|bǐ", "昨天|zuótiān", "还|hái", "冷|lěng"],
          en: "A: It's so cold tonight! · B: It's even colder than yesterday. Wear more when you get up tomorrow morning.",
          why: `A 比 B + <b class="han">还</b> + adjective: <span class="han">今天比昨天还冷</span>.` },
        { t: "pick", ctx: [["A", "妈妈，您的床＿＿。"], ["B", "你觉得我的床更舒服，那你就在这儿睡吧。"]], opts: ["比我的更舒服", "比我的很舒服", "更比我的舒服", "比我的非常舒服"],
          en: "A: Mum, your bed is even more comfortable than mine. · B: You think my bed is more comfortable? Then sleep here.",
          why: `<b class="han">更</b> goes right before the adjective, after <span class="han">比</span> + B: <span class="han">比我的更舒服</span>.` },
        { t: "order", ctx: [["A", "哪个电影好看？"], ["B", "我看网上说＿＿。"]], parts: ["这个电影|zhège diànyǐng", "比|bǐ", "那个|nàge", "更|gèng", "有意思|yǒu yìsi"],
          en: "A: Which film is good? · B: I saw online that this one is even more interesting than that one.",
          why: `<span class="han">更</span> sits between B and the adjective: <span class="han">这个电影比那个更有意思</span>.` },
        { t: "pick", say: "Which sentence puts 还 directly before the description to mean ‘even better’?", ctx: [], opts: ["我觉得奶茶比牛奶还好喝。", "我觉得奶茶比牛奶很好喝。", "我觉得奶茶比牛奶非常好喝。", "我觉得奶茶还比牛奶好喝。"],
          en: "I think milk tea tastes even better than milk.",
          why: `<span class="han">很</span> and <span class="han">非常</span> do not fit before the adjective in this comparison. <b class="han">还</b> before <span class="han">好喝</span> means “even better.”` },
        { t: "pick", ctx: [["A", "北京的冬天很冷。"], ["B", "我们那儿的冬天＿＿。"]], opts: ["比北京还冷", "比北京很冷", "比北京非常冷", "比北京冷还"],
          en: "A: Winters in Beijing are very cold. · B: Winters where we live are even colder than Beijing.",
          why: `Beijing is already cold, so ours is <span class="han">比北京<b>还</b>冷</span> (even colder).` },
        { t: "order", ctx: [["A", "你高吗？"], ["B", "我很高，＿＿。"]], parts: ["哥哥|gēge", "比|bǐ", "我|wǒ", "更|gèng", "高|gāo"],
          en: "A: Are you tall? · B: I'm tall, but my older brother is even taller.",
          why: `<span class="han">我很高</span> sets the base, then <span class="han">哥哥比我更高</span> goes one step further.` }
      ]
    },
    {
      id: "suiran", zh: "转折复句“虽然……，但是……”", en: "虽然……但是…… to link contrasting ideas", short: "虽然……但是……", vis: "suiran",
      formulas: [
        { cap: "as a pair", parts: [["虽然", "m"], ["one side", "f"], ["但是", "m"], ["the other side", "p"]] },
        { cap: "just 但是", parts: [["one side", "f"], ["但是", "m"], ["the other side", "p"]] },
        { cap: "just 虽然", parts: [["虽然", "m"], ["one side", "f"], ["the other side", "p"]] }
      ],
      rule: "Use <span class=\"han\">虽然</span> to introduce a fact and <span class=\"han\">但是</span> to show what happens despite it. <span class=\"han\">虽然你忘了，但是我记得</span> means “Although you forgot, I remember.”",
      note: "Chinese can use both words together. You can also keep just <span class=\"han\">虽然</span> or just <span class=\"han\">但是</span> when the relationship is clear. <span class=\"han\">外边下雪了，但是不太冷</span> means “It’s snowing outside, but it isn’t too cold.”",
      steps: [
        ["Start with two facts", "<span class=\"han\">你忘了，我记得。</span> means “You forgot. I remember.”"],
        ["Join them with 虽然 and 但是", "<span class=\"han\">虽然你忘了，但是我记得。</span> means “Although you forgot, I remember.”"],
        ["Use 但是 on its own", "<span class=\"han\">外边下雪了，但是不太冷。</span> means “It’s snowing outside, but it isn’t too cold.”"],
        ["Use 虽然 without 但是", "<span class=\"han\">虽然觉得有点儿累，我还是走回家了。</span> means “Although I felt a bit tired, I still walked home.”"]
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
      id: "meiyou", zh: "比较句（3）“没有”", en: "没有 for “not as … as”", short: "没有 · 那么", vis: "meiyou",
      formulas: [
        { cap: "not as … as", parts: [["A", ""], ["没有", "m"], ["B", ""], ["adjective", "f"]] },
        { cap: "stress B", parts: [["A", ""], ["没有", "m"], ["B", ""], ["这么 / 那么", "f"], ["adjective", ""]] },
        { cap: "ask", parts: [["A", ""], ["有", "m"], ["B", ""], ["adjective", ""], ["吗", "f"]] }
      ],
      rule: "Use <span class=\"han\">A 没有 B</span> followed by the quality to say A falls short of B in that quality. <span class=\"han\">昨天没有今天冷</span> means “Yesterday wasn’t as cold as today.”",
      note: "You can add <span class=\"han\">这么</span> or <span class=\"han\">那么</span> before the adjective to point to B’s degree. To ask whether two people are equally tall, you can say <span class=\"han\">妹妹有姐姐高吗？</span>.",
      steps: [
        ["Say “not as cold”", "<span class=\"han\">昨天没有今天冷。</span> means “Yesterday wasn’t as cold as today.”"],
        ["Point to the degree", "In <span class=\"han\">昨天没有今天这么冷</span>, <span class=\"han\">这么冷</span> means “this cold.” In <span class=\"han\">儿子的个子没有他那么高</span>, <span class=\"han\">那么高</span> means “that tall.”"],
        ["Ask whether the degree is the same", "<span class=\"han\">妹妹有姐姐高吗？</span> means “Is the younger sister as tall as her older sister?”"]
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
          why: "Use <b class=\"han\">有</b> to ask whether today is as hot as yesterday: <span class=\"han\">今天有昨天那么热吗？</span>" },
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
      id: "li", zh: "动词“离”", en: "离 for distance in space or time", short: "离 · 远 · 近", vis: "li",
      formulas: [
        { cap: "distance", parts: [["A", ""], ["离", "m"], ["B", ""], ["how far", "f"]] },
        { cap: "time left", parts: [["现在", ""], ["离", "m"], ["event", ""], ["还有 + time", "f"]] }
      ],
      rule: "Use <span class=\"han\">离</span> to say how far something is from a reference point. <span class=\"han\">学校离医院不远</span> means “The school isn’t far from the hospital.”",
      note: "Put the reference point right after <span class=\"han\">离</span> and give the distance next. The same order works for time: <span class=\"han\">现在离我的生日还有三天</span> means “There are three days until my birthday.”",
      steps: [
        ["Find the reference point", "In <span class=\"han\">咖啡店离这儿有点儿远</span>, <span class=\"han\">这儿</span> is the place you measure from."],
        ["Say how far away it is", "<span class=\"han\">学校离医院不远</span> means “The school isn’t far from the hospital.”"],
        ["Measure time the same way", "<span class=\"han\">现在离我的生日还有三天</span> means “There are three days until my birthday.”"]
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
      id: "shiliang", zh: "时量补语（1）", en: "Saying how long an action lasts", short: "学了两年 · 等了一个小时", vis: "shiliang",
      formulas: [
        { cap: "how long", parts: [["subject", ""], ["verb", ""], ["（了）", "m"], ["duration", "f"]] },
        { cap: "thing object", parts: [["subject", ""], ["verb", ""], ["了", "m"], ["time", "f"], ["object", "p"]] },
        { cap: "pronoun / name", parts: [["subject", ""], ["verb", ""], ["了", "m"], ["pronoun / name", "p"], ["time", "f"]] },
        { cap: "repeat verb", parts: [["subject", ""], ["verb + object", "p"], ["verb", ""], ["了", "m"], ["time", "f"]] },
        { cap: "up to now", parts: [["verb", ""], ["了", "m"], ["time", "f"], ["了", "m"]] }
      ],
      rule: "Put a length of time after the verb to say how long an action lasts. <span class=\"han\">休息十分钟</span> means “rest for ten minutes.” <span class=\"han\">他们学了两年</span> means “They studied for two years.”",
      note: "With an object, compare <span class=\"han\">看了一个晚上电视</span>, <span class=\"han\">等了她一个小时</span> and <span class=\"han\">学中文学了两年</span>. The last pattern repeats the verb. With a verb–object word, you can also split it, as in <span class=\"han\">打了一下午球</span>. With a final <span class=\"han\">了</span>, the duration reaches up to the present and the action may still be going on.",
      steps: [
        ["Give the length of time", "<span class=\"han\">他们学了两年。</span> means “They studied for two years.”"],
        ["Place the object", "Compare <span class=\"han\">看了一个晚上电视</span> with <span class=\"han\">等了她一个小时</span>. The pronoun <span class=\"han\">她</span> goes before the duration."],
        ["Try repeating the verb", "In <span class=\"han\">学中文学了两年</span> and <span class=\"han\">游泳游了一个下午</span>, the repeated verb introduces the duration."],
        ["Bring the duration up to now", "In <span class=\"han\">陈天中跑步跑了两个小时了</span>, final <span class=\"han\">了</span> brings the two hours up to now. In this example he is likely still running."]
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
          why: "<span class=\"han\">了</span> after the verb and another <span class=\"han\">了</span> at the end brings the duration up to now. <span class=\"han\">我都找了一天了</span>." },
        { t: "order", ctx: [["A", "他学中文学了多长时间？"], ["B", "＿＿。"]], parts: ["他|tā", "学中文|xué Zhōngwén", "学|xué", "了|le", "两年|liǎng nián"],
          en: "A: How long has he studied Chinese? · B: He studied Chinese for two years.",
          why: "Repeat the verb: <span class=\"han\">学中文学了两年</span>." },
        { t: "order", ctx: [["A", "他来晚了，你等了多长时间？"], ["B", "＿＿。"]], parts: ["我|wǒ", "等|děng", "了|le", "他|tā", "半个小时|bàn ge xiǎoshí"],
          en: "A: He was late. How long did you wait? · B: I waited for him for half an hour.",
          why: "A pronoun goes <b>before</b> the time: <span class=\"han\">等了他半个小时</span>." },
        { t: "pick", ctx: [["A", "安妮昨天做什么了？"], ["B", "她游泳＿＿一个下午。"]], opts: ["游了", "游泳了", "了游"],
          en: "A: What did Annie do yesterday? · B: She swam for a whole afternoon.",
          why: "In this version, repeat the verb part of the verb–object word: <span class=\"han\">游泳<b>游了</b>一个下午</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我们休息十分钟。", "我们十分钟休息。", "我们休息在十分钟。"],
          en: "We'll rest for ten minutes.",
          why: "The time goes after the verb: <span class=\"han\">休息十分钟</span>." }
      ]
    }
  ]
},
{
  n: 10, zh: "就要考试了", py: "Jiù yào kǎoshì le", en: "The exam is coming",
  points: [
    {
      id: "zhuwei", zh: "主谓谓语句", en: "Starting with a topic, then saying something about it", short: "弟弟手很小 · 这件事他知道", vis: "zhuwei",
      formulas: [
        { cap: "basic structure", parts: [["topic", "p"], ["comment", "f"]] },
        { cap: "describe something about the topic", parts: [["topic", "p"], ["part or aspect", "f"], ["description", ""]] },
        { cap: "say what someone knows about the topic", parts: [["topic", "p"], ["someone", "f"], ["verb", ""]] }
      ],
      rule: "Put what you are talking about first, then say something about it. In <span class=\"han\">弟弟手很小</span>, <span class=\"han\">弟弟</span> is the topic and <span class=\"han\">手很小</span> tells us that his hands are small.",
      note: "The comment can have its own subject. In <span class=\"han\">我的书包你看见了吗？</span>, <span class=\"han\">我的书包</span> is the topic, and <span class=\"han\">你</span> is the subject of <span class=\"han\">看见</span>.",
      steps: [
        ["Start with the topic", "In <span class=\"han\">弟弟手很小</span>, <span class=\"han\">弟弟</span> tells you who we’re talking about. <span class=\"han\">手很小</span> says his hands are small."],
        ["Describe something related to the topic", "In <span class=\"han\">刘明工作很忙</span>, the comment <span class=\"han\">工作很忙</span> says Liu Ming is busy at work."],
        ["Put what you know first", "In <span class=\"han\">这件事他知道</span>, <span class=\"han\">这件事</span> is what he knows about. <span class=\"han\">他知道</span> is the comment."],
        ["Use a topic in a question", "In <span class=\"han\">我的书包你看见了吗？</span>, the schoolbag is the topic and the question is whether you saw it."]
      ],
      examples: [
        { zh: "我的书包|wǒ de shūbāo|p · 你|nǐ|f · 看见|kànjiàn · 了|le · 吗|ma · ？", en: "Have you seen my schoolbag?", tag: "related · question" },
        { zh: "弟弟|dìdi|p · 手|shǒu|f · 很|hěn · 小|xiǎo · 。", en: "My younger brother has small hands.", tag: "a part of it" },
        { zh: "这件事|zhè jiàn shì|p · 他|tā|f · 知道|zhīdào · 。", en: "He knows about this.", tag: "related" },
        { zh: "刘明|Liú Míng|p · 工作|gōngzuò|f · 很|hěn · 忙|máng · 。", en: "Liu Ming is very busy at work.", tag: "a part of it" },
        { zh: "这个电影|zhège diànyǐng|p · 我|wǒ|f · 看|kàn · 过|guo · ， · 很|hěn · 好看|hǎokàn · 。", en: "I've seen this film. It's very good.", tag: "related" },
        { zh: "陈天中|Chén Tiānzhōng|p · 学习|xuéxí|f · 很|hěn · 好|hǎo · 。", en: "Chen Tianzhong does very well in his studies.", tag: "a part of it" },
        { zh: "我妈妈|wǒ māma|p · 身体|shēntǐ|f · 很|hěn · 好|hǎo · 。", en: "My mum is in good health.", tag: "a part of it" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "刘明工作忙吗？"], ["B", "＿＿。"]], opts: ["他工作很忙", "他很工作忙", "他工作忙很"],
          en: "A: Is Liu Ming busy at work? · B: He's very busy at work.",
          why: "<span class=\"han\">他</span> is the topic. The comment <span class=\"han\">工作很忙</span> says he is busy at work." },
        { t: "pick", ctx: [["A", "你知道哪个电影好看吗？"], ["B", "这个电影＿＿，很好看。"]], opts: ["我看过", "看过我", "我过看"],
          en: "A: Do you know which film is good? · B: I've seen this film. It's very good.",
          why: "<span class=\"han\">这个电影</span> is the topic. In the comment <span class=\"han\">我看过</span>, <span class=\"han\">我</span> is the subject and the film is what I saw." },
        { t: "order", ctx: [["A", "陈天中学习怎么样？"], ["B", "＿＿。"]], parts: ["他|tā", "学习|xuéxí", "很|hěn", "好|hǎo"],
          en: "A: How is Chen Tianzhong doing in his studies? · B: He does very well in his studies.",
          why: "<span class=\"han\">他</span> + <span class=\"han\">学习很好</span>: his studies are a part of him, described by <span class=\"han\">很好</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["弟弟手很小。", "弟弟很手小。", "弟弟手小很。"],
          en: "My younger brother has small hands.",
          why: "<span class=\"han\">弟弟</span> is the topic. The comment <span class=\"han\">手很小</span> says his hands are small." },
        { t: "order", ctx: [["A", "＿＿？"], ["B", "看见了，在桌子上。"]], parts: ["我的书包|wǒ de shūbāo", "你|nǐ", "看见|kànjiàn", "了|le", "吗|ma"],
          en: "A: Have you seen my schoolbag? · B: Yes, it's on the table.",
          why: "The bag comes first as the topic. The comment <span class=\"han\">你看见了吗</span> asks whether you saw it." },
        { t: "pick", ctx: [["A", "这件事谁知道？"], ["B", "这件事＿＿知道。"]], opts: ["他", "很", "的"],
          en: "A: Who knows about this? · B: He knows about this.",
          why: "<span class=\"han\">这件事</span> is the topic. The comment <span class=\"han\">他知道</span> tells you who knows about it." },
        { t: "pick", ctx: [["A", "你妈妈身体好吗？"], ["B", "＿＿。"]], opts: ["她身体很好", "她很身体好", "身体她很好"],
          en: "A: Is your mum in good health? · B: She's in very good health.",
          why: "<span class=\"han\">她</span> + <span class=\"han\">身体很好</span>: <span class=\"han\">身体</span> is a part of her." }
      ]
    },
    {
      id: "xuanze", zh: "选择问句", en: "还是 to ask “A or B?”", short: "A还是B · 是A还是B", vis: "xuanze",
      formulas: [
        { cap: "basic structure", parts: [["（是）", ""], ["A", "f"], ["还是", "m"], ["B", "f"]] },
        { cap: "more choices", parts: [["A", "f"], ["、B", "f"], ["还是", "m"], ["C", "f"]] }
      ],
      rule: "Put <span class=\"han\">还是</span> between options when you ask someone to choose. <span class=\"han\">你喝茶还是咖啡？</span> means “Would you like tea or coffee?”",
      note: "You can put <span class=\"han\">是</span> before the first option. With three or more options, list the earlier ones with <span class=\"han\">、</span> and put <span class=\"han\">还是</span> before the last one.",
      steps: [
        ["Put 还是 between choices", "<span class=\"han\">今天还是明天？</span> means “Today or tomorrow?”"],
        ["Put 是 before the first choice", "<span class=\"han\">是今天还是明天？</span> asks the same question with <span class=\"han\">是</span> up front."],
        ["Give more than two options", "In <span class=\"han\">打篮球、踢足球还是游泳？</span>, <span class=\"han\">还是</span> introduces the last choice."],
        ["Pick one in the answer", "Answer <span class=\"han\">你吃饺子还是包子？</span> with <span class=\"han\">饺子</span> if you want dumplings."]
      ],
      examples: [
        { zh: "妈妈|māma · ， · 是|shì|m · 您|nín|f · 准备|zhǔnbèi · 考试|kǎoshì · 还是|háishi|m · 我|wǒ|f · 准备|zhǔnbèi · 考试|kǎoshì · ？", en: "Mum, is it you preparing for the exam, or me?", tag: "是 A 还是 B" },
        { zh: "你|nǐ · 更|gèng · 喜欢|xǐhuan · 打篮球|dǎ lánqiú|f · 、 · 踢足球|tī zúqiú|f · 还是|háishi|m · 游泳|yóuyǒng|f · ？", en: "Which do you like more: basketball, football or swimming?", tag: "three choices" },
        { zh: "我们|wǒmen · 什么时候|shénme shíhou · 去|qù · 看|kàn · 电影|diànyǐng · ？ · 今天|jīntiān|f · 还是|háishi|m · 明天|míngtiān|f · ？", en: "When shall we go to see a film? Today or tomorrow?", tag: "A 还是 B" },
        { zh: "你|nǐ · 吃|chī · 饺子|jiǎozi|f · 还是|háishi|m · 包子|bāozi|f · ？", en: "Will you have dumplings or baozi?", tag: "A 还是 B" },
        { zh: "你|nǐ · 想|xiǎng · 坐公交车|zuò gōngjiāochē|f · 还是|háishi|m · 打车|dǎchē|f · ？", en: "Do you want to take the bus or a taxi?", tag: "A 还是 B" },
        { zh: "你|nǐ · 喝|hē · 茶|chá|f · 、 · 咖啡|kāfēi|f · 还是|háishi|m · 奶茶|nǎichá|f · ？", en: "Will you have tea, coffee or milk tea?", tag: "three choices" },
        { zh: "你|nǐ · 是|shì|m · 今天|jīntiān|f · 走|zǒu · 还是|háishi|m · 明天|míngtiān|f · 走|zǒu · ？", en: "Are you leaving today or tomorrow?", tag: "是 A 还是 B" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你吃＿＿？"], ["B", "饺子，我觉得饺子比包子更好吃。"]], opts: ["饺子还是包子", "饺子和包子", "还是饺子包子"],
          en: "A: Will you have dumplings or baozi? · B: Dumplings. I think dumplings taste better than baozi.",
          why: "B picks one, so A offered a choice: <span class=\"han\">饺子<b>还是</b>包子</span>. <span class=\"han\">和</span> means “and”, so it doesn't ask for a choice." },
        { t: "order", ctx: [["A", "你想＿＿？"], ["B", "打车吧，坐公交车没有打车快。"]], parts: ["坐公交车|zuò gōngjiāochē", "还是|háishi", "打车|dǎchē"],
          en: "A: Do you want to take the bus or a taxi? · B: A taxi. The bus isn't as fast as a taxi.",
          why: "<span class=\"han\">还是</span> goes between the two choices: <span class=\"han\">坐公交车还是打车</span>." },
        { t: "pick", ctx: [["A", "你喝＿＿？"], ["B", "奶茶吧，我觉得奶茶比茶和咖啡好喝。"]], opts: ["茶、咖啡还是奶茶", "茶还是、咖啡、奶茶", "还是茶、咖啡、奶茶"],
          en: "A: Will you have tea, coffee or milk tea? · B: Milk tea. I think it tastes better than tea and coffee.",
          why: "With three choices, list them with <span class=\"han\">、</span> and put <span class=\"han\">还是</span> before the last one." },
        { t: "pick", ctx: [["A", "我们什么时候去看电影？＿＿？"], ["B", "明天吧，今天我很忙。"]], opts: ["今天还是明天", "今天明天还是", "还是今天明天"],
          en: "A: When shall we go to see a film? Today or tomorrow? · B: Tomorrow. I'm busy today.",
          why: "A <span class=\"han\">还是</span> B: <span class=\"han\">今天还是明天</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["你是今天走还是明天走？", "你还是今天走是明天走？", "你是今天走明天走还是？"],
          en: "Are you leaving today or tomorrow?",
          why: "<span class=\"han\">是</span> goes before A and <span class=\"han\">还是</span> before B: <span class=\"han\">是今天走还是明天走</span>." },
        { t: "order", ctx: [["A", "你更喜欢打篮球、＿＿？"], ["B", "游泳，夏天游泳很舒服。"]], parts: ["踢足球|tī zúqiú", "还是|háishi", "游泳|yóuyǒng"],
          en: "A: Which do you like more: basketball, football or swimming? · B: Swimming. Swimming is lovely in summer.",
          why: "<span class=\"han\">还是</span> comes before the last choice: <span class=\"han\">打篮球、踢足球还是游泳</span>." },
        { t: "pick", ctx: [["A", "妈妈，是您准备考试＿＿我准备考试？"], ["B", "当然是你，快去看书吧。"]], opts: ["还是", "和", "是"],
          en: "A: Mum, is it you preparing for the exam, or me? · B: You, of course. Go and study.",
          why: "<span class=\"han\">（是）A还是B</span>: <span class=\"han\">是您准备考试<b>还是</b>我准备考试</span>." }
      ]
    },
    {
      id: "jiuyao", zh: "固定格式“要/快/快要/就要……了”", en: "Saying something is about to happen", short: "快……了 · 快要……了 · 就要……了", vis: "jiuyao",
      formulas: [
        { cap: "about to happen", parts: [["要 / 快 / 快要", "m"], ["action", "f"], ["了", "m"]] },
        { cap: "with a time word", parts: [["time", "p"], ["就要", "m"], ["action", "f"], ["了", "m"]] }
      ],
      rule: "Put <span class=\"han\">要</span>, <span class=\"han\">快</span>, <span class=\"han\">快要</span> or <span class=\"han\">就要</span> before an action and <span class=\"han\">了</span> at the end to say it is coming up. <span class=\"han\">火车快开了</span> means “The train is about to leave.”",
      note: "When you mention a specific time, <span class=\"han\">就要……了</span> is a natural choice. <span class=\"han\">我们下星期就要考试了</span> means “Our exam is coming up next week.”",
      steps: [
        ["Use 快……了", "<span class=\"han\">火车快开了。</span> means “The train is about to leave.”"],
        ["Try 快要……了", "<span class=\"han\">饭菜快要做好了。</span> means “The food is nearly ready.”"],
        ["Try 要……了", "<span class=\"han\">要下雨了。</span> means “It’s about to rain.”"],
        ["Name a time with 就要……了", "<span class=\"han\">我们下星期就要考试了。</span> means “Our exam is coming up next week.”"]
      ],
      examples: [
        { zh: "饭菜|fàncài · 快要|kuài yào|m · 做好|zuòhǎo|f · 了|le|m · 。", en: "The food is nearly ready.", tag: "快要……了" },
        { zh: "火车|huǒchē · 快|kuài|m · 开|kāi|f · 了|le|m · 。", en: "The train is about to leave.", tag: "快……了" },
        { zh: "我们|wǒmen · 下星期|xià xīngqī|p · 就要|jiù yào|m · 考试|kǎoshì|f · 了|le|m · 。", en: "We have the exam next week.", tag: "time word · 就要" },
        { zh: "要|yào|m · 下雨|xià yǔ|f · 了|le|m · ， · 我们|wǒmen · 回家|huí jiā · 吧|ba · 。", en: "It's going to rain. Let's go home.", tag: "要……了" },
        { zh: "快要|kuài yào|m · 上课|shàngkè|f · 了|le|m · ， · 陈天中|Chén Tiānzhōng · 怎么|zěnme · 还|hái · 没|méi · 来|lái · ？", en: "Class is about to start. Why hasn't Chen Tianzhong come yet?", tag: "快要……了" },
        { zh: "饭|fàn · 快|kuài|m · 好|hǎo|f · 了|le|m · ， · 你|nǐ · 别|bié · 出去|chūqù · 吃|chī · 了|le · 。", en: "The meal is almost ready, so don't go out to eat.", tag: "快……了" },
        { zh: "我|wǒ · 明天|míngtiān|p · 就要|jiù yào|m · 回国|huí guó|f · 了|le|m · 。", en: "I'm going back to my country tomorrow.", tag: "time word · 就要" },
        { zh: "还有|háiyǒu · 三天|sān tiān|p · 就要|jiù yào|m · 过生日|guò shēngrì|f · 了|le|m · 。", en: "It's his birthday in three days.", tag: "time · 就要" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "＿＿，你别出去吃了。"], ["B", "那不好，小王还在饭馆等我呢。"]], opts: ["饭快要做好了", "饭快要做好", "饭做好快要了"],
          en: "A: The meal is nearly ready, so don't go out to eat. · B: That's not good, Xiao Wang is still waiting for me at the restaurant.",
          why: "<span class=\"han\">快要</span> goes before the action and <span class=\"han\">了</span> closes it: <span class=\"han\">饭<b>快要</b>做好<b>了</b></span>." },
        { t: "pick", ctx: [["A", "＿＿，陈天中怎么还没来？"], ["B", "他说今天不舒服，不来上课了。"]], opts: ["快要上课了", "快要上课", "上课快要了"],
          en: "A: Class is about to start. Why hasn't Chen Tianzhong come yet? · B: He said he isn't feeling well today and won't come to class.",
          why: "About to happen: <span class=\"han\"><b>快要</b>上课<b>了</b></span>. Without the final <span class=\"han\">了</span> it isn't the pattern." },
        { t: "pick", ctx: [["A", "儿子10号过生日，今天都7号了。"], ["B", "是啊，还有三天＿＿过生日了。"]], opts: ["就要", "快", "快要"],
          en: "A: Our son's birthday is on the 10th, and it's already the 7th. · B: Yes, it's his birthday in three days.",
          why: "There's a time phrase, <span class=\"han\">还有三天</span>, so the pattern is <b class=\"han\">就要……了</b>." },
        { t: "order", ctx: [["A", "你们什么时候考试？"], ["B", "＿＿。"]], parts: ["我们|wǒmen", "下星期|xià xīngqī", "就要|jiù yào", "考试|kǎoshì", "了|le"],
          en: "A: When is your exam? · B: We have the exam next week.",
          why: "Time word first, then <span class=\"han\">就要</span> + action + <span class=\"han\">了</span>: <span class=\"han\">我们下星期就要考试了</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我们下星期就要考试了。", "我们下星期快考试了。", "我们下星期就要考试。"],
          en: "We have the exam next week.",
          why: "With a time word like <span class=\"han\">下星期</span>, use <span class=\"han\">就要</span>, and end with <span class=\"han\">了</span>." },
        { t: "order", ctx: [["A", "快走吧，＿＿。"], ["B", "好，我来了。"]], parts: ["火车|huǒchē", "快|kuài", "开|kāi", "了|le"],
          en: "A: Hurry up, the train is about to leave. · B: OK, I'm coming.",
          why: "<span class=\"han\">快</span> before the action, <span class=\"han\">了</span> at the end: <span class=\"han\">火车快开了</span>." },
        { t: "pick", ctx: [["A", "＿＿下雨了，我们回家吧。"], ["B", "好，走吧。"]], opts: ["要", "在", "很"],
          en: "A: It's going to rain, let's go home. · B: OK, let's go.",
          why: "<b class=\"han\">要……了</b> says it is about to happen: <span class=\"han\">要下雨了</span>." },
        { t: "pick", ctx: [["A", "你什么时候回国？"], ["B", "我明天＿＿回国了。"]], opts: ["就要", "快要", "快"],
          en: "A: When are you going back to your country? · B: I'm going back tomorrow.",
          why: "<span class=\"han\">明天</span> is a time word, so use <span class=\"han\">就要</span>: <span class=\"han\">我明天就要回国了</span>." }
      ]
    }
  ]
},
{
  n: 11, zh: "我最喜欢吃中国菜", py: "Wǒ zuì xǐhuan chī Zhōngguó cài", en: "I like Chinese food the most",
  points: [
    {
      id: "zhe1", zh: "动态助词“着”（1）", en: "着 to describe a continuing state", short: "坐着 · 门开着 · 没开着", vis: "zhe1",
      formulas: [
        { cap: "keeps going", parts: [["subject", ""], ["verb", "f"], ["着", "m"]] },
        { cap: "negative", parts: [["subject", ""], ["没（有）", "m"], ["verb", "f"], ["着", "m"]] }
      ],
      rule: "Put <span class=\"han\">着</span> after a verb to describe a state that continues. <span class=\"han\">门开着</span> means “The door is open.” <span class=\"han\">他坐着</span> means “He’s sitting.”",
      note: "To make this pattern negative, put <span class=\"han\">没（有）</span> before the verb and keep <span class=\"han\">着</span>. At the end, <span class=\"han\">呢</span> can draw attention to what is happening now: <span class=\"han\">我拿着呢</span> means “I’m holding it.”",
      steps: [
        ["Describe a position", "<span class=\"han\">那你在这儿坐着。</span> means “Then stay here and sit.” <span class=\"han\">着</span> shows that the sitting continues."],
        ["Describe a state", "<span class=\"han\">教室的门开着。</span> means “The classroom door is open.”"],
        ["Make it negative", "<span class=\"han\">教室的门没开着。</span> means “The classroom door isn’t open.”"]
      ],
      examples: [
        { zh: "那|nà · 你|nǐ · 在这儿|zài zhèr · 坐|zuò|f · 着|zhe|m · 。", en: "Then you sit here.", tag: "action keeps going" },
        { zh: "教室的门|jiàoshì de mén · 开|kāi|f · 着|zhe|m · 。", en: "The classroom door is open.", tag: "state stays" },
        { zh: "教室的门|jiàoshì de mén · 没|méi|m · 开|kāi|f · 着|zhe|m · 。", en: "The classroom door isn't open.", tag: "negative" },
        { zh: "别找了|bié zhǎo le · ， · 我|wǒ · 拿|ná|f · 着|zhe|m · 呢|ne · 。", en: "Stop looking, I've got it (in my hand).", tag: "with 呢" },
        { zh: "小雪|Xiǎoxuě · 在她的房间|zài tā de fángjiān · 坐|zuò|f · 着|zhe|m · 呢|ne · 。", en: "Xiaoxue is sitting in her room.", tag: "with 呢" },
        { zh: "房间的门|fángjiān de mén · 开|kāi|f · 着|zhe|m · ， · 但是|dànshì · 刘爷爷|Liú yéye · 没在里边|méi zài lǐbian · 。", en: "The door of the room is open, but Grandpa Liu isn't inside.", tag: "state stays" },
        { zh: "窗户|chuānghu · 没有|méiyǒu|m · 开|kāi|f · 着|zhe|m · 。", en: "The window isn't open.", tag: "negative" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你看见我的手机了吗？"], ["B", "别找了，我＿＿呢。"]], opts: ["拿着", "着拿", "没拿着"],
          en: "A: Have you seen my phone? · B: Stop looking, I've got it.",
          why: "<b class=\"han\">着</b> goes right after the verb: <span class=\"han\">我拿着呢</span>, “I'm holding it”. <span class=\"han\">没拿着</span> would mean she doesn't have it." },
        { t: "pick", ctx: [["A", "小雪回来了吗？"], ["B", "回来了，在她的房间＿＿呢。"]], opts: ["坐着", "着坐", "没坐着"],
          en: "A: Is Xiaoxue back? · B: Yes, she's sitting in her room.",
          why: "Verb + <b class=\"han\">着</b>: <span class=\"han\">坐着</span>, she is sitting there and stays sitting." },
        { t: "pick", ctx: [["A", "房间的门＿＿，但是刘爷爷没在里边。"], ["B", "他出去了吧？我给他打个电话。"]], opts: ["开着", "着开", "没开着"],
          en: "A: The door of the room is open, but Grandpa Liu isn't inside. · B: Maybe he went out? I'll give him a call.",
          why: "<span class=\"han\">门开着</span>: the door is open and stays open. <span class=\"han\">但是</span> shows the contrast: open, but nobody inside." },
        { t: "pick", ctx: [["A", "教室的门开着吗？"], ["B", "没有，教室的门＿＿。"]], opts: ["没开着", "不开着", "开没着"],
          en: "A: Is the classroom door open? · B: No, the classroom door isn't open.",
          why: "The negative puts <b class=\"han\">没（有）</b> before the verb: <span class=\"han\">没开着</span>." },
        { t: "order", ctx: [["A", "我在哪儿等你？"], ["B", "＿＿。"]], parts: ["那|nà", "你|nǐ", "在这儿|zài zhèr", "坐|zuò", "着|zhe"],
          en: "A: Where should I wait for you? · B: Then you sit here.",
          why: "<span class=\"han\">着</span> comes right after the verb: <span class=\"han\">那你在这儿坐着</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["教室的门没开着。", "教室的门不开着。", "教室的门开着没。"],
          en: "The classroom door isn't open.",
          why: "<span class=\"han\">没</span> goes before the verb, and <span class=\"han\">着</span> stays after it." },
        { t: "order", ctx: [["A", "教室里有人吗？"], ["B", "有，＿＿。"]], parts: ["教室的门|jiàoshì de mén", "开|kāi", "着|zhe", "呢|ne"],
          en: "A: Is there anyone in the classroom? · B: Yes, the classroom door is open.",
          why: "Verb + <span class=\"han\">着</span>, and <span class=\"han\">呢</span> at the end: <span class=\"han\">教室的门开着呢</span>." }
      ]
    },
    {
      id: "zhe2", zh: "动态助词“着”（2）", en: "Using 着 with an object or in a question", short: "穿着白色的裤子 · 拿没拿着", vis: "zhe2",
      formulas: [
        { cap: "with an object", parts: [["subject", ""], ["verb", "f"], ["着", "m"], ["object", "p"]] },
        { cap: "ask", parts: [["… verb", ""], ["着", "m"], ["(object)", "p"], ["吗 / 没有", "f"]] },
        { cap: "ask: verb 没 verb", parts: [["verb", "f"], ["没", "m"], ["verb", "f"], ["着", "m"], ["(object)", "p"]] }
      ],
      rule: "When the verb has an object in this pattern, put it after <span class=\"han\">着</span>. <span class=\"han\">她穿着白色的裤子</span> means “She’s wearing white trousers.”",
      note: "You can ask a question by adding <span class=\"han\">吗</span> or <span class=\"han\">没有</span> at the end, or by using the repeated verb pattern <span class=\"han\">拿没拿着</span>. In a statement like <span class=\"han\">他没拿着咖啡</span>, <span class=\"han\">没</span> comes before the verb.",
      steps: [
        ["Put the object after 着", "In <span class=\"han\">她穿着白色的裤子</span>, the trousers come after <span class=\"han\">穿着</span>."],
        ["Put 没 before the verb", "<span class=\"han\">陈天中没拿着咖啡</span> means “Chen Tianzhong isn’t holding a coffee.”"],
        ["Ask with 吗", "<span class=\"han\">教室的门开着吗？</span> means “Is the classroom door open?”"],
        ["Ask with 没有", "<span class=\"han\">白家月坐着没有？</span> means “Is Bai Jiayue sitting?”"],
        ["Ask with verb + 没 + verb", "<span class=\"han\">她拿没拿着手机？</span> means “Is she holding her phone?” <span class=\"han\">着</span> follows the second <span class=\"han\">拿</span>."]
      ],
      examples: [
        { zh: "她|tā · 穿|chuān|f · 着|zhe|m · 白色的裤子|báisè de kùzi|p · 。", en: "She is wearing white trousers.", tag: "verb + 着 + object" },
        { zh: "现在|xiànzài · 路上|lùshang · 车多|chē duō · ， · 还|hái · 下|xià|f · 着|zhe|m · 雪|xuě|p · ， · 我|wǒ · 开慢一点儿|kāi màn yìdiǎnr · 。", en: "There are a lot of cars on the road now and it's still snowing, so I'll drive a bit slower.", tag: "verb + 着 + object" },
        { zh: "陈天中|Chén Tiānzhōng · 没|méi|m · 拿|ná|f · 着|zhe|m · 咖啡|kāfēi|p · 。", en: "Chen Tianzhong isn't holding a coffee.", tag: "negative" },
        { zh: "教室的门|jiàoshì de mén · 开|kāi|f · 着|zhe|m · 吗|ma|f · ？", en: "Is the classroom door open?", tag: "ask: 吗" },
        { zh: "白家月|Bái Jiāyuè · 坐|zuò|f · 着|zhe|m · 没有|méiyǒu|f · ？", en: "Is Bai Jiayue sitting down?", tag: "ask: 没有" },
        { zh: "她|tā · 拿|ná|f · 没|méi|m · 拿|ná|f · 着|zhe|m · 手机|shǒujī|p · ？", en: "Does she have her phone with her?", tag: "ask: verb 没 verb" },
        { zh: "外边|wàibian · 下|xià|f · 着|zhe|m · 雨|yǔ|p · ， · 你|nǐ · 别出去跑步了|bié chūqu pǎobù le · 。", en: "It's raining outside, so don't go out running.", tag: "verb + 着 + object" },
        { zh: "我|wǒ · 穿|chuān|f · 着|zhe|m · 红色的衣服|hóngsè de yīfu|p · 。", en: "I'm wearing red clothes.", tag: "verb + 着 + object" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "安妮，你看见我了吗？我＿＿。"], ["B", "看见了，你快过来吧。"]], opts: ["穿着红色的衣服", "穿红色的衣服着", "着穿红色的衣服"],
          en: "A: Annie, can you see me? I'm wearing red clothes. · B: I see you, come over here.",
          why: "The object goes after <b class=\"han\">着</b>: <span class=\"han\">穿着红色的衣服</span>." },
        { t: "pick", ctx: [["A", "外边＿＿，你别出去跑步了。"], ["B", "好吧，那就在家运动运动。"]], opts: ["下着雨", "雨着下", "下雨着"],
          en: "A: It's raining outside, so don't go out running. · B: All right, I'll just do some exercise at home.",
          why: "Verb + <b class=\"han\">着</b> + object: <span class=\"han\">下着雨</span>. <span class=\"han\">着</span> can't go after the object." },
        { t: "pick", ctx: [["A", "小明，电视＿＿？"], ["B", "没有，我们都没看电视。"]], opts: ["开着没有", "开没有着", "没有开着"],
          en: "A: Xiaoming, is the TV on? · B: No, none of us are watching TV.",
          why: "One way to ask is to add <b class=\"han\">没有</b> at the end: <span class=\"han\">电视开着没有？</span>" },
        { t: "pick", ctx: [["A", "她＿＿手机？"], ["B", "没拿着，她的手机在我这儿。"]], opts: ["拿没拿着", "拿着没拿", "没拿拿着"],
          en: "A: Does she have her phone with her? · B: No, her phone is here with me.",
          why: "Verb + <b class=\"han\">没</b> + verb + <b class=\"han\">着</b>: <span class=\"han\">她拿没拿着手机？</span>" },
        { t: "order", ctx: [["A", "哪个是你妹妹？"], ["B", "＿＿。"]], parts: ["她|tā", "穿|chuān", "着|zhe", "白色的裤子|báisè de kùzi"],
          en: "A: Which one is your younger sister? · B: She's wearing white trousers.",
          why: "The object comes after <span class=\"han\">着</span>: <span class=\"han\">她穿着白色的裤子</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["陈天中没拿着咖啡。", "陈天中没拿咖啡着。", "陈天中不拿着咖啡。"],
          en: "Chen Tianzhong isn't holding a coffee.",
          why: "<span class=\"han\">没</span> before the verb, then verb + <span class=\"han\">着</span> + object." },
        { t: "order", ctx: [["A", "＿＿？"], ["B", "坐着呢，你别担心。"]], parts: ["白家月|Bái Jiāyuè", "坐|zuò", "着|zhe", "没有|méiyǒu"],
          en: "A: Is Bai Jiayue sitting down? · B: She is, don't worry.",
          why: "Add <span class=\"han\">没有</span> at the end to ask: <span class=\"han\">白家月坐着没有？</span>" },
        { t: "pick", ctx: [["A", "现在路上车多，还＿＿，我开慢一点儿。"], ["B", "好，我们不着急。"]], opts: ["下着雪", "雪着下", "下雪着"],
          en: "A: There are a lot of cars on the road and it's still snowing, so I'll drive a bit slower. · B: OK, we're not in a hurry.",
          why: "Verb + <b class=\"han\">着</b> + object: <span class=\"han\">下着雪</span>." }
      ]
    },
    {
      id: "zui", zh: "程度副词“最”", en: "最 for “the most” or “the best”", short: "最高 · 最喜欢", vis: "zui",
      formulas: [
        { cap: "adjective", parts: [["subject", ""], ["最", "m"], ["adjective", "f"]] },
        { cap: "feeling verb", parts: [["subject", ""], ["最", "m"], ["喜欢 / 想 …", "f"], ["…", "p"]] },
        { cap: "after 得", parts: [["verb", ""], ["得", ""], ["最", "m"], ["adjective", "f"]] }
      ],
      rule: "Put <span class=\"han\">最</span> before an adjective or a verb like <span class=\"han\">喜欢</span> to mark the highest degree. <span class=\"han\">在我们家，爸爸最高</span> means “In our family, Dad is the tallest.”",
      note: "Say the group if it helps. It can also be understood from context, as in <span class=\"han\">我最喜欢吃中国菜</span>. A description such as <span class=\"han\">最好</span> can follow <span class=\"han\">得</span>: <span class=\"han\">说得最好</span> means “speaks the best.”",
      steps: [
        ["Name the group and the quality", "<span class=\"han\">在我们家，爸爸最高。</span> means “In our family, Dad is the tallest.”"],
        ["Say what you like most", "<span class=\"han\">你最喜欢吃中国菜。</span> means “You like Chinese food best.” <span class=\"han\">最</span> goes before <span class=\"han\">喜欢</span>."],
        ["Use 最 after 得", "<span class=\"han\">你们班谁说中文说得最好？</span> means “Who in your class speaks Chinese best?”"]
      ],
      examples: [
        { zh: "你|nǐ · 最|zuì|m · 喜欢|xǐhuan|f · 吃中国菜|chī Zhōngguó cài · 。", en: "You like Chinese food the most.", tag: "feeling verb" },
        { zh: "在我们家|zài wǒmen jiā · ， · 爸爸|bàba · 最|zuì|m · 高|gāo|f · 。", en: "In our family, Dad is the tallest.", tag: "adjective" },
        { zh: "你们班|nǐmen bān · 谁|shéi · 说中文|shuō Zhōngwén · 说得|shuō de · 最|zuì|m · 好|hǎo|f · ？", en: "Who in your class speaks Chinese best?", tag: "after 得" },
        { zh: "这里的鱼|zhèli de yú · 做得|zuò de · 最|zuì|m · 好吃|hǎochī|f · 。", en: "The fish here is cooked the best.", tag: "after 得" },
        { zh: "我|wǒ · 最|zuì|m · 想|xiǎng|f · 去西安旅游|qù Xī'ān lǚyóu · 。", en: "The place I most want to travel to is Xi'an.", tag: "feeling verb" },
        { zh: "我|wǒ · 最|zuì|m · 喜欢|xǐhuan|f · 红色|hóngsè · 。", en: "I like red the most.", tag: "feeling verb" },
        { zh: "你|nǐ · 最|zuì|m · 喜欢|xǐhuan|f · 什么颜色|shénme yánsè · ？", en: "What colour do you like the most?", tag: "ask" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你来过这家饭馆吗？"], ["B", "来过，这里的鱼做得＿＿。"]], opts: ["最好吃", "好吃最", "最得好吃"],
          en: "A: Have you been to this restaurant before? · B: Yes, the fish here is cooked the best.",
          why: "<b class=\"han\">最</b> goes before the adjective, here after <span class=\"han\">得</span>: <span class=\"han\">做得最好吃</span>." },
        { t: "pick", ctx: [["A", "你最想去哪儿旅游？"], ["B", "我＿＿。"]], opts: ["最想去西安", "想最去西安", "想去最西安"],
          en: "A: Where do you most want to travel? · B: I most want to go to Xi'an.",
          why: "<b class=\"han\">最</b> goes before the verb of feeling <span class=\"han\">想</span>: <span class=\"han\">我最想去西安</span>." },
        { t: "pick", ctx: [["A", "你最喜欢什么颜色？"], ["B", "我＿＿。"]], opts: ["最喜欢红色", "喜欢最红色", "喜欢红色最"],
          en: "A: What colour do you like the most? · B: I like red the most.",
          why: "<b class=\"han\">最</b> goes before <span class=\"han\">喜欢</span>: <span class=\"han\">我最喜欢红色</span>." },
        { t: "order", ctx: [["A", "你们家谁最高？"], ["B", "＿＿。"]], parts: ["在我们家|zài wǒmen jiā", "爸爸|bàba", "最|zuì", "高|gāo"],
          en: "A: Who is the tallest in your family? · B: In our family, Dad is the tallest.",
          why: "Name the group, then <b class=\"han\">最</b> + adjective: <span class=\"han\">在我们家，爸爸最高</span>." },
        { t: "pick", ctx: [["A", "你们班谁说中文说得＿＿？"], ["B", "安妮，她每天都练习。"]], opts: ["最好", "好最", "最得好"],
          en: "A: Who in your class speaks Chinese best? · B: Annie. She practises every day.",
          why: "After <span class=\"han\">得</span>, <b class=\"han\">最</b> + adjective: <span class=\"han\">说得最好</span>." },
        { t: "order", ctx: [["A", "你喜欢吃什么菜？"], ["B", "＿＿。"]], parts: ["我|wǒ", "最|zuì", "喜欢|xǐhuan", "吃|chī", "中国菜|Zhōngguó cài"],
          en: "A: What kind of food do you like? · B: I like Chinese food the most.",
          why: "<span class=\"han\">最</span> goes right before <span class=\"han\">喜欢</span>: <span class=\"han\">我最喜欢吃中国菜</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["你最喜欢吃中国菜。", "你喜欢最吃中国菜。", "你喜欢吃最中国菜。"],
          en: "You like Chinese food the most.",
          why: "<span class=\"han\">最</span> goes before the verb of feeling <span class=\"han\">喜欢</span>, not after it." }
      ]
    }
  ]
},
{
  n: 12, zh: "这里比北京冷多了", py: "Zhèlǐ bǐ Běijīng lěng duō le", en: "It's much colder here than in Beijing",
  points: [
    {
      id: "biduo", zh: "比较句（4）", en: "多了 and 得多 for a big difference", short: "冷多了 · 快得多", vis: "biduo",
      formulas: [
        { cap: "much more", parts: [["A", ""], ["比", "m"], ["B", ""], ["adjective", "f"], ["多了", "m"]] },
        { cap: "same meaning", parts: [["A", ""], ["比", "m"], ["B", ""], ["adjective", "f"], ["得多", "m"]] }
      ],
      rule: "Put <span class=\"han\">多了</span> or <span class=\"han\">得多</span> after the adjective to show that the difference is large. <span class=\"han\">今天比昨天冷多了</span> means “It’s much colder today than yesterday.”",
      note: "<span class=\"han\">今天比昨天冷得多</span> gives the same comparison. Both endings come directly after <span class=\"han\">冷</span>.",
      steps: [
        ["Start with the comparison", "<span class=\"han\">我这里比北京冷。</span> means “It’s colder here than in Beijing.”"],
        ["Add 多了 after the adjective", "<span class=\"han\">我这里比北京冷多了。</span> means “It’s much colder here than in Beijing.”"],
        ["Use 得多 for a large difference too", "<span class=\"han\">坐飞机比坐火车快得多。</span> means “Flying is much faster than taking the train.”"],
        ["Try both in the same sentence", "<span class=\"han\">红茶比绿茶好喝得多</span> and <span class=\"han\">红茶比绿茶好喝多了</span> both say black tea tastes much better than green tea."]
      ],
      examples: [
        { zh: "我这里|wǒ zhèlǐ · 比|bǐ|m · 北京|Běijīng · 冷|lěng|f · 多了|duō le|m · 。", en: "It's much colder here than in Beijing.", tag: "多了" },
        { zh: "坐飞机|zuò fēijī · 比|bǐ|m · 坐火车|zuò huǒchē · 快|kuài|f · 得多|de duō|m · 。", en: "Flying is much faster than taking the train.", tag: "得多" },
        { zh: "他|tā · 觉得|juéde · 红茶|hóngchá · 比|bǐ|m · 绿茶|lǜchá · 好喝|hǎohē|f · 得多|de duō|m · 。", en: "He thinks black tea tastes much better than green tea.", tag: "得多" },
        { zh: "左边这块|zuǒbian zhè kuài · 比|bǐ|m · 右边那块|yòubian nà kuài · 贵|guì|f · 多了|duō le|m · 。", en: "The watch on the left is much more expensive than the one on the right.", tag: "多了" },
        { zh: "奶茶店|nǎichá diàn · 比|bǐ|m · 咖啡店|kāfēidiàn · 近|jìn|f · 得多|de duō|m · 。", en: "The bubble tea shop is much closer than the café.", tag: "得多" },
        { zh: "她|tā · 的|de · 个子|gèzi · 比|bǐ|m · 以前|yǐqián · 高|gāo|f · 多了|duō le|m · 。", en: "She is much taller than before.", tag: "多了" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "左边这块手表好看还是右边那块好看？"], ["B", "左边这块，但是它＿＿。"]], opts: ["比右边那块贵多了", "比右边那块多了贵", "比右边那块很贵多了", "贵多了比右边那块"],
          en: "A: Which watch looks nicer, this one on the left or that one on the right? · B: The one on the left, but it's much more expensive than the one on the right.",
          why: "<b class=\"han\">多了</b> goes after the adjective, and <span class=\"han\">很</span> can't go after <span class=\"han\">比</span>: <span class=\"han\">比右边那块贵<b>多了</b></span>." },
        { t: "pick", ctx: [["A", "走，我请你喝咖啡。"], ["B", "喝奶茶吧，奶茶店＿＿。我有点儿累，不想走太远。"]], opts: ["比咖啡店近得多", "比咖啡店得多近", "比咖啡店很近", "近得多比咖啡店"],
          en: "A: Come on, I'll buy you a coffee. · B: Let's have bubble tea instead, the tea shop is much closer than the café. I'm a bit tired and don't want to walk far.",
          why: "A 比 B + adjective + <b class=\"han\">得多</b>: <span class=\"han\">比咖啡店近<b>得多</b></span>. 得多 comes after the adjective." },
        { t: "order", ctx: [["A", "几年没见你女儿了，她个子很高了吧？"], ["B", "是啊，个子＿＿。"]], parts: ["比|bǐ", "以前|yǐqián", "高|gāo", "多了|duō le"],
          en: "A: I haven't seen your daughter for a few years. She must be tall now? · B: Yes, she's much taller than before.",
          why: "<span class=\"han\">比</span> + B, then the adjective, then <b class=\"han\">多了</b>: <span class=\"han\">比以前高多了</span>." },
        { t: "order", ctx: [["A", "我们坐飞机去还是坐火车去？"], ["B", "坐飞机吧，＿＿。"]], parts: ["坐飞机|zuò fēijī", "比|bǐ", "坐火车|zuò huǒchē", "快|kuài", "得多|de duō"],
          en: "A: Shall we fly or take the train? · B: Let's fly. Flying is much faster than taking the train.",
          why: "A 比 B + adjective + 得多: <span class=\"han\">坐飞机比坐火车快得多</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我这里比北京冷多了。", "我这里比北京多了冷。", "我这里比北京很冷多了。", "我这里多了比北京冷。"],
          en: "It's much colder here than in Beijing.",
          why: "<b class=\"han\">多了</b> goes right after the adjective <span class=\"han\">冷</span>, with nothing like <span class=\"han\">很</span> in front." },
        { t: "pick", ctx: [["A", "红茶和绿茶，你觉得哪个好喝？"], ["B", "我觉得红茶比绿茶好喝＿＿。"]], opts: ["得多", "多得", "很", "非常"],
          en: "A: Black tea or green tea, which do you think tastes better? · B: I think black tea tastes much better than green tea.",
          why: "After the adjective, the big-difference word is <b class=\"han\">得多</b> (or 多了). <span class=\"han\">很</span> and <span class=\"han\">非常</span> don't go in a 比 sentence." },
        { t: "pick", ctx: [["A", "这家书店大吗？"], ["B", "很大，比前边那家＿＿。"]], opts: ["大多了", "多大了", "多了大", "大很了"],
          en: "A: Is this bookshop big? · B: Very big, much bigger than the one up ahead.",
          why: "Adjective first, then <b class=\"han\">多了</b>: <span class=\"han\">比前边那家大多了</span>. <span class=\"han\">多大了</span> asks “how old”." }
      ]
    },
    {
      id: "bide", zh: "比较句（5）", en: "比 before the verb or after 得", short: "比我睡得晚 · 跑得比我快", vis: "bide",
      formulas: [
        { cap: "比 before the verb", parts: [["A", ""], ["比", "m"], ["B", ""], ["verb", ""], ["得", "f"], ["adjective", ""]] },
        { cap: "比 after 得", parts: [["A", ""], ["verb", ""], ["得", "f"], ["比", "m"], ["B", ""], ["adjective", ""]] }
      ],
      rule: "When you compare how two people do something, you can place <span class=\"han\">比</span> and the person you compare with before the verb or after <span class=\"han\">得</span>.",
      note: "<span class=\"han\">妈妈比我睡得晚</span> and <span class=\"han\">妈妈睡得比我晚</span> both mean “Mum goes to bed later than I do.” In both, <span class=\"han\">得</span> follows <span class=\"han\">睡</span>.",
      steps: [
        ["Start with 得 and a description", "<span class=\"han\">妈妈睡得晚。</span> means “Mum goes to bed late.”"],
        ["Put 比 before the verb", "In <span class=\"han\">妈妈比我睡得晚</span>, <span class=\"han\">比我</span> comes before <span class=\"han\">睡</span>."],
        ["Or put 比 after 得", "In <span class=\"han\">李文跑得比白家月快</span>, <span class=\"han\">比白家月</span> comes between <span class=\"han\">得</span> and <span class=\"han\">快</span>."],
        ["Compare the two orders", "<span class=\"han\">妈妈比我睡得晚</span> and <span class=\"han\">妈妈睡得比我晚</span> both mean “Mum goes to bed later than I do.”"]
      ],
      examples: [
        { zh: "昨天|zuótiān · 比|bǐ|m · 今天|jīntiān · 下|xià · 得|de|f · 大|dà · 。", en: "It rained harder yesterday than today.", tag: "比 before the verb" },
        { zh: "妈妈|māma · 比|bǐ|m · 我|wǒ · 睡|shuì · 得|de|f · 晚|wǎn · 。", en: "Mum goes to bed later than me.", tag: "比 before the verb" },
        { zh: "李文|Lǐ Wén · 跑|pǎo · 得|de|f · 比|bǐ|m · 白家月|Bái Jiāyuè · 快|kuài · 。", en: "Li Wen runs faster than Bai Jiayue.", tag: "比 after 得" },
        { zh: "天中|Tiānzhōng · 来|lái · 得|de|f · 比|bǐ|m · 我|wǒ · 早|zǎo · 。", en: "Tianzhong got here earlier than me.", tag: "比 after 得" },
        { zh: "姐姐|jiějie · 比|bǐ|m · 我|wǒ · 吃|chī · 得|de|f · 多|duō · 。", en: "My older sister eats more than me.", tag: "比 before the verb" },
        { zh: "我|wǒ · 觉得|juéde · 他们|tāmen · 写|xiě · 得|de|f · 比|bǐ|m · 我|wǒ · 好|hǎo · 。", en: "I think they write better than me.", tag: "比 after 得" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "家月，你今天来得真早！"], ["B", "老师，天中＿＿，他去外面跑步了。"]], opts: ["来得比我早", "来得早比我", "比我早来得", "来比我得早"],
          en: "A: Jiayue, you're really early today! · B: Teacher, Tianzhong got here earlier than me. He's gone outside for a run.",
          why: "比 + B can go after <span class=\"han\">得</span>, right before the adjective: <span class=\"han\">来得<b>比我</b>早</span>." },
        { t: "pick", ctx: [["A", "小明，你中午没吃饭吧？晚上吃得这么多！"], ["B", "多吗？您看看姐姐，她＿＿。"]], opts: ["比我吃得多", "吃比我得多", "比我吃多得", "吃得多比我"],
          en: "A: Xiaoming, you didn't have lunch, did you? You're eating so much tonight! · B: Is it a lot? Look at my sister, she eats more than me.",
          why: "比 + B can go before the verb: <span class=\"han\"><b>比我</b>吃得多</span>. 得 stays right after the verb." },
        { t: "order", ctx: [["A", "一飞，这些汉字是外国人写的吗？"], ["B", "是啊！"], ["A", "真好看！我觉得他们写得＿＿。"]], parts: ["比|bǐ", "我|wǒ", "好|hǎo"],
          en: "A: Yifei, were these characters written by foreigners? · B: Yes! · A: They look great! I think they write better than me.",
          why: "After 得: 比 + B + adjective, <span class=\"han\">写得比我好</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["妈妈比我睡得晚。", "妈妈睡比我得晚。", "妈妈睡得晚比我。", "妈妈比我得睡晚。"],
          en: "Mum goes to bed later than me.",
          why: "比 + B goes before the verb or after 得, but <span class=\"han\">得</span> must follow the verb and the adjective comes last: <span class=\"han\">妈妈比我睡得晚</span>." },
        { t: "pick", ctx: [["A", "昨天的雨大还是今天的雨大？"], ["B", "＿＿。"]], opts: ["昨天比今天下得大", "昨天下比今天得大", "昨天比今天得下大", "昨天下得大比今天"],
          en: "A: Was the rain heavier yesterday or today? · B: It rained harder yesterday than today.",
          why: "比 + B before the verb, then verb + 得 + adjective: <span class=\"han\">昨天比今天下得大</span>." },
        { t: "order", ctx: [["A", "李文跑得快吗？"], ["B", "很快，他跑得＿＿。"]], parts: ["比|bǐ", "白家月|Bái Jiāyuè", "快|kuài"],
          en: "A: Does Li Wen run fast? · B: Very fast, he runs faster than Bai Jiayue.",
          why: "比 + B between 得 and the adjective: <span class=\"han\">跑得比白家月快</span>." },
        { t: "pick", ctx: [["A", "你和妈妈，谁睡得晚？"], ["B", "妈妈睡得＿＿。"]], opts: ["比我晚", "晚比我", "我比晚", "比晚我"],
          en: "A: Who goes to bed later, you or Mum? · B: Mum goes to bed later than me.",
          why: "After 得 comes 比 + B, then the adjective: <span class=\"han\">睡得比我晚</span>." },
        { t: "pick", ctx: [["A", "你吃得多还是他吃得多？"], ["B", "他＿＿我吃得多。"]], opts: ["比", "得", "很"],
          en: "A: Do you eat more, or does he? · B: He eats more than me.",
          why: "比 + B before the verb: <span class=\"han\">他<b>比</b>我吃得多</span>." }
      ]
    },
    {
      id: "biobj", zh: "比较句（6）", en: "Comparing actions with an object and 得", short: "汉字写得比… · 跑步跑得比…", vis: "biobj",
      formulas: [
        { cap: "object first", parts: [["A", ""], ["object", "p"], ["verb", ""], ["得", "m"], ["比", "m"], ["B", ""], ["adjective", "f"]] },
        { cap: "repeat the verb", parts: [["A", ""], ["verb + object", "p"], ["比", "m"], ["B", ""], ["verb", ""], ["得", "m"], ["adjective", "f"]] },
        { cap: "separable word", parts: [["A", ""], ["跑步", "p"], ["跑", "f"], ["得", "m"], ["比", "m"], ["B", ""], ["adjective", ""]] }
      ],
      rule: "To compare how well two people do something with an object, you can put the object before the verb. <span class=\"han\">白家月汉字写得比陈天中好</span> means “Bai Jiayue writes Chinese characters better than Chen Tianzhong.”",
      note: "You can also repeat the verb. In <span class=\"han\">他踢足球比我踢得好</span>, <span class=\"han\">踢足球</span> tells you the activity and the second <span class=\"han\">踢</span> takes <span class=\"han\">得好</span>. With <span class=\"han\">跑步</span>, repeat just <span class=\"han\">跑</span> in this form.",
      steps: [
        ["Find the verb and object", "In <span class=\"han\">他踢足球踢得很好</span>, <span class=\"han\">踢足球</span> tells you the activity and <span class=\"han\">踢得很好</span> tells you how well he plays."],
        ["Put the object before the verb", "In <span class=\"han\">白家月汉字写得比陈天中好</span>, <span class=\"han\">汉字</span> comes before <span class=\"han\">写</span>."],
        ["Or repeat the verb", "In <span class=\"han\">他踢足球比我踢得好</span>, the second <span class=\"han\">踢</span> takes <span class=\"han\">得好</span>."],
        ["Repeat the verb part of 跑步", "In <span class=\"han\">你跑步跑得比我快</span>, repeat <span class=\"han\">跑</span> before <span class=\"han\">得</span>."]
      ],
      examples: [
        { zh: "你|nǐ · 跑步|pǎobù|p · 跑|pǎo|f · 得|de|m · 比|bǐ|m · 我|wǒ · 快|kuài · 。", en: "You run faster than me.", tag: "separable word" },
        { zh: "白家月|Bái Jiāyuè · 汉字|Hànzì|p · 写|xiě · 得|de|m · 比|bǐ|m · 陈天中|Chén Tiānzhōng · 好|hǎo · 。", en: "Bai Jiayue writes characters better than Chen Tianzhong.", tag: "object first" },
        { zh: "他|tā · 踢足球|tī zúqiú|p · 比|bǐ|m · 我|wǒ · 踢|tī|f · 得|de|m · 好|hǎo · 。", en: "He plays football better than me.", tag: "repeat the verb" },
        { zh: "李文|Lǐ Wén · 打篮球|dǎ lánqiú|p · 打|dǎ|f · 得|de|m · 比|bǐ|m · 我们|wǒmen · 好|hǎo · 。", en: "Li Wen plays basketball better than us.", tag: "repeat the verb" },
        { zh: "家月|Jiāyuè · 唱歌|chàng gē|p · 唱|chàng|f · 得|de|m · 比|bǐ|m · 我|wǒ · 好|hǎo · 。", en: "Jiayue sings better than me.", tag: "separable word" },
        { zh: "妈妈|māma · 做菜|zuò cài|p · 比|bǐ|m · 我|wǒ · 做|zuò|f · 得|de|m · 好|hǎo · 。", en: "Mum cooks better than me.", tag: "repeat the verb" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你们几个谁打篮球打得好？"], ["B", "李文，他＿＿。"]], opts: ["打篮球打得比我们好", "打篮球得比我们好", "打得篮球比我们好", "比我们打篮球得好"],
          en: "A: Which of you plays basketball well? · B: Li Wen. He plays basketball better than us.",
          why: "得 can't follow the object <span class=\"han\">篮球</span>, so repeat the verb: <span class=\"han\">打篮球<b>打</b>得比我们好</span>." },
        { t: "pick", ctx: [["A", "你会做菜吗？"], ["B", "会，但＿＿，所以我更喜欢吃妈妈做的菜。"]], opts: ["妈妈做菜比我做得好", "妈妈做菜比我得好", "妈妈比我做菜得好", "妈妈做得菜比我好"],
          en: "A: Can you cook? · B: Yes, but Mum cooks better than me, so I prefer eating her food.",
          why: "Repeat the verb: <span class=\"han\">做菜</span> + 比我 + <span class=\"han\"><b>做</b>得好</span>. 得 must follow a verb, not the object." },
        { t: "pick", ctx: [["A", "你唱歌唱得怎么样？"], ["B", "还可以，但家月＿＿。"]], opts: ["唱歌唱得比我好", "唱歌得比我好", "唱得歌比我好", "比我唱歌得好"],
          en: "A: How well do you sing? · B: Not bad, but Jiayue sings better than me.",
          why: "<span class=\"han\">唱歌</span> is a separable word, so repeat its verb part: <span class=\"han\">唱歌<b>唱</b>得比我好</span>." },
        { t: "order", ctx: [["A", "你跑步跑得真快！"], ["B", "你＿＿比我快。"]], parts: ["跑步|pǎobù", "跑|pǎo", "得|de"],
          en: "A: You run really fast! · B: You run faster than me.",
          why: "A separable word repeats its verb part before 得: <span class=\"han\">跑步跑得比我快</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["他踢足球比我踢得好。", "他踢足球比我得好。", "他比我踢足球得好。", "他踢足球得比我好。"],
          en: "He plays football better than me.",
          why: "With an object, repeat the verb so that 得 follows it: <span class=\"han\">踢足球比我<b>踢</b>得好</span>." },
        { t: "order", ctx: [["A", "白家月和陈天中，谁汉字写得好？"], ["B", "白家月＿＿比陈天中好。"]], parts: ["汉字|Hànzì", "写|xiě", "得|de"],
          en: "A: Who writes characters better, Bai Jiayue or Chen Tianzhong? · B: Bai Jiayue writes characters better than Chen Tianzhong.",
          why: "Move the object to the front and say the verb once: <span class=\"han\">汉字写得比陈天中好</span>." },
        { t: "pick", ctx: [["A", "你跑步跑得快吗？"], ["B", "不快，你＿＿。"]], opts: ["跑步跑得比我快", "跑步得比我快", "跑步比我得快", "跑得步比我快"],
          en: "A: Do you run fast? · B: No, you run faster than me.",
          why: "Repeat the verb part of <span class=\"han\">跑步</span>: <span class=\"han\">跑步<b>跑</b>得比我快</span>." },
        { t: "order", ctx: [["A", "你们几个谁打篮球打得好？"], ["B", "李文，他＿＿比我们好。"]], parts: ["打篮球|dǎ lánqiú", "打|dǎ", "得|de"],
          en: "A: Which of you plays basketball well? · B: Li Wen. He plays basketball better than us.",
          why: "Verb + object, then the verb again with 得: <span class=\"han\">打篮球打得比我们好</span>." }
      ]
    }
  ]
},
{
  n: 13, zh: "我们爱上中文课", py: "Wǒmen ài shàng Zhōngwén kè", en: "We love attending Chinese class",
  points: [
    {
      id: "songgei", zh: "双宾语句（2）", en: "Putting the recipient first with 拿给, 送给 and 卖给", short: "送给她花 · 拿给我一杯水", vis: "songgei",
      formulas: [
        { cap: "two objects", parts: [["拿 / 送 / 卖", ""], ["给", "m"], ["person", "p"], ["thing", "f"]] }
      ],
      rule: "Put the recipient right after <span class=\"han\">拿给</span>, <span class=\"han\">送给</span> or <span class=\"han\">卖给</span>, then say what they receive. <span class=\"han\">她拿给我一杯水</span> means “She brought me a glass of water.”",
      note: "In <span class=\"han\">送给她花</span>, <span class=\"han\">她</span> is the recipient and <span class=\"han\">花</span> is what she gets. You can name just the thing or include an amount, as in <span class=\"han\">一本中文书</span>.",
      steps: [
        ["Find the recipient and the thing", "In <span class=\"han\">送给她花</span>, she receives the flowers. <span class=\"han\">她</span> comes before <span class=\"han\">花</span>."],
        ["Use 拿给 for bringing something", "<span class=\"han\">她拿给我一杯水。</span> means “She brought me a glass of water.”"],
        ["Use 卖给 for selling something", "<span class=\"han\">他卖给我一本中文书。</span> means “He sold me a Chinese book.”"],
        ["Keep the same order", "In <span class=\"han\">爸爸送给我一个手机</span>, <span class=\"han\">送给</span> is followed by <span class=\"han\">我</span> and then the phone."]
      ],
      examples: [
        { zh: "王老师|Wáng lǎoshī · 喜欢|xǐhuan · 花|huā · ， · 就|jiù · 送给|sòng gěi|m · 她|tā|p · 花|huā|f · 吧|ba · 。", en: "Teacher Wang likes flowers, so let's give her flowers.", tag: "送给" },
        { zh: "她|tā · 拿给|ná gěi|m · 我|wǒ|p · 一杯水|yì bēi shuǐ|f · 。", en: "She brought me a glass of water.", tag: "拿给" },
        { zh: "他|tā · 卖给|mài gěi|m · 我|wǒ|p · 一本中文书|yì běn Zhōngwén shū|f · 。", en: "He sold me a Chinese book.", tag: "卖给" },
        { zh: "我|wǒ · 想|xiǎng · 送给|sòng gěi|m · 她|tā|p · 一本书|yì běn shū|f · 。", en: "I'd like to give her a book.", tag: "送给" },
        { zh: "昨天|zuótiān · 过生日|guò shēngrì · ， · 爸爸|bàba · 送给|sòng gěi|m · 我|wǒ|p · 一个手机|yí ge shǒujī|f · 。", en: "It was my birthday yesterday, and Dad gave me a phone.", tag: "送给" },
        { zh: "他|tā · 还|hái · 拿给|ná gěi|m · 我|wǒ|p · 一些苹果|yìxiē píngguǒ|f · 。", en: "He also brought me some apples.", tag: "拿给" },
        { zh: "那个同学|nàge tóngxué · 卖给|mài gěi|m · 我|wǒ|p · 一个本子|yí ge běnzi|f · 。", en: "That classmate sold me a notebook.", tag: "卖给" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "我想送给＿＿，她会喜欢吗？"], ["B", "没问题，她的爱好就是读书。"]], opts: ["她一本书", "一本书她", "书一本她", "她书一本"],
          en: "A: I'd like to give her a book. Will she like it? · B: No problem, reading is her hobby.",
          why: "After <span class=\"han\">送给</span> the person comes first, then the thing: <span class=\"han\">送给<b>她</b><b>一本书</b></span>." },
        { t: "order", ctx: [["A", "昨天过生日，爸爸送＿＿。"], ["B", "我看看。这个手机很好啊！"]], parts: ["给|gěi", "我|wǒ", "一个手机|yí ge shǒujī"],
          en: "A: It was my birthday yesterday, and Dad gave me a phone. · B: Let me see. This phone is really nice!",
          why: "Verb + <b class=\"han\">给</b> + person + thing: <span class=\"han\">爸爸送给我一个手机</span>." },
        { t: "pick", ctx: [["A", "小雪，你爸爸回来了吗？"], ["B", "回来了，他还拿＿＿。"]], opts: ["给我一些苹果", "我给一些苹果", "给一些苹果我"],
          en: "A: Xiaoxue, is your dad back? · B: Yes, and he brought me some apples too.",
          why: "<span class=\"han\">给</span> goes right after <span class=\"han\">拿</span>, then the person, then the thing: <span class=\"han\">拿给我一些苹果</span>." },
        { t: "order", ctx: [["A", "你认识那个人吗？"], ["B", "认识，昨天他＿＿。"]], parts: ["卖给|mài gěi", "我|wǒ", "一本中文书|yì běn Zhōngwén shū"],
          en: "A: Do you know that man? · B: Yes, he sold me a Chinese book yesterday.",
          why: "<span class=\"han\">卖给</span> + person + thing: <span class=\"han\">他卖给我一本中文书</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["她拿给我一杯水。", "她拿给一杯水我。", "她拿我给一杯水。", "她给拿我一杯水。"],
          en: "She brought me a glass of water.",
          why: "Verb + <span class=\"han\">给</span>, then the person, then the thing: <span class=\"han\">拿给<b>我</b><b>一杯水</b></span>." },
        { t: "pick", ctx: [["A", "王老师喜欢什么？"], ["B", "她喜欢花，我们就＿＿吧。"]], opts: ["送给她花", "送给花她", "她送给花"],
          en: "A: What does Teacher Wang like? · B: She likes flowers, so let's give her flowers.",
          why: "The person (<span class=\"han\">她</span>) comes before the thing (<span class=\"han\">花</span>): <span class=\"han\">送给她花</span>." },
        { t: "order", ctx: [["A", "你要喝水吗？"], ["B", "不用了，她已经＿＿了。"]], parts: ["拿|ná", "给|gěi", "我|wǒ", "一杯水|yì bēi shuǐ"],
          en: "A: Would you like some water? · B: No need, she's already brought me a glass of water.",
          why: "<span class=\"han\">拿给</span> + person + thing: <span class=\"han\">她已经拿给我一杯水了</span>." },
        { t: "pick", ctx: [["A", "这个手机是谁送给你的？"], ["B", "＿＿。"]], opts: ["是爸爸送给我的", "是爸爸送我给的", "是爸爸给送我的"],
          en: "A: Who gave you this phone? · B: Dad gave it to me.",
          why: "<span class=\"han\">给</span> sits right after the verb: <span class=\"han\">送给我</span>." }
      ]
    },
    {
      id: "binum", zh: "比较句（7）", en: "Putting the size of the difference after the adjective", short: "大三岁 · 多了十个", vis: "binum",
      formulas: [
        { cap: "exact difference", parts: [["A", ""], ["比", "m"], ["B", ""], ["adjective", ""], ["number + measure word", "f"]] }
      ],
      rule: "In a <span class=\"han\">比</span> sentence, put the amount after the adjective to say how big the difference is. <span class=\"han\">姐姐比我大三岁</span> means “My older sister is three years older than me.”",
      note: "The amount can be exact, like <span class=\"han\">三岁</span>, or approximate, like <span class=\"han\">五个多小时</span>. In <span class=\"han\">比昨天多了十个</span>, the amount <span class=\"han\">十个</span> follows <span class=\"han\">多了</span>.",
      steps: [
        ["Start with the comparison", "<span class=\"han\">姐姐比我大。</span> means “My older sister is older than me.”"],
        ["Give the size of the difference", "<span class=\"han\">姐姐比我大三岁。</span> means “My older sister is three years older than me.”"],
        ["Put the count after 多了", "<span class=\"han\">今天的词比昨天多了十个。</span> means “There are ten more words today than yesterday.”"],
        ["Give an approximate difference", "<span class=\"han\">坐飞机比坐火车快五个多小时。</span> means “Flying saves over five hours compared with taking the train.”"]
      ],
      examples: [
        { zh: "今天的词|jīntiān de cí · 比|bǐ|m · 昨天|zuótiān · 多|duō · 了|le · 十个|shí ge|f · 。", en: "Today there are ten more new words than yesterday.", tag: "number + measure word" },
        { zh: "姐姐|jiějie · 比|bǐ|m · 我|wǒ · 大|dà · 三岁|sān suì|f · 。", en: "My older sister is three years older than me.", tag: "age" },
        { zh: "坐飞机|zuò fēijī · 比|bǐ|m · 坐火车|zuò huǒchē · 快|kuài · 五个多小时|wǔ ge duō xiǎoshí|f · 。", en: "Flying is over five hours faster than taking the train.", tag: "rough amount" },
        { zh: "七点半|qī diǎn bàn · ， · 比|bǐ|m · 昨天|zuótiān · 早|zǎo · 半个小时|bàn ge xiǎoshí|f · 。", en: "Half past seven, half an hour earlier than yesterday.", tag: "time" },
        { zh: "这一课的汉字|zhè yí kè de Hànzì · 比|bǐ|m · 第十课|dì-shí kè · 多|duō · 二十个|èrshí ge|f · 。", en: "This lesson has twenty more characters than Lesson 10.", tag: "number + measure word" },
        { zh: "我|wǒ · 比|bǐ|m · 弟弟|dìdi · 大|dà · 两岁|liǎng suì|f · 。", en: "I'm two years older than my younger brother.", tag: "age" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "今天你是几点起床的？"], ["B", "七点半，＿＿。"]], opts: ["比昨天早半个小时", "比昨天半个小时早", "半个小时比昨天早", "比昨天很早"],
          en: "A: What time did you get up today? · B: Half past seven, half an hour earlier than yesterday.",
          why: "The amount goes <b>after</b> the adjective: <span class=\"han\">比昨天早<b>半个小时</b></span>." },
        { t: "pick", ctx: [["A", "这一课的汉字真多啊！"], ["B", "是啊，比第十课多＿＿。"]], opts: ["二十个", "二十", "个二十"],
          en: "A: This lesson has so many characters! · B: Yes, twenty more than Lesson 10.",
          why: "The difference is a number <b>with a measure word</b>: <span class=\"han\">多二十个</span>." },
        { t: "order", ctx: [["A", "你比弟弟大几岁？"], ["B", "＿＿。"]], parts: ["我|wǒ", "比|bǐ", "弟弟|dìdi", "大|dà", "两岁|liǎng suì"],
          en: "A: How many years older than your younger brother are you? · B: I'm two years older than him.",
          why: "A 比 B + adjective + amount: <span class=\"han\">我比弟弟大两岁</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["姐姐比我大三岁。", "姐姐比我三岁大。", "姐姐三岁比我大。", "姐姐比三岁我大。"],
          en: "My older sister is three years older than me.",
          why: "<span class=\"han\">三岁</span> goes after the adjective <span class=\"han\">大</span>, never before it." },
        { t: "order", ctx: [["A", "坐飞机快还是坐火车快？"], ["B", "＿＿。"]], parts: ["坐飞机|zuò fēijī", "比|bǐ", "坐火车|zuò huǒchē", "快|kuài", "五个多小时|wǔ ge duō xiǎoshí"],
          en: "A: Is flying or taking the train faster? · B: Flying is over five hours faster than the train.",
          why: "The amount <span class=\"han\">五个多小时</span> comes last, after <span class=\"han\">快</span>." },
        { t: "pick", ctx: [["A", "今天学了多少个词？"], ["B", "二十个，＿＿。"]], opts: ["比昨天多了十个", "比昨天十个多了", "十个比昨天多了"],
          en: "A: How many words did you learn today? · B: Twenty, ten more than yesterday.",
          why: "A 比 B + adjective + amount: <span class=\"han\">比昨天多了<b>十个</b></span>." },
        { t: "pick", ctx: [["A", "你哥哥多大？"], ["B", "二十岁，比我＿＿。"]], opts: ["大两岁", "两岁大", "很大两岁"],
          en: "A: How old is your older brother? · B: Twenty, two years older than me.",
          why: "The adjective first, then the amount: <span class=\"han\">比我大两岁</span>. <span class=\"han\">很</span> can't follow <span class=\"han\">比</span>." }
      ]
    },
    {
      id: "bidian", zh: "比较句（8）", en: "一点儿 and 一些 for a small difference", short: "高一点儿 · 大一些", vis: "bidian",
      formulas: [
        { cap: "small difference", parts: [["A", ""], ["比", "m"], ["B", ""], ["adjective", ""], ["一点儿 / 一些", "f"]] }
      ],
      rule: "Put <span class=\"han\">一点儿</span> or <span class=\"han\">一些</span> after the adjective to mean “a little more.” <span class=\"han\">姐姐比我高一点儿</span> means “My older sister is a little taller than me.”",
      note: "<span class=\"han\">那间教室比这间大一些</span> means “That classroom is a bit bigger than this one.” In conversation, you can leave out the thing you are describing if it is already clear.",
      steps: [
        ["Start with the comparison", "<span class=\"han\">姐姐比我高。</span> means “My older sister is taller than me.”"],
        ["Add 一点儿", "<span class=\"han\">姐姐比我高一点儿。</span> means “My older sister is a little taller than me.”"],
        ["Use 一些 in the same position", "<span class=\"han\">那间教室比这间大一些。</span> means “That classroom is a bit bigger than this one.”"],
        ["Leave out what is already clear", "<span class=\"han\">比我们一起买的那个本子贵一点儿。</span> means “It’s a little more expensive than the notebook we bought together.”"]
      ],
      examples: [
        { zh: "比|bǐ|m · 我们一起买的那个本子|wǒmen yìqǐ mǎi de nàge běnzi · 贵|guì · 一点儿|yìdiǎnr|f · 。", en: "(It's) a bit more expensive than the notebook we bought together.", tag: "一点儿" },
        { zh: "姐姐|jiějie · 比|bǐ|m · 我|wǒ · 高|gāo · 一点儿|yìdiǎnr|f · 。", en: "My older sister is a little taller than me.", tag: "一点儿" },
        { zh: "那间教室|nà jiān jiàoshì · 比|bǐ|m · 这间|zhè jiān · 大|dà · 一些|yìxiē|f · 。", en: "That classroom is a little bigger than this one.", tag: "一些" },
        { zh: "这条白色的裤子|zhè tiáo báisè de kùzi · 比|bǐ|m · 那条黑色的|nà tiáo hēisè de · 长|cháng · 一点儿|yìdiǎnr|f · 。", en: "These white trousers are a little longer than the black ones.", tag: "一点儿" },
        { zh: "今天的苹果|jīntiān de píngguǒ · 比|bǐ|m · 昨天的|zuótiān de · 便宜|piányi · 一点儿|yìdiǎnr|f · 。", en: "Today's apples are a little cheaper than yesterday's.", tag: "一点儿" },
        { zh: "她的书包|tā de shūbāo · 比|bǐ|m · 我的|wǒ de · 大|dà · 一些|yìxiē|f · 。", en: "Her school bag is a little bigger than mine.", tag: "一些" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你觉得这条白色的裤子长不长？"], ["B", "＿＿，还是买那条吧。"]], opts: ["比那条黑色的长一点儿", "比那条黑色的一点儿长", "一点儿比那条黑色的长", "比那条黑色的很长"],
          en: "A: Do you think these white trousers are long? · B: A little longer than the black ones. Let's buy those instead.",
          why: "<b class=\"han\">一点儿</b> goes after the adjective: <span class=\"han\">比那条黑色的长<b>一点儿</b></span>." },
        { t: "order", ctx: [["A", "今天的苹果＿＿。"], ["B", "便宜的也很好吃。"]], parts: ["比|bǐ", "昨天的|zuótiān de", "便宜|piányi", "一点儿|yìdiǎnr"],
          en: "A: Today's apples are a little cheaper than yesterday's. · B: Cheap ones taste good too.",
          why: "A 比 B + adjective + <span class=\"han\">一点儿</span>: <span class=\"han\">今天的苹果比昨天的便宜一点儿</span>." },
        { t: "pick", ctx: [["A", "姐姐的书和本子比我多，所以她的书包＿＿。"], ["B", "也比你的书包贵一点儿。"]], opts: ["比我的大一些", "比我的一些大", "一些比我的大", "比我的很大"],
          en: "A: My older sister has more books and notebooks than me, so her school bag is a little bigger than mine. · B: And a little more expensive than yours, too.",
          why: "<b class=\"han\">一些</b> works like <span class=\"han\">一点儿</span>, after the adjective: <span class=\"han\">比我的大<b>一些</b></span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["姐姐比我高一点儿。", "姐姐比我一点儿高。", "姐姐一点儿比我高。", "姐姐比我很高。"],
          en: "My older sister is a little taller than me.",
          why: "<span class=\"han\">一点儿</span> follows the adjective <span class=\"han\">高</span>. <span class=\"han\">很</span> can't follow <span class=\"han\">比</span>." },
        { t: "order", ctx: [["A", "这个本子贵吗？"], ["B", "不太贵，只＿＿。"]], parts: ["比|bǐ", "那个本子|nàge běnzi", "贵|guì", "一点儿|yìdiǎnr"],
          en: "A: Is this notebook expensive? · B: Not very. It's only a little more expensive than that one.",
          why: "比 + B + adjective + <span class=\"han\">一点儿</span>: <span class=\"han\">只比那个本子贵一点儿</span>." },
        { t: "pick", ctx: [["A", "哪间教室大？"], ["B", "那间教室比这间大＿＿。"]], opts: ["一些", "很", "非常"],
          en: "A: Which classroom is bigger? · B: That classroom is a little bigger than this one.",
          why: "A small difference: <span class=\"han\">大<b>一些</b></span>. <span class=\"han\">很</span> and <span class=\"han\">非常</span> can't be used in a <span class=\"han\">比</span> sentence." },
        { t: "pick", ctx: [["A", "你和姐姐谁高？"], ["B", "她比我＿＿。"]], opts: ["高一点儿", "一点儿高", "很高"],
          en: "A: Who is taller, you or your older sister? · B: She's a little taller than me.",
          why: "The adjective first, then <span class=\"han\">一点儿</span>: <span class=\"han\">比我高一点儿</span>." }
      ]
    }
  ]
},
{
  n: 14, zh: "一个人过年多没意思啊", py: "Yí ge rén guònián duō méi yìsi a", en: "It's boring to celebrate the Spring Festival alone",
  points: [
    {
      id: "cunxian", zh: "存现句（2）", en: "Using 着 to say what is in a place", short: "楼下站着一个人 · 坐着", vis: "cunxian",
      formulas: [
        { cap: "basic structure", parts: [["location", "p"], ["verb", ""], ["着", "m"], ["person / thing", "f"]] }
      ],
      rule: "Start with the place, then use a verb with <span class=\"han\">着</span> to say who or what is there. <span class=\"han\">椅子上坐着一个人</span> means “Someone is sitting on the chair.”",
      note: "The person or thing usually comes last and is often being introduced, as in <span class=\"han\">一个人</span> or <span class=\"han\">不少学生</span>. The verb describes the position or state, such as sitting or standing.",
      steps: [
        ["Start with the place", "<span class=\"han\">你家楼下</span> tells you the scene is downstairs at your place."],
        ["Describe the position or state", "In <span class=\"han\">爸爸手里拿着</span>, <span class=\"han\">拿着</span> tells you Dad is holding something."],
        ["Introduce who or what is there", "<span class=\"han\">那间教室里坐着不少学生。</span> means “Quite a few students are sitting in that classroom.”"],
        ["Read the full pattern", "In <span class=\"han\">你的椅子上坐着一个人</span>, the chair is the place, <span class=\"han\">坐着</span> describes the position, and <span class=\"han\">一个人</span> says who is there."]
      ],
      examples: [
        { zh: "你家楼下|nǐ jiā lóuxià|p · 站|zhàn · 着|zhe|m · 一|yí|n · 个|ge|w · 人|rén|f · 。", en: "Someone is standing downstairs at your place.", tag: "站着" },
        { zh: "爸爸手里|bàba shǒu li|p · 拿|ná · 着|zhe|m · 一|yì|n · 杯|bēi|w · 咖啡|kāfēi|f · 。", en: "Dad is holding a cup of coffee.", tag: "拿着" },
        { zh: "那间教室里|nà jiān jiàoshì li|p · 坐|zuò · 着|zhe|m · 不少|bù shǎo|f · 学生|xuésheng|f · 。", en: "Quite a few students are sitting in that classroom.", tag: "坐着" },
        { zh: "楼下|lóuxià|p · 站|zhàn · 着|zhe|m · 一|yí|n · 个|ge|w · 人|rén|f · ， · 他|tā · 说|shuō · 他|tā · 是|shì · 来|lái · 找|zhǎo · 你|nǐ · 的|de · 。", en: "Someone is standing downstairs. He says he has come to see you.", tag: "in a dialogue" },
        { zh: "本子上面|běnzi shàngmian|p · 写|xiě · 着|zhe|m · 几|jǐ|n · 个|ge|w · 汉字|Hànzì|f · 。", en: "A few Chinese characters are written on the notebook.", tag: "写着" },
        { zh: "你的椅子上|nǐ de yǐzi shang|p · 坐|zuò · 着|zhe|m · 一|yí|n · 个|ge|w · 人|rén|f · ， · 你|nǐ · 认识|rènshi · 他|tā · 吗|ma · ？", en: "Someone is sitting on your chair. Do you know him?", tag: "in a dialogue" },
        { zh: "桌子上|zhuōzi shang|p · 放|fàng · 着|zhe|m · 一|yì|n · 本|běn|w · 书|shū|f · 。", en: "There's a book lying on the table.", tag: "放着" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "楼下＿＿，他说他是来找你的。"], ["B", "好，我下去看看。"]], opts: ["站着一个人", "一个人站着", "站一个人着"],
          en: "A: Someone is standing downstairs. He says he has come to see you. · B: OK, I'll go down and have a look.",
          why: "The place <span class=\"han\">楼下</span> is already first, so next comes verb + <span class=\"han\">着</span>, then the person: <span class=\"han\">站<b>着</b>一个人</span>." },
        { t: "order", ctx: [["A", "本子上面写着什么？"], ["B", "＿＿。"]], parts: ["本子上面|běnzi shàngmian", "写|xiě", "着|zhe", "几个汉字|jǐ ge Hànzì"],
          en: "A: What's written on the notebook? · B: A few Chinese characters are written on it.",
          why: "Location + verb + <span class=\"han\">着</span> + thing: <span class=\"han\">本子上面写着几个汉字</span>." },
        { t: "pick", ctx: [["A", "天中，你的椅子上＿＿，你认识他吗？"], ["B", "不认识，我们过去问问他。"]], opts: ["坐着一个人", "一个人坐", "着坐一个人"],
          en: "A: Tianzhong, someone is sitting on your chair. Do you know him? · B: No, let's go over and ask him.",
          why: "After the place: verb + <span class=\"han\">着</span> + person. <span class=\"han\">着</span> always follows the verb: <span class=\"han\">坐<b>着</b>一个人</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["那间教室里坐着不少学生。", "不少学生坐着那间教室里。", "那间教室里坐不少学生着。"],
          en: "Quite a few students are sitting in that classroom.",
          why: "The place goes first, then verb + <span class=\"han\">着</span>, and the people come last." },
        { t: "order", ctx: [["A", "爸爸在做什么？"], ["B", "他在看书，＿＿。"]], parts: ["他|tā", "手里|shǒu li", "拿|ná", "着|zhe", "一杯咖啡|yì bēi kāfēi"],
          en: "A: What is Dad doing? · B: He's reading, with a cup of coffee in his hand.",
          why: "The place is <span class=\"han\">他手里</span>, then <span class=\"han\">拿着</span>, then the thing: <span class=\"han\">一杯咖啡</span>." },
        { t: "pick", ctx: [["A", "桌子上有什么？"], ["B", "桌子上＿＿一本书。"]], opts: ["放着", "着放", "放了着"],
          en: "A: What's on the table? · B: There's a book lying on the table.",
          why: "<span class=\"han\">着</span> goes right after the verb: <span class=\"han\">放<b>着</b></span>." },
        { t: "pick", say: "Which fits the pattern best?", ctx: [["A", "那间教室里有人吗？"], ["B", "有，那间教室里坐着＿＿。"]], opts: ["不少学生", "教室", "那间"],
          en: "A: Is anyone in that classroom? · B: Yes, quite a few students are sitting in it.",
          why: "After verb + <span class=\"han\">着</span> comes the person or thing that is there, usually not a specific one: <span class=\"han\">不少学生</span>." },
        { t: "pick", ctx: [["A", "你家楼下＿＿一个人，是你朋友吗？"], ["B", "是，他来找我玩。"]], opts: ["站着", "站", "着站"],
          en: "A: Someone is standing downstairs at your place. Is he your friend? · B: Yes, he has come to play with me.",
          why: "Location + verb + <span class=\"han\">着</span> + person: <span class=\"han\">站<b>着</b>一个人</span>." }
      ]
    },
    {
      id: "duoexcl", zh: "程度副词“多”", en: "多 in exclamations", short: "多好啊 · 多没意思啊", vis: "duoexcl",
      formulas: [
        { cap: "exclamation", parts: [["多", "m"], ["adjective", "f"], ["（啊）！", ""]] },
        { cap: "with a subject", parts: [["subject", ""], ["多", "m"], ["adjective phrase", "f"], ["（啊）！", ""]] }
      ],
      rule: "Put <span class=\"han\">多</span> before a description to express a strong reaction. <span class=\"han\">多好看啊！</span> means “How nice it looks!”",
      note: "You can use a longer description such as <span class=\"han\">多没意思啊！</span> (“How boring!”). <span class=\"han\">啊</span> often comes at the end of the exclamation.",
      steps: [
        ["React with 多", "<span class=\"han\">多好看啊！</span> means “How nice it looks!”"],
        ["Use a longer description", "<span class=\"han\">你一个人在这儿多没意思啊！</span> means “It’s so boring for you here on your own!”"],
        ["React to an idea", "<span class=\"han\">我们一起去多好啊！</span> means “How nice it would be to go together!”"],
        ["Use it in conversation", "<span class=\"han\">别买了，这块手表多贵啊！</span> means “Don’t buy it. This watch is so expensive!”"]
      ],
      examples: [
        { zh: "你|nǐ · 一个人|yí ge rén · 在这儿|zài zhèr · 多|duō|m · 没意思|méi yìsi|f · 啊|a · ！", en: "It's so boring for you to be here on your own!", tag: "多没意思" },
        { zh: "我们|wǒmen · 一起|yìqǐ · 去|qù · 多|duō|m · 好|hǎo|f · 啊|a · ！", en: "How great it would be if we went together!", tag: "多好" },
        { zh: "多|duō|m · 好看|hǎokàn|f · 啊|a · ！ · 买|mǎi · 这|zhè · 件|jiàn|w · 吧|ba · 。", en: "How nice it looks! Buy this one.", tag: "多好看" },
        { zh: "一个人|yí ge rén · 过年|guònián · 多|duō|m · 没意思|méi yìsi|f · 啊|a · ！", en: "It's so boring to celebrate the Spring Festival alone!", tag: "lesson title" },
        { zh: "你|nǐ · 这|zhè · 本|běn|w · 书|shū · 多|duō|m · 新|xīn|f · 啊|a · ！", en: "Your book is so new!", tag: "多新" },
        { zh: "你看|nǐ kàn · ， · 孩子们|háizimen · 多|duō|m · 高兴|gāoxìng|f · 啊|a · ！", en: "Look how happy the children are!", tag: "多高兴" },
        { zh: "别|bié · 买|mǎi · 了|le · ， · 这|zhè · 块|kuài|w · 手表|shǒubiǎo · 多|duō|m · 贵|guì|f · 啊|a · ！", en: "Don't buy it, this watch is so expensive!", tag: "多贵" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你这本书＿＿啊！"], ["B", "是很新，可能没人爱看吧。"]], opts: ["多新", "新多", "多少新"],
          en: "A: Your book is so new! · B: Yes, it's very new. Maybe nobody likes reading it.",
          why: "B answers <span class=\"han\">是很新</span>, so A said “so new!”: <b class=\"han\">多</b> + adjective, <span class=\"han\">多新啊</span>." },
        { t: "pick", ctx: [["A", "你看，孩子们＿＿啊！"], ["B", "是啊，他们最喜欢在外边玩了。"]], opts: ["多高兴", "高兴多", "多少高兴"],
          en: "A: Look how happy the children are! · B: Yes, they love playing outside most of all.",
          why: "<b class=\"han\">多</b> goes before the adjective: <span class=\"han\">多高兴啊</span>." },
        { t: "pick", ctx: [["A", "别买了，这块手表＿＿！"], ["B", "没关系，你喜欢就买。"]], opts: ["多贵啊", "贵多啊", "多贵吗"],
          en: "A: Don't buy it, this watch is so expensive! · B: It doesn't matter, if you like it, buy it.",
          why: "An exclamation: <b class=\"han\">多</b> + adjective + <span class=\"han\">啊</span>. <span class=\"han\">吗</span> would make it a question." },
        { t: "order", ctx: [["A", "今年我一个人在北京过年。"], ["B", "＿＿！跟我们一起过吧。"]], parts: ["一个人|yí ge rén", "过年|guònián", "多|duō", "没意思|méi yìsi", "啊|a"],
          en: "A: This year I'm spending the Spring Festival in Beijing on my own. · B: It's so boring to celebrate alone! Spend it with us.",
          why: "Subject first, then <span class=\"han\">多</span> + <span class=\"han\">没意思</span> + <span class=\"han\">啊</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["我们一起去多好啊！", "我们多一起去好啊！", "我们一起去好啊多！"],
          en: "How great it would be if we went together!",
          why: "<span class=\"han\">多</span> sits right before the adjective <span class=\"han\">好</span>, and <span class=\"han\">啊</span> closes the sentence." },
        { t: "pick", ctx: [["A", "你看这件衣服，＿＿！买这件吧。"], ["B", "好，我去试试。"]], opts: ["多好看啊", "好看多啊", "多少好看啊"],
          en: "A: Look at this one, how nice it is! Buy this one. · B: OK, I'll go and try it on.",
          why: "<b class=\"han\">多</b> + adjective + <span class=\"han\">啊</span>: <span class=\"han\">多好看啊</span>." },
        { t: "pick", say: "In which sentence does 多 mean “how …!”?", ctx: [], opts: ["这儿多漂亮啊！", "他二十多岁了。", "我买了很多水果。"],
          en: "How beautiful it is here!",
          why: "In an exclamation, <span class=\"han\">多</span> before an adjective means a very high degree. <span class=\"han\">二十多</span> means “a bit over twenty”, and <span class=\"han\">很多</span> means “a lot of”." },
        { t: "order", ctx: [["A", "明天我们去爬山吧。"], ["B", "好啊，＿＿！"]], parts: ["我们|wǒmen", "一起|yìqǐ", "去|qù", "多|duō", "好|hǎo", "啊|a"],
          en: "A: Let's go climbing tomorrow. · B: Great, how nice it will be to go together!",
          why: "The action <span class=\"han\">我们一起去</span> is the subject, then <span class=\"han\">多好啊</span>." }
      ]
    },
    {
      id: "fuhequ", zh: "复合趋向补语", en: "Combining direction words with 来 and 去", short: "走上去 · 拿出来 · 站起来", vis: "fuhequ",
      formulas: [
        { cap: "compound direction", parts: [["verb", ""], ["上 下 进 出 回 过", "f"], ["来 / 去", "m"]] },
        { cap: "place", parts: [["verb", ""], ["direction", "f"], ["place", "p"], ["来 / 去", "m"]] },
        { cap: "thing before", parts: [["verb", ""], ["direction", "f"], ["thing", "p"], ["来 / 去", "m"]] },
        { cap: "thing after", parts: [["verb", ""], ["direction", "f"], ["来 / 去", "m"], ["thing", "p"]] }
      ],
      rule: "Use two direction words after a verb to show both the path and the point of view. In <span class=\"han\">跑上来</span>, <span class=\"han\">上</span> shows upward movement and <span class=\"han\">来</span> shows movement towards the point of view.",
      note: "A place goes before <span class=\"han\">来</span> or <span class=\"han\">去</span>, as in <span class=\"han\">走出教室去</span>. A thing can appear before or after, as in <span class=\"han\">买回一些菜来</span> and <span class=\"han\">找出来一个本子</span>. <span class=\"han\">站起来</span> means “stand up.”",
      steps: [
        ["Put two directions after the verb", "In <span class=\"han\">跑上来</span>, <span class=\"han\">跑</span> is the action, <span class=\"han\">上</span> is the path, and <span class=\"han\">来</span> points towards the speaker in this example."],
        ["Use 去 to move away", "<span class=\"han\">我们走上去吧。</span> means “Let’s walk up.” The movement is away from where the speakers are now."],
        ["Use 起来 for getting up", "<span class=\"han\">他就站起来了。</span> means “He stood up right away.”"],
        ["Put a place before 来 or 去", "In <span class=\"han\">走出教室去了</span>, <span class=\"han\">教室</span> goes between <span class=\"han\">出</span> and <span class=\"han\">去</span>."],
        ["Place a thing on either side", "In <span class=\"han\">买回一些菜来</span>, the vegetables come before <span class=\"han\">来</span>. In <span class=\"han\">找出来一个本子</span>, the notebook comes after <span class=\"han\">来</span>."]
      ],
      examples: [
        { zh: "她|tā · 经常|jīngcháng · 跑|pǎo · 上|shàng|f · 来|lái|m · 找|zhǎo · 我|wǒ · 玩|wán · 。", en: "She often runs up to play with me.", tag: "toward me" },
        { zh: "楼|lóu · 不|bù · 高|gāo · ， · 我们|wǒmen · 走|zǒu · 上|shàng|f · 去|qù|m · 吧|ba · 。", en: "The building isn't tall. Let's walk up.", tag: "away from me" },
        { zh: "一|yì · 听到|tīngdào · 老师|lǎoshī · 叫|jiào · 他的名字|tā de míngzi · ， · 他|tā · 就|jiù · 站|zhàn · 起来|qǐlái|m · 了|le · 。", en: "As soon as he heard the teacher call his name, he stood up.", tag: "起来" },
        { zh: "同学们|tóngxuémen · 都|dōu · 走|zǒu · 出|chū|f · 教室|jiàoshì|p · 去|qù|m · 了|le · 。", en: "The students have all walked out of the classroom.", tag: "place before 去" },
        { zh: "妈妈|māma · 让|ràng · 我|wǒ · 买|mǎi · 回|huí|f · 一些菜|yìxiē cài|p · 来|lái|m · 。", en: "Mum asked me to buy some vegetables and bring them back.", tag: "thing before 来" },
        { zh: "白家月|Bái Jiāyuè · 从|cóng · 书包里|shūbāo li · 找|zhǎo · 出|chū|f · 来|lái|m · 一|yí|n · 个|ge|w · 漂亮|piàoliang · 的|de · 本子|běnzi|p · 。", en: "Bai Jiayue found a pretty notebook in her school bag and took it out.", tag: "thing after 来" },
        { zh: "我|wǒ · 买|mǎi · 了|le · 点儿|diǎnr · 药|yào · ， · 现在|xiànzài · 给|gěi · 她|tā · 送|sòng · 过|guò|f · 去|qù|m · 。", en: "I bought some medicine and I'm taking it over to her now.", tag: "away from me" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "小雪呢？她不去商场吗？"], ["B", "她早都＿＿了，在楼下等我们呢。"]], opts: ["走下去", "走下来", "走上去"],
          en: "A: Where's Xiaoxue? Isn't she going to the mall? · B: She went down ages ago, she's waiting for us downstairs.",
          why: "We are upstairs and she has gone down, away from us: <span class=\"han\">走下<b>去</b></span>." },
        { t: "pick", ctx: [["A", "包里是什么东西，快＿＿吧。"], ["B", "就是些吃的、喝的，还能有什么？"]], opts: ["拿出来", "拿出去", "拿进来"],
          en: "A: What's in the bag? Take it out, quick. · B: Just some food and drinks, what else could there be?",
          why: "The things come out of the bag toward the speaker, who wants to see them: <span class=\"han\">拿出<b>来</b></span>." },
        { t: "pick", ctx: [["A", "家月病了，我买了点儿药，现在给她＿＿。"], ["B", "你等我一下，我跟你一起过去。"]], opts: ["送过去", "送过来", "送上来"],
          en: "A: Jiayue is ill. I bought some medicine and I'm taking it over to her now. · B: Wait for me, I'll go over with you.",
          why: "The medicine goes from the speaker to Jiayue, away from the speaker: <span class=\"han\">送过<b>去</b></span>. B's <span class=\"han\">过去</span> points the same way." },
        { t: "order", ctx: [["A", "同学们呢？"], ["B", "下课了，＿＿了。"]], parts: ["他们|tāmen", "都|dōu", "走|zǒu", "出|chū", "教室|jiàoshì", "去|qù"],
          en: "A: Where are the students? · B: Class is over, they've all walked out of the classroom.",
          why: "A place goes <b>before</b> <span class=\"han\">去</span>: <span class=\"han\">走出<b>教室</b>去</span>." },
        { t: "pick", ctx: [["A", "楼不高，我们＿＿吧。"], ["B", "好，走吧。"]], opts: ["走上去", "走去上", "上走去"],
          en: "A: The building isn't tall, let's walk up. · B: OK, let's go.",
          why: "Verb first, then the direction word, then <span class=\"han\">来 / 去</span>: <span class=\"han\">走上去</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["同学们都走出教室去了。", "同学们都走出去教室了。", "同学们都走教室出去了。"],
          en: "The students have all walked out of the classroom.",
          why: "A place sits between the direction word and <span class=\"han\">去</span>: <span class=\"han\">走出教室去</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["白家月从书包里找出来一个本子。", "白家月从书包里找来出一个本子。", "白家月从书包里出来找一个本子。"],
          en: "Bai Jiayue found a notebook in her school bag and took it out.",
          why: "The order is verb + <span class=\"han\">出</span> + <span class=\"han\">来</span>. A thing can follow <span class=\"han\">来</span>: <span class=\"han\">找出来一个本子</span>." },
        { t: "order", ctx: [["A", "老师叫他的名字了吗？"], ["B", "叫了，＿＿。"]], parts: ["他|tā", "就|jiù", "站|zhàn", "起来|qǐlái", "了|le"],
          en: "A: Did the teacher call his name? · B: Yes, and he stood up right away.",
          why: "<span class=\"han\">起来</span> goes right after the verb: <span class=\"han\">站起来了</span>." },
        { t: "pick", ctx: [["A", "你在楼上吗？我有东西给你。"], ["B", "在，你＿＿吧。"]], opts: ["拿上来", "拿上去", "拿下来"],
          en: "A: Are you upstairs? I have something for you. · B: Yes, bring it up.",
          why: "B is upstairs, so bringing it up moves toward B, the speaker: <span class=\"han\">拿上<b>来</b></span>." }
      ]
    }
  ]
},
{
  n: 15, zh: "我想再去一次中国", py: "Wǒ xiǎng zài qù yí cì Zhōngguó", en: "I want to go to China again",
  points: [
    {
      id: "cishu1", zh: "动量补语（1）", en: "Counting how many times with 次", short: "去过一次 · 见了两次", vis: "cishu1",
      formulas: [
        { cap: "how many times", parts: [["verb", ""], ["number + 次", "f"]] },
        { cap: "place / name after", parts: [["verb", ""], ["number + 次", "f"], ["place / name", "p"]] },
        { cap: "place / name before", parts: [["verb", ""], ["place / name", "p"], ["number + 次", "f"]] }
      ],
      rule: "Use a number plus <span class=\"han\">次</span> to count occurrences. The count often follows the verb and any <span class=\"han\">了</span> or <span class=\"han\">过</span> attached to it: <span class=\"han\">见了两次</span> means “met twice,” and <span class=\"han\">去过一次</span> means “have been once.”",
      note: "With some names and place names, both orders work. <span class=\"han\">去过一次北京</span> and <span class=\"han\">去过北京一次</span> both mean “have been to Beijing once.”",
      steps: [
        ["Count the occurrences", "In <span class=\"han\">去过一次</span>, <span class=\"han\">一次</span> tells you the person has been there once."],
        ["Try two orders with a place name", "<span class=\"han\">安妮去过一次北京</span> and <span class=\"han\">安妮去过北京一次</span> both mean “Annie has been to Beijing once.”"],
        ["Try two orders with a person’s name", "<span class=\"han\">李文见了杨同乐两次</span> and <span class=\"han\">李文见了两次杨同乐</span> both say Li Wen met Yang Tongle twice."]
      ],
      examples: [
        { zh: "我|wǒ · 想|xiǎng · 去|qù · 中国|Zhōngguó · ， · 虽然|suīrán · 去过|qùguo · 一次|yí cì|f · ， · 但是|dànshì · 很|hěn · 想|xiǎng · 再|zài · 去|qù · 一次|yí cì|f · 。", en: "I want to go to China. I've been once, but I really want to go again.", tag: "verb + 一次" },
        { zh: "安妮|Ānnī · 去过|qùguo · 一次|yí cì|f · 北京|Běijīng|p · 。", en: "Annie has been to Beijing once.", tag: "place after" },
        { zh: "安妮|Ānnī · 去过|qùguo · 北京|Běijīng|p · 一次|yí cì|f · 。", en: "Annie has been to Beijing once.", tag: "place before" },
        { zh: "李文|Lǐ Wén · 见|jiàn · 了|le · 杨同乐|Yáng Tónglè|p · 两次|liǎng cì|f · 。", en: "Li Wen met Yang Tongle twice.", tag: "name before" },
        { zh: "李文|Lǐ Wén · 见|jiàn · 了|le · 两次|liǎng cì|f · 杨同乐|Yáng Tónglè|p · 。", en: "Li Wen met Yang Tongle twice.", tag: "name after" },
        { zh: "你|nǐ · 去过|qùguo · 一次|yí cì|f · 上海|Shànghǎi|p · ， · 觉得|juéde · 怎么样|zěnmeyàng · ？", en: "You've been to Shanghai once. What did you think of it?", tag: "place after" },
        { zh: "我|wǒ · 吃过|chīguo · 一次|yí cì|f · ， · 很|hěn · 好吃|hǎochī · 。", en: "I've had it once. It was delicious.", tag: "verb + 一次" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你去过＿＿上海，觉得怎么样？"], ["B", "很不错，吃得好，玩得好。"]], opts: ["一次", "次一", "一个"],
          en: "A: You've been to Shanghai once. What did you think? · B: It was great. The food was good and we had fun.",
          why: "Number + <b class=\"han\">次</b> goes after the verb (<span class=\"han\">去过一次</span>), and a place name like 上海 can follow it." },
        { t: "pick", ctx: [["A", "安妮来过＿＿我们家，她知道怎么走。"], ["B", "好，我跟安妮一起过去。"]], opts: ["两次", "两个", "两"],
          en: "A: Annie has been to our home twice, she knows the way. · B: OK, I'll go over with Annie.",
          why: "How many times is <b>number + 次</b>: <span class=\"han\">来过两次</span>. A number alone or <span class=\"han\">个</span> can't count times." },
        { t: "pick", ctx: [["A", "你吃过北京烤鸭吗？"], ["B", "我吃过＿＿，很好吃。"]], opts: ["一次", "一个", "次一"],
          en: "A: Have you had Peking duck? · B: I've had it once. It was delicious.",
          why: "<span class=\"han\">吃过<b>一次</b></span>: the number comes first, then <span class=\"han\">次</span>, right after the verb." },
        { t: "pick", say: "李文见了杨同乐两次。 Which other order is also correct?", ctx: [], opts: ["李文见了两次杨同乐。", "李文两次见了杨同乐。", "李文见两次了杨同乐。"],
          en: "Li Wen met Yang Tongle twice.",
          why: "杨同乐 is a person's name, so it can go before or after <span class=\"han\">两次</span>. In both orders here, <span class=\"han\">两次</span> comes after <span class=\"han\">见了</span>." },
        { t: "order", ctx: [["A", "你去过中国吗？"], ["B", "去过一次，＿＿。"]], parts: ["我|wǒ", "很|hěn", "想|xiǎng", "再|zài", "去|qù", "一次|yí cì"],
          en: "A: Have you been to China? · B: Once, and I really want to go again.",
          why: "<span class=\"han\">我很想再去<b>一次</b></span>: <span class=\"han\">一次</span> goes after the verb <span class=\"han\">去</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["安妮去过一次北京。", "安妮一次去过北京。", "安妮去过北京次一。"],
          en: "Annie has been to Beijing once.",
          why: "Number + <span class=\"han\">次</span> goes after the verb. With a place name, <span class=\"han\">去过一次北京</span> and <span class=\"han\">去过北京一次</span> are both fine." },
        { t: "pick", ctx: [["A", "你去过几次北京？"], ["B", "我去过＿＿北京。"]], opts: ["三次", "三个", "三天"],
          en: "A: How many times have you been to Beijing? · B: I've been to Beijing three times.",
          why: "<span class=\"han\">几次</span> asks how many times, so the answer is <span class=\"han\">三次</span>." }
      ]
    },
    {
      id: "cishu2", zh: "动量补语（2）", en: "Where the object goes when you count with 次", short: "吃一次烤鸭 · 找他一次", vis: "cishu2",
      formulas: [
        { cap: "thing", parts: [["verb", ""], ["number + 次", "f"], ["noun object", "p"]] },
        { cap: "pronoun", parts: [["verb", ""], ["pronoun", "p"], ["number + 次", "f"]] }
      ],
      rule: "A noun like <span class=\"han\">电话</span> usually follows the count: <span class=\"han\">打两次电话</span> means “make two phone calls.” A personal pronoun normally comes before the count: <span class=\"han\">找他一次</span> means “go and see him once.”",
      note: "Place words like <span class=\"han\">这儿</span> and <span class=\"han\">那儿</span> normally come before the count too: <span class=\"han\">来过这儿两次</span>. Place names like <span class=\"han\">北京</span> can appear on either side in examples from this lesson.",
      steps: [
        ["Put a noun like 烤鸭 after the count", "<span class=\"han\">再吃一次烤鸭</span> means “have roast duck one more time.”"],
        ["Put a personal pronoun before the count", "In <span class=\"han\">找他一次</span>, <span class=\"han\">他</span> comes before <span class=\"han\">一次</span>."],
        ["Put 这儿 before the count", "In <span class=\"han\">安妮来过这儿两次</span>, <span class=\"han\">这儿</span> comes before <span class=\"han\">两次</span>. It means “Annie has been here twice.”"]
      ],
      examples: [
        { zh: "因为|yīnwèi · 我|wǒ · 想|xiǎng · 再|zài · 吃|chī · 一次|yí cì|f · 烤鸭|kǎoyā|p · ， · 再|zài · 喝|hē · 一次|yí cì|f · 奶茶|nǎichá|p · 。", en: "Because I want to have roast duck and bubble tea once more.", tag: "thing after" },
        { zh: "我|wǒ · 想|xiǎng · 找|zhǎo · 他|tā|p · 一次|yí cì|f · 。", en: "I want to go and see him once.", tag: "pronoun before" },
        { zh: "安妮|Ānnī · 来过|láiguo · 这儿|zhèr|p · 两次|liǎng cì|f · 。", en: "Annie has been here twice.", tag: "这儿 before" },
        { zh: "我们|wǒmen · 见|jiàn · 了|le · 她|tā|p · 两次|liǎng cì|f · ， · 还|hái · 去|qù · 了|le · 一次|yí cì|f · 她家|tā jiā · 。", en: "We saw her twice, and also went to her home once.", tag: "pronoun before" },
        { zh: "我|wǒ · 每个星期|měi ge xīngqī · 给|gěi · 家里|jiāli · 打|dǎ · 两次|liǎng cì|f · 电话|diànhuà|p · 。", en: "I phone home twice a week.", tag: "thing after" },
        { zh: "就|jiù · 下过|xiàguo · 一次|yí cì|f · 雪|xuě|p · 。", en: "It has only snowed once.", tag: "thing after" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "你们去北京的时候见到一雪姐姐了吗？"], ["B", "我们见了＿＿两次，还去了一次她家。"]], opts: ["她", "过", "一次"],
          en: "A: Did you see Yixue when you went to Beijing? · B: We saw her twice, and also went to her home once.",
          why: "A pronoun goes <b>before</b> the <span class=\"han\">次</span> phrase: <span class=\"han\">见了<b>她</b>两次</span>." },
        { t: "order", ctx: [["A", "＿＿？"], ["B", "我每个星期给家里打两次电话。"]], parts: ["你|nǐ", "每个星期|měi ge xīngqī", "给家里|gěi jiāli", "打|dǎ", "几次|jǐ cì", "电话|diànhuà"],
          en: "A: How many times a week do you phone home? · B: I phone home twice a week.",
          why: "电话 is a thing, so it goes after the <span class=\"han\">次</span> phrase: <span class=\"han\">打几次电话</span>." },
        { t: "order", ctx: [["A", "＿＿？"], ["B", "就下过一次雪。我觉得今年没有去年冷。"]], parts: ["今年|jīnnián", "下过|xiàguo", "几次|jǐ cì", "雪|xuě"],
          en: "A: How many times has it snowed this year? · B: Only once. I think this year isn't as cold as last year.",
          why: "雪 is a thing, so it goes after the <span class=\"han\">次</span> phrase: <span class=\"han\">下过几次雪</span>." },
        { t: "pick", ctx: [["A", "你为什么还想去北京？"], ["B", "因为我想再＿＿。"]], opts: ["吃一次烤鸭", "吃烤鸭一次", "一次吃烤鸭"],
          en: "A: Why do you want to go to Beijing again? · B: Because I want to have roast duck once more.",
          why: "烤鸭 is a thing, so it usually goes after <span class=\"han\">一次</span>: <span class=\"han\">吃一次烤鸭</span>." },
        { t: "pick", ctx: [["A", "你认识王先生吗？"], ["B", "不认识，但是我想找＿＿，有事问他。"]], opts: ["他一次", "一次他", "次他一"],
          en: "A: Do you know Mr Wang? · B: No, but I want to go and see him once. I have something to ask him.",
          why: "<span class=\"han\">他</span> is a pronoun, so it goes before the <span class=\"han\">次</span> phrase: <span class=\"han\">找他一次</span>." },
        { t: "pick", say: "Which sentence is correct?", ctx: [], opts: ["安妮来过这儿两次。", "安妮来过两次这儿。", "安妮两次来过这儿。"],
          en: "Annie has been here twice.",
          why: "<span class=\"han\">这儿</span> is a place word and comes before <span class=\"han\">两次</span>." },
        { t: "order", ctx: [["A", "你喝过奶茶吗？"], ["B", "＿＿，很好喝。"]], parts: ["我|wǒ", "喝过|hēguo", "两次|liǎng cì", "奶茶|nǎichá"],
          en: "A: Have you had bubble tea? · B: I've had bubble tea twice. It's very nice.",
          why: "奶茶 is a thing, so it goes after the <span class=\"han\">次</span> phrase: <span class=\"han\">喝过两次奶茶</span>." },
        { t: "pick", ctx: [["A", "你给妈妈打电话了吗？"], ["B", "打了，我昨天给她打了＿＿。"]], opts: ["两次电话", "电话两次", "两电话次"],
          en: "A: Did you phone Mum? · B: Yes, I phoned her twice yesterday.",
          why: "电话 is a thing: <span class=\"han\">打了<b>两次</b>电话</span>." }
      ]
    },
    {
      id: "youshu", zh: "“有”字句（2）", en: "有 to ask about an amount or say how long it has been", short: "有10岁 · 有一年", vis: "youshu",
      formulas: [
        { cap: "reach an amount", parts: [["subject", ""], ["有", "m"], ["number + measure word", "f"]] },
        { cap: "ask", parts: [["subject", ""], ["有", "m"], ["number + measure word", "f"], ["吗", ""]] },
        { cap: "this long without", parts: [["subject", ""], ["有", "m"], ["time", "f"], ["没 + verb", "p"], ["了", ""]] }
      ],
      rule: "Use <span class=\"han\">有</span> with an amount to ask whether something reaches that number. <span class=\"han\">你女儿今年有10岁了吗？</span> means “Has your daughter turned ten yet?”",
      note: "If the amount has not been reached, you can answer <span class=\"han\">没有</span>. With a length of time followed by <span class=\"han\">没</span> and a verb, <span class=\"han\">有</span> can say how long something hasn’t happened. <span class=\"han\">我有一个月没给家里打电话了</span> means “It’s been a month since I last called home.”",
      steps: [
        ["Use 有 to ask if an age has been reached", "<span class=\"han\">你女儿今年有10岁了吗？</span> means “Has your daughter turned ten yet?”"],
        ["Use 有 to ask about a price", "<span class=\"han\">飞北京的机票有8000块钱吗？</span> means “Does a plane ticket to Beijing cost as much as 8,000 yuan?” Answer <span class=\"han\">没有</span> if it costs less."],
        ["Say how long it has been since something happened", "<span class=\"han\">我有一个月没给家里打电话了。</span> means “It’s been a month since I last called home.”"]
      ],
      examples: [
        { zh: "你|nǐ · 有|yǒu|m · 一年|yì nián|f · 没|méi · 回国|huí guó · 了|le · 吧|ba · ？", en: "It must be a year since you went back to your home country?", tag: "time" },
        { zh: "你女儿|nǐ nǚ'ér · 今年|jīnnián · 有|yǒu|m · 10岁|shí suì|f · 了|le · 吗|ma · ？", en: "Is your daughter ten this year?", tag: "age" },
        { zh: "我|wǒ · 有|yǒu|m · 一个月|yí ge yuè|f · 没|méi · 给家里|gěi jiāli · 打|dǎ · 电话|diànhuà · 了|le · 。", en: "I haven't phoned home for a month.", tag: "time" },
        { zh: "飞北京的机票|fēi Běijīng de jīpiào · 有|yǒu|m · 8000块钱|bāqiān kuài qián|f · 吗|ma · ？", en: "Is a plane ticket to Beijing as much as 8,000 yuan?", tag: "price" },
        { zh: "你男朋友|nǐ nánpéngyou · 有|yǒu|m · 30岁|sānshí suì|f · 了|le · 吗|ma · ？", en: "Is your boyfriend thirty yet?", tag: "age" },
        { zh: "我们两个|wǒmen liǎng ge · 有|yǒu|m · 一年|yì nián|f · 没|méi · 见|jiàn · 了|le · 吧|ba · ？", en: "It must be a year since the two of us last saw each other?", tag: "time" }
      ],
      quiz: [
        { t: "pick", ctx: [["A", "飞北京的机票＿＿8000块钱吗？"], ["B", "没有，现在机票便宜。"]], opts: ["有", "在", "比"],
          en: "A: Is a plane ticket to Beijing as much as 8,000 yuan? · B: No, tickets are cheap now.",
          why: "<b class=\"han\">有</b> + amount asks whether the price reaches 8,000. The answer <span class=\"han\">没有</span> says it doesn't." },
        { t: "order", ctx: [["A", "你男朋友＿＿？"], ["B", "没有，他今年29岁，比我还小一岁呢。"]], parts: ["今年|jīnnián", "有|yǒu", "30岁|sānshí suì", "了|le", "吗|ma"],
          en: "A: Is your boyfriend thirty this year? · B: No, he's 29 this year, a year younger than me.",
          why: "<span class=\"han\">有</span> + age asks if he has reached thirty: <span class=\"han\">今年有30岁了吗？</span>" },
        { t: "order", ctx: [["A", "我们两个＿＿？"], ["B", "是啊，一年没见，你还是那样。"]], parts: ["有|yǒu", "一年|yì nián", "没|méi", "见|jiàn", "了|le", "吧|ba"],
          en: "A: It must be a year since we last saw each other? · B: Yes, a year, and you haven't changed.",
          why: "<span class=\"han\">有</span> + time + <span class=\"han\">没</span> + verb + <span class=\"han\">了</span>: a whole year without meeting." },
        { t: "pick", ctx: [["A", "你＿＿一年没回国了吧？"], ["B", "是啊，我很想家。"]], opts: ["有", "在", "给"],
          en: "A: It must be a year since you went home? · B: Yes, I really miss home.",
          why: "<b class=\"han\">有一年</b>: the time has reached a whole year." },
        { t: "pick", say: "Which sentence says “I haven't phoned home for a month”?", ctx: [], opts: ["我有一个月没给家里打电话了。", "我一个月有给家里打电话了。", "我没一个月有给家里打电话。"],
          en: "I haven't phoned home for a month.",
          why: "<span class=\"han\">有</span> + time comes first, then <span class=\"han\">没</span> + verb, and <span class=\"han\">了</span> at the end." },
        { t: "pick", ctx: [["A", "你女儿今年＿＿10岁了吗？"], ["B", "没有，她今年9岁。"]], opts: ["有", "在", "给"],
          en: "A: Is your daughter ten this year? · B: No, she's nine this year.",
          why: "<b class=\"han\">有</b> + age asks whether she has reached ten." },
        { t: "pick", say: "What does 有 do in 你女儿今年有10岁了吗？", ctx: [], opts: ["It asks whether she has reached ten", "It says she owns ten things", "It compares her with someone"],
          en: "Is your daughter ten this year?",
          why: "<span class=\"han\">有</span> + number + measure word means reaching a certain amount." }
      ]
    }
  ]
}
    ]
  };
})();
