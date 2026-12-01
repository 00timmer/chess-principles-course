(function () {
  window.PRINCIPLE_EXTRA = window.PRINCIPLE_EXTRA || {};
  Object.assign(window.PRINCIPLE_EXTRA, {
    // ===== endgame =====
    e1: {
      zh: { goal: `把王从“需要保护的人”变成残局里一个能打仗的棋子。`, benefit: `王能吃掉对方的兵、护送自己的兵升变，相当于多了一个子在帮忙。`, cost: `王走到前面要花好几步；如果还有车后在，王可能被将军甚至被将杀。` },
      en: { goal: `Turn the king from something you protect into a working piece.`, benefit: `It eats enemy pawns and escorts your own to promotion, like having an extra piece on the board.`, cost: `Marching it takes several moves, and with major pieces still on it can walk into checks or even mate.` }
    },
    e2: {
      zh: { goal: `把通路兵一步步推向底线，变成后。`, benefit: `对方的子被迫去拦兵，被拴住不能干别的；兵一旦升变，基本就赢了。`, cost: `兵走得太远、没人保护，就会被吃掉；推兵的这几步，对方也可能在别处反击。` },
      en: { goal: `Advance the passed pawn toward promotion.`, benefit: `Enemy pieces get stuck blocking it and can’t do anything else; if it queens, the game is usually won.`, cost: `A pawn pushed too far without support gets picked off, and the tempi spent may let the opponent counterattack elsewhere.` }
    },
    e3: {
      zh: { goal: `让车待在通路兵后面的直线上，既推兵也管兵。`, benefit: `兵每前进一格，车的活动范围就更大；对方的车却只能被动挡在兵前面。`, cost: `车绑在这条直线上，别处的兵可能没人守；把车调到兵后面也要花步数。` },
      en: { goal: `Put the rook on the file behind the passed pawn.`, benefit: `Each pawn step gives the rook more room, while the enemy rook is stuck passively in front of the pawn.`, cost: `The rook is tied to that file, other pawns may go undefended, and getting it there costs moves.` }
    },
    e4: {
      zh: { goal: `用远离其他兵的通路兵把对方的王引开。`, benefit: `对方的王跑去拦兵时，你的王趁机吃掉另一边的兵，往往直接赢。`, cost: `为了做出外部通路兵，常常要先换掉兵或花时间；如果对方能用子拦住，它就没那么值钱。` },
      en: { goal: `Use a far-away passer to drag the enemy king off.`, benefit: `While their king chases it, your king walks in and eats pawns on the other wing, often winning outright.`, cost: `Creating it usually costs trades or time, and if an enemy piece can stop it cheaply, it is worth much less.` }
    },
    e5: {
      zh: { goal: `用对王的站位逼对方的王让路。`, benefit: `抢到对王，你的王就能前进、对方的王被迫后退，决定兵残局的胜负。`, cost: `要准确数格子和算谁先走，一步走错，对王就送给对方，赢棋变和棋。` },
      en: { goal: `Use the opposition to force the enemy king to give way.`, benefit: `Holding it lets your king advance while theirs must step back, which decides most pawn endings.`, cost: `It needs exact counting of squares and tempi; one careless move hands the opposition over and a win becomes a draw.` }
    },
    e6: {
      zh: { goal: `先算清楚关键格在哪，再抢先把王走到那里。`, benefit: `王一旦站上关键格，不管谁走都能赢，不用再算复杂变化。`, cost: `要先记住关键格的位置；为了抢格子，可能要放弃别的兵或让对方的王乘机反击。` },
      en: { goal: `Identify the key squares and get your king onto one first.`, benefit: `Once there the ending wins no matter who is to move, with no long calculation needed.`, cost: `You must know where the key squares are, and racing for them may cost other pawns or allow counterplay.` }
    },
    e7: {
      zh: { goal: `快速判断王能不能追上兵，不用一步步数。`, benefit: `几秒钟就知道该推兵还是该换子，省时间也少算错。`, cost: `只适用于“王追兵”的简单情况；有挡路的子或兵时，正方形会给出错误答案。` },
      en: { goal: `Know at a glance whether the king catches the pawn.`, benefit: `In seconds you know whether to race or to trade, saving clock time and counting errors.`, cost: `It only covers a bare king-vs-pawn race; with blockers or other pieces around, the square gives a wrong answer.` }
    },
    e8: {
      zh: { goal: `认清边线兵很难赢，提前选对方案。`, benefit: `落后时知道跑到角落就能守和；领先时会避免只剩边线兵的残局。`, cost: `领先方要放弃一些“看起来赢”的换子；守方如果太晚到角落，这条就救不了你。` },
      en: { goal: `Recognise that a rook pawn rarely wins and plan around it.`, benefit: `The defender knows the corner draws; the attacker knows to avoid simplifying into a lone rook pawn.`, cost: `The stronger side must skip some trades that look winning, and a defender who reaches the corner too late gets no help.` }
    },
    e9: {
      zh: { goal: `把多兵一侧变成一个真正的通路兵。`, benefit: `通路兵会拴住对方的王或子，常常直接决定残局胜负。`, cost: `推兵会留下空格和弱兵；如果推得太早或顺序错，对方能拦住并吃兵。` },
      en: { goal: `Turn a pawn majority into an actual passed pawn.`, benefit: `The new passer ties down their king or pieces and often decides the ending.`, cost: `Advancing creates holes and weak pawns; pushed too early or in the wrong order, they get blocked and won.` }
    },
    e10: {
      zh: { goal: `在棋盘两边各制造一个弱点，让对方顾不过来。`, benefit: `对方的子不能同时守两边，迟早有一处被突破，赢下兵或棋局。`, cost: `制造第二个弱点要花很多步，还可能削弱自己的兵；对方也有时间组织防守。` },
      en: { goal: `Create a second weakness far from the first so the defence is stretched.`, benefit: `Their pieces can’t guard both sides at once, so one of them eventually cracks.`, cost: `Making the second weakness takes many moves, may loosen your own pawns, and gives them time to regroup.` }
    },
    e11: {
      zh: { goal: `优势时先把所有子摆到最好的位置，再动手。`, benefit: `等真正出击时对方已无反击机会，赢得稳、少出意外。`, cost: `会花掉时钟时间；拖太久可能撞上五十回合规则，或给对方时间建立堡垒。` },
      en: { goal: `When ahead, improve every piece before striking.`, benefit: `By the time you act the opponent has no counterplay, so the win is safe and calm.`, cost: `It burns clock time, and dawdling too long can run into the 50-move rule or let them build a fortress.` }
    },
    e12: {
      zh: { goal: `用换子和留兵（或反过来）把局面引向对自己有利的残局。`, benefit: `领先方更容易升变赢棋；落后方换光兵后，常常多一个子也赢不了。`, cost: `为了换子可能要让出好位置或主动权；落后方换兵太着急，也可能先丢掉子。` },
      en: { goal: `Steer trades toward the endgame that suits your material.`, benefit: `The side ahead keeps pawns to promote; the side behind can draw once the pawns are gone.`, cost: `Forcing trades may cost good squares or the initiative, and a rushed pawn trade can drop a piece instead.` }
    },
    e13: {
      zh: { goal: `记住异色格象残局容易和棋，用它来救棋或避开它。`, benefit: `落后一两个兵时，换成异色象往往能守和。`, cost: `领先方因此要放弃一些顺手的换子；如果还有车后在，异色象反而会让进攻方更强。` },
      en: { goal: `Use the drawish nature of opposite-colored bishops, or avoid it.`, benefit: `A pawn or two down, steering into opposite bishops often saves the game.`, cost: `The stronger side has to pass on convenient trades, and with other pieces on, opposite bishops can help the attacker instead.` }
    },
    e14: {
      zh: { goal: `让车去进攻兵、切断对方的王，而不是只守着。`, benefit: `积极的车让对方疲于防守，常常能把一个兵的劣势守和，甚至反败为胜。`, cost: `车离开后，自己的兵可能没人保护；有时为了让车活跃要主动送一个兵。` },
      en: { goal: `Use the rook to attack pawns and cut off the king rather than guard.`, benefit: `An active rook keeps the opponent busy and often saves a pawn-down ending or even turns it around.`, cost: `Your own pawns may drop while the rook is away, and sometimes you must give a pawn to activate it.` }
    },
    // ===== practical =====
    r1: {
      zh: { goal: `把思考时间花在真正决定胜负的那几步上。`, benefit: `关键时刻有时间算清楚，不会因为时间不够走出大错。`, cost: `平常的步子要快走，偶尔会走出不够精确的棋；判断哪步“关键”本身也可能看错。` },
      en: { goal: `Spend your thinking time on the moves that decide the game.`, benefit: `You have time to calculate properly when it matters instead of blundering in a rush.`, cost: `Routine moves get played faster and sometimes less accurately, and you can misjudge which moments are critical.` }
    },
    r2: {
      zh: { goal: `时间不够时优先不输棋，而不是找最好的棋。`, benefit: `避开大部分“时间紧张时的漏看”，把局面平稳带到下一步。`, cost: `安全的棋往往不是最强的，可能错过赢棋机会，或让对方慢慢扩大优势。` },
      en: { goal: `Under time pressure, prioritise not losing over finding the best move.`, benefit: `You avoid most time-trouble blunders and keep the game alive move by move.`, cost: `Safe moves are rarely the strongest, so you may miss wins or let the opponent slowly improve.` }
    },
    r3: {
      zh: { goal: `根据比分选择局面：领先就求稳，落后就制造混乱。`, benefit: `领先方少给对方翻盘机会；落后方让对方更容易出错。`, cost: `领先方简化时可能把赢棋换成和棋；落后方乱来可能输得更快。` },
      en: { goal: `Choose the kind of position that fits the score: calm when ahead, messy when behind.`, benefit: `The leader gives fewer swindle chances; the trailer gives the opponent more ways to go wrong.`, cost: `Simplifying carelessly can turn a win into a draw, and complicating recklessly can lose faster.` }
    },
    r4: {
      zh: { goal: `局面差时也继续认真下，给对方出题。`, benefit: `这个水平对手常会犯错，坚持下去能救回不少和棋甚至赢棋。`, cost: `明显输的棋硬撑会花时间和精力，也可能让人越来越烦躁。` },
      en: { goal: `Keep playing seriously in bad positions and keep asking questions.`, benefit: `At this level opponents often slip, so fighting on saves many draws and even wins.`, cost: `Dragging out truly lost games costs time and energy and can be frustrating.` }
    },
    r5: {
      zh: { goal: `只根据棋盘上的局面做决定，不被对手的等级分吓住。`, benefit: `敢下正常、积极的棋，能抓住高手的失误。`, cost: `也会少一点对强手的警惕，可能没看出对方有更深的意图。` },
      en: { goal: `Decide from the position, not from the opponent’s rating.`, benefit: `You play normal, active chess and can punish a stronger player’s mistakes.`, cost: `You may also lose some caution and miss a deeper idea a strong player is setting up.` }
    },
    r6: {
      zh: { goal: `从每盘输棋里找出一个具体的错误并记下来。`, benefit: `同样的错误不再重复，进步比多下十盘还快。`, cost: `复盘要花时间，输棋后看自己的错误也不好受；只靠引擎可能学不到“为什么”。` },
      en: { goal: `Find and record one concrete mistake from every loss.`, benefit: `The same mistake stops repeating, which improves you faster than playing more games.`, cost: `It takes time, it’s unpleasant right after a loss, and leaning only on an engine can skip the "why".` }
    },
    r7: {
      zh: { goal: `用不同快慢的棋分别练习思考方法和反应速度。`, benefit: `慢棋养成好的思考习惯，快棋和习题提高直觉，两者互补。`, cost: `慢棋很花时间，下的盘数少；快棋下太多会养成乱走的坏习惯。` },
      en: { goal: `Use slow and fast games for different training purposes.`, benefit: `Slow games build a sound thinking routine; blitz and puzzles sharpen instinct.`, cost: `Slow games take a lot of time for few games, and too much blitz builds careless habits.` }
    },
    r8: {
      zh: { goal: `在走子前用几秒钟确认这步不会送子或被将杀。`, benefit: `能拦住大部分“想好了却漏看”的大错。`, cost: `每步多花几秒，快棋里会累积成时间压力；检查太机械也可能流于形式。` },
      en: { goal: `Spend a few seconds confirming the move doesn’t hang anything.`, benefit: `It catches most "decided, then blundered" mistakes.`, cost: `A few seconds per move adds up in fast games, and a mechanical check can become empty routine.` }
    },
    // ===== defense =====
    d1: {
      zh: { goal: `通过换子减少攻击你王的子力。`, benefit: `少了一个主攻子，对方的进攻常常就散了，你的王重新安全。`, cost: `换子可能打开一条线或让出好格子；如果你本来有反击机会，换子也会让它消失。` },
      en: { goal: `Reduce the number of pieces attacking your king by trading them.`, benefit: `Remove a key attacker and the attack often falls apart, leaving your king safe.`, cost: `A trade can open a line or concede a good square, and it may also kill your own counterplay.` }
    },
    d2: {
      zh: { goal: `防守时尽量用同时带威胁的棋。`, benefit: `对方要分心应付你的威胁，进攻节奏被打断。`, cost: `一心找“一步两用”的棋，可能挡不住最直接的威胁；积极走法也更容易算错。` },
      en: { goal: `Defend with moves that also create threats.`, benefit: `The attacker has to deal with your threats too, breaking their rhythm.`, cost: `Hunting for a dual-purpose move can leave the direct threat unanswered, and active moves are easier to miscalculate.` }
    },
    d3: {
      zh: { goal: `用更快的反击逼对方停下进攻。`, benefit: `对方被迫回防，进攻失去力量，有时你反而先赢。`, cost: `如果算错速度，对方先将杀你；反击时你的王本身更没人保护。` },
      en: { goal: `Use a faster counterattack to force the attacker back.`, benefit: `Their pieces must return to defend, the attack stalls, and sometimes you strike first.`, cost: `Misjudge the race and you get mated first; while you counter, your own king has fewer defenders.` }
    },
    d4: {
      zh: { goal: `让防守子的数量不少于进攻子。`, benefit: `数量够了，对方的进攻就冲不进来，不必冒险。`, cost: `把子调回王旁会变得被动，其他地方可能缺兵力，对方可以转去别处进攻。` },
      en: { goal: `Keep at least as many defenders as attackers near your king.`, benefit: `With enough defenders the attack simply can’t break through.`, cost: `Pulling pieces back makes you passive and can leave other areas thin, so they may switch targets.` }
    },
    d5: {
      zh: { goal: `让被攻击一侧的兵保持不动，不给对方开线机会。`, benefit: `对方的兵找不到“钩子”，很难打开直线进攻你的王。`, cost: `你在那一侧更被动，得靠子力防守；有时推兵反而能及时把局面封死。` },
      en: { goal: `Leave the pawns in front of your king where they are.`, benefit: `Their pawns find no hook, so opening lines toward your king is much harder.`, cost: `You become passive on that wing and must defend with pieces; occasionally a pawn push would have sealed it shut.` }
    },
    d6: {
      zh: { goal: `在线路打开之前，先把王挪到更安全的位置。`, benefit: `等对方打开直线时王已经不在那里，进攻扑空。`, cost: `花掉一两步时间；王离开原位也可能远离防守子，或走到另一条危险的线上。` },
      en: { goal: `Move the king to safety before the lines open.`, benefit: `When the files open, the king is no longer there and the attack hits air.`, cost: `It spends a tempo or two, and the king may leave its defenders or step onto another open line.` }
    },
    d7: {
      zh: { goal: `劣势时找一个对方永远攻不破的防守阵型，守成和棋。`, benefit: `即使少一个子或几个兵，也有机会拿到和棋。`, cost: `需要认识典型堡垒，局面完全被动；判断错了，对方慢慢就能破掉。` },
      en: { goal: `When worse, set up a position the opponent can never break.`, benefit: `It can draw even a piece or several pawns down.`, cost: `You must know the typical fortresses and sit totally passive; misjudge it and they eventually break in.` }
    },
    d8: {
      zh: { goal: `每挡住一个威胁后，再检查有没有下一个。`, benefit: `能发现组合里藏着的第二步，避免“挡了一个却输给后一个”。`, cost: `每步都要重新检查，花时间；在时间紧时会更吃力。` },
      en: { goal: `After meeting one threat, check for the next one.`, benefit: `You spot the hidden follow-up of a combination instead of losing to it.`, cost: `Re-checking every move costs time, which hurts most in time trouble.` }
    },
    // ===== structures =====
    st1: {
      zh: { goal: `趁中局子多时，用孤兵带来的空间和直线主动进攻。`, benefit: `子力更活跃，常能对王翼发动进攻或用 d4-d5 打开局面。`, cost: `子一换少，孤兵就成了长期弱点；为了保持进攻，常常不能随便换子。` },
      en: { goal: `Use the isolated pawn’s space and open files to attack while pieces remain.`, benefit: `Your pieces are more active, often enabling a kingside attack or the d4–d5 break.`, cost: `As pieces come off the pawn becomes a lasting weakness, so you can’t trade freely.` }
    },
    st2: {
      zh: { goal: `先用马堵住孤兵前面的格子，再换子进入残局。`, benefit: `孤兵被固定、对方失去活力，残局里可以集中火力吃掉它。`, cost: `这个计划慢，前期要承受对方的进攻压力；封锁的马也被绑在那个格子上。` },
      en: { goal: `Blockade the isolated pawn, then trade into an ending.`, benefit: `The pawn is frozen, the opponent loses energy, and in the endgame you can gang up on it.`, cost: `It’s a slow plan that means absorbing pressure early, and the blockading knight is tied to its square.` }
    },
    st3: {
      zh: { goal: `用较少的兵去冲对方较多的兵，给对方制造一个弱兵。`, benefit: `对方的 c 兵变成孤兵或落后兵，成为长期攻击目标。`, cost: `需要花很多步推兵，自己的后翼也会松动；对方可能趁机在王翼反击。` },
      en: { goal: `Advance fewer pawns into more to leave the opponent a weak pawn.`, benefit: `Their c-pawn becomes isolated or backward, a long-term target.`, cost: `It takes many moves, loosens your own queenside, and gives them time for kingside counterplay.` }
    },
    st4: {
      zh: { goal: `知道悬兵什么时候强、什么时候弱，据此选择计划。`, benefit: `持有方能用它们控制中心；对付方能让它们被固定后逐个攻击。`, cost: `持有方要一直照顾这两个兵，选错推兵时机就会变弱；对付方的计划慢，要防对方的突破。` },
      en: { goal: `Know when hanging pawns are strong or weak and plan accordingly.`, benefit: `Their owner controls the center; their opponent can fix and pick them off.`, cost: `The owner must constantly nurse them and a mistimed push weakens them; the attacker’s plan is slow and must watch for a break.` }
    },
    st5: {
      zh: { goal: `用 c4 和 e4 兵挡住对方的突破，让对方憋闷。`, benefit: `对方很难找到反击，白方可以慢慢加强局面。`, cost: `c4、e4 兵留下了 d4 等弱格；如果对方及时突破，包围就失效。` },
      en: { goal: `Use pawns on c4 and e4 to stop the opponent’s freeing breaks.`, benefit: `They struggle for counterplay, so you can improve slowly.`, cost: `The pawns leave holes such as d4, and if they break in time the bind collapses.` }
    },
    st6: {
      zh: { goal: `攻击兵链最后面没有兵保护的那个兵。`, benefit: `底部一倒，整条兵链失去支撑，对方的中心就垮了。`, cost: `要花几步准备并会打开局面；如果对方能及时加固底部，进攻就白费。` },
      en: { goal: `Strike at the rear pawn of the chain, the one without pawn support.`, benefit: `Knock out the base and the whole chain loses support, so their center collapses.`, cost: `It takes several preparatory moves and opens the position, and if they reinforce the base the effort is wasted.` }
    },
    st7: {
      zh: { goal: `利用后翼多兵在残局里做出远方通路兵。`, benefit: `通路兵离双方的王都远，能把对方的王引开，残局容易赢。`, cost: `中局里它用处不大，换子进残局要时间；对方王翼多兵可能先发动进攻。` },
      en: { goal: `Turn a queenside majority into a far-away passed pawn in the endgame.`, benefit: `The passer is far from both kings, decoys theirs, and makes the ending easier to win.`, cost: `It does little in the middlegame, reaching the endgame takes time, and their kingside majority may attack first.` }
    },
    st8: {
      zh: { goal: `判断叠兵带来的好处是否大过它的弱点。`, benefit: `可能换来半开放线、象对或更多中心控制，让子力更活跃。`, cost: `叠兵走不灵活，残局里容易被攻击；如果补偿用不上，就只剩下坏结构。` },
      en: { goal: `Weigh what doubled pawns give you against their weakness.`, benefit: `They can bring a half-open file, the bishop pair or more central control, making pieces livelier.`, cost: `They are clumsy and become targets in the endgame; if you can’t use the compensation, only the bad structure is left.` }
    },
    st9: {
      zh: { goal: `让对方的兵停在你的象能攻击的颜色上。`, benefit: `这些兵变成固定目标，象和王可以慢慢把它们吃掉。`, cost: `需要先封锁好兵，花时间；如果象被换掉或对方用兵突破，计划就落空。` },
      en: { goal: `Keep enemy pawns fixed on the color your bishop attacks.`, benefit: `They become permanent targets that bishop and king can collect.`, cost: `Fixing them takes time, and if your bishop is traded or they break free, the plan collapses.` }
    },
    st10: {
      zh: { goal: `先看中心是开放还是封闭，再决定是比出子还是冲侧翼兵。`, benefit: `选对计划，子力和兵都用在最有效的地方。`, cost: `判断错就很危险：中心还能打开时冲侧翼兵，自己的王会暴露。` },
      en: { goal: `Read whether the center is open or closed, then choose pieces or a wing pawn storm.`, benefit: `The right plan puts your pieces and pawns to their most effective use.`, cost: `Misread it and you pay: storming a wing while the center can still open exposes your own king.` }
    }
  });
})();
