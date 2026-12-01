/* 原则补充：目标 / 好处 / 代价（进攻 attack、计算 calculation、残局理论 endtheory） */
(function () { window.PRINCIPLE_EXTRA = window.PRINCIPLE_EXTRA || {}; Object.assign(window.PRINCIPLE_EXTRA, {
  a1: {
    zh: { goal: `先让中心“关上门”，再放心地去侧翼打对方的王。`, benefit: `对方没法用中心反击来打断你，进攻的子不会被切断，自己的王也安全。`, cost: `锁住中心要花时间，对方可能趁机先易位、加固王，或者自己先在另一翼动手。` },
    en: { goal: `Shut the door in the center first, so you can attack on the wing without worrying.`, benefit: `They can't break your attack with a central counter; your attackers stay connected and your king stays safe.`, cost: `Locking the center takes moves; they may use them to tuck their king away or start their own wing attack first.` },
  },
  a2: {
    zh: { goal: `用兵去撞对方王前的兵，给自己的车和后打开通向王的路。`, benefit: `一条打开的直线（g 线、h 线）能让车后直接冲到王身边，进攻一下子变快变狠。`, cost: `推出去的兵不能后退，自己的王前也被削弱；进攻没成功，这些洞会留到残局。` },
    en: { goal: `Use pawns to crash into the pawns shielding their king and open a road for your rooks and queen.`, benefit: `One open file (g or h) lets your heavy pieces reach the king directly; the attack becomes fast and dangerous.`, cost: `Pawns can't move back; your own king's cover is weakened too, and if the attack fizzles those holes stay into the endgame.` },
  },
  a3: {
    zh: { goal: `用象换掉 h7 兵，把对方的王拉出来，再用马和后连续将军杀王。`, benefit: `条件都满足时，常常直接将杀，或者把象连本带利赢回来，一盘棋几步就结束。`, cost: `少一个条件就只是白送一个象；算错了，你在少子的情况下继续下，很难翻身。` },
    en: { goal: `Give the bishop on h7 to drag their king out, then hunt it with knight and queen checks.`, benefit: `When all conditions hold it often mates outright or wins the bishop back with interest, ending the game in a few moves.`, cost: `Miss one condition and you've just given away a bishop; a miscalculation leaves you a piece down with little hope.` },
  },
  a4: {
    zh: { goal: `找出撑起对方王城的那一个子，把它换掉、赶走或吃掉。`, benefit: `防守一下子塌掉，原来算不通的杀棋突然成立，往往不用很多子就能突破。`, cost: `常常要用好子去换、甚至弃子；如果对方还有第二个防守者，你只是白白丢了子力。` },
    en: { goal: `Find the one piece holding their king's defense together, then trade, chase or capture it.`, benefit: `The defense collapses at once; mates that didn't work suddenly do, often without needing many pieces.`, cost: `It often costs a good piece or a sacrifice; if a second defender remains, you've simply lost material.` },
  },
  a5: {
    zh: { goal: `中局有异色格象时，把进攻集中在自己象控制的那种颜色上。`, benefit: `对方的象永远守不住那些格子，你等于多一个进攻者，攻王常常很顺利。`, cost: `进攻一旦打不下来、换到残局，异色格象很容易和棋，你的优势可能就没了。` },
    en: { goal: `With opposite-colored bishops in the middlegame, aim your attack at squares of your bishop's color.`, benefit: `Their bishop can never defend those squares, so it's like having an extra attacker; king attacks go smoothly.`, cost: `If the attack stalls and pieces come off, opposite bishops tend to draw the endgame and your edge can vanish.` },
  },
  a6: {
    zh: { goal: `趁对方王还没易位，赶快打开中心，让车后直接打王。`, benefit: `王在中心又挡着自己的车，打开 d、e 线往往很快就能赢子或将杀。`, cost: `打开中心常要弃兵；对方如果及时易位，你少一个兵，自己的中心也变得空荡。` },
    en: { goal: `While their king hasn't castled, open the center fast so rooks and queen can hit it directly.`, benefit: `A central king also blocks its own rooks; opening the d- and e-files often wins material or mates quickly.`, cost: `Opening the center often costs a pawn; if they castle in time, you're a pawn down with a hollow center.` },
  },
  a7: {
    zh: { goal: `弃子前先问三个问题，确认用子力换来的东西真的够本。`, benefit: `好的弃子能赢下整盘棋；三问能挡掉那些“看着漂亮、其实不成立”的冲动弃子。`, cost: `三问要花时间，快棋里会吃紧；太谨慎还可能错过真正能赢的弃子。` },
    en: { goal: `Before sacrificing, ask three questions to make sure what you get is worth what you give.`, benefit: `A sound sacrifice can win the game; the three questions filter out flashy sacrifices that don't actually work.`, cost: `It costs clock time, which hurts in fast games; being too cautious can also mean missing a winning sacrifice.` },
  },
  c1: {
    zh: { goal: `先列出 2–4 个候选着，再一个一个算，而不是想到哪步算哪步。`, benefit: `不容易漏掉最好的棋，也不会把同一个想法反复算好几遍。`, cost: `列候选要先花几秒；如果列的候选里本来就没有好棋，后面算得再细也没用。` },
    en: { goal: `List 2–4 candidate moves first, then calculate them one at a time instead of wandering.`, benefit: `You rarely miss the best move and you don't calculate the same idea several times.`, cost: `Listing takes a few seconds; and if the best move isn't on your list, careful calculation won't find it.` },
  },
  c2: {
    zh: { goal: `每条变化算到局面安静（没有将军、白吃、直接威胁）再下结论。`, benefit: `不会在“我刚吃了子”的那一刻停下，漏掉对方下一步的反吃或将军。`, cost: `算得更深更费时间；变化太长时还容易把局面看糊，所以要知道何时该停。` },
    en: { goal: `Calculate each line until the position is quiet (no checks, free captures or direct threats), then judge it.`, benefit: `You won't stop right after your capture and miss their recapture or check on the next move.`, cost: `Deeper lines take more time and blur in your head, so you also need to know when to stop.` },
  },
  c3: {
    zh: { goal: `每条变化里都替对方走他最好的一步，而不是你希望他走的那步。`, benefit: `你的计划经得起强手的回应，不会在 1600 以上被一步好棋打回原形。`, cost: `会让你更保守，有时放弃那些对方很可能看不到、实战中能得分的陷阱。` },
    en: { goal: `In every line, give your opponent his best reply, not the one you hope he plays.`, benefit: `Your plans survive strong answers, so one good reply doesn't wreck you above 1600.`, cost: `It makes you more cautious and you may skip practical traps that the opponent would likely fall for.` },
  },
  c4: {
    zh: { goal: `算到最后时，在脑子里把整个局面重新摆一遍：每个子在哪、哪些格子被控制。`, benefit: `能发现“那个子早就走开了”之类的错觉，结论更可靠。`, cost: `很耗脑力，需要长期练习（比如盲棋）；在时间紧的时候很难做得完整。` },
    en: { goal: `At the end of a line, rebuild the whole position in your head: where every piece is, which squares are covered.`, benefit: `You catch illusions like "that piece already moved", so your verdict is much more reliable.`, cost: `It's mentally tiring and takes long practice (e.g. blindfold work); under time pressure it's hard to do fully.` },
  },
  c5: {
    zh: { goal: `把每个候选着都算到底，再用物质、王的安全、子力活跃三把尺子比较终点局面。`, benefit: `选的是“最后哪个局面最好”，而不是“哪一步看起来最漂亮”，判断更稳。`, cost: `需要把几条变化都算完并记住；比较的尺子也可能互相矛盾，难以取舍。` },
    en: { goal: `Calculate each candidate to its end, then compare the end positions on material, king safety and activity.`, benefit: `You pick the best final position, not the prettiest-looking move, so your choices are steadier.`, cost: `You must finish and remember several lines; the yardsticks can also disagree, making the choice hard.` },
  },
  c6: {
    zh: { goal: `每条变化只算一次，给出“好 / 坏 / 不清楚”的结论，记住就往下走。`, benefit: `省下大量时间，是避免超时、避免最后几步乱走的最直接办法。`, cost: `如果第一次算错了又不回头看，错误会被带到底；需要信任自己的第一次计算。` },
    en: { goal: `Calculate each line once, give it a verdict (good / bad / unclear), remember it and move on.`, benefit: `It saves a lot of time and is the most direct cure for losing on time or rushing the last moves.`, cost: `If the first calculation was wrong and you never look back, the error stays; you must trust your first pass.` },
  },
  c7: {
    zh: { goal: `确认只有一步合理的棋（必须吃回、必须应将）时，就马上走。`, benefit: `把省下的时间存起来，留给后面真正需要思考的关键时刻。`, cost: `走得太快可能漏看一步中间着或更好的应将方式；“唯一着”要先确认真的是唯一。` },
    en: { goal: `When you've confirmed there's only one sensible move (a forced recapture, answering check), play it right away.`, benefit: `You bank the time for the critical moments later in the game that really need thought.`, cost: `Moving too fast can miss an in-between move or a better way to meet check; make sure it really is the only move.` },
  },
  et1: {
    zh: { goal: `兵在第七横排、王在兵前时，用“搭桥”把王走出来，让兵升变。`, benefit: `这是车残局里最重要的赢棋方法，学会了，多一个兵的车残局就能稳稳拿下。`, cost: `步骤要一步不差地记住；走错顺序会让对方长将或拖成和棋，边线兵也不适用。` },
    en: { goal: `With the pawn on the 7th and your king in front, "build a bridge" to free the king and queen the pawn.`, benefit: `It's the key winning method in rook endings; know it and a pawn-up rook ending becomes a reliable win.`, cost: `The steps must be exact; the wrong order lets them check forever or draw, and it doesn't work with a rook pawn.` },
  },
  et2: {
    zh: { goal: `少一个兵时，用车守住第三横排，兵一推上来就退到底线从后面将军。`, benefit: `一个本来会输的车残局，只靠一个简单方法就能稳稳守和。`, cost: `只是守和，没有赢的机会；防守方的王必须站在兵前，被切断了这个方法就不灵。` },
    en: { goal: `When a pawn down, hold the third rank with your rook, then drop back and check from behind once the pawn advances.`, benefit: `A rook ending that should lose becomes a safe draw with one simple method.`, cost: `It only draws, with no winning chances, and it fails if your king is cut off and not in front of the pawn.` },
  },
  et3: {
    zh: { goal: `用车占住一条直线或横排，把对方的王隔在兵的另一边。`, benefit: `对方的王过不来帮忙，你的王和兵就能放心前进，赢棋容易得多。`, cost: `车守着这条线就不能做别的事，对方的车可能趁机从后面将军或去吃你的兵。` },
    en: { goal: `Put your rook on a file or rank that keeps their king on the far side of the pawn.`, benefit: `Their king can't come back to help, so your king and pawn advance freely and the win gets much easier.`, cost: `While your rook guards that line it can't do anything else; their rook may check from behind or attack your pawn.` },
  },
  et4: {
    zh: { goal: `车对兵时先数步数：兵几步升变，车和王几步能拦住。`, benefit: `靠数数而不是凭感觉，能准确知道是能赢、能和，还是该赶紧换掉。`, cost: `数错一步结果就完全相反；兵走得太远时，可能只能用车换兵，得到和棋。` },
    en: { goal: `In rook vs pawn, count first: how many moves until it queens, how many for your rook and king to stop it.`, benefit: `Counting instead of guessing tells you exactly whether it's a win, a draw, or time to give the rook.`, cost: `Miscount by one move and the result flips; if the pawn is too far, you may only be able to give up the rook for it.` },
  },
  et5: {
    zh: { goal: `后对第七横排的兵时，先看兵在哪条线，再用将军和牵制把王逼到兵前。`, benefit: `中心兵和马前兵通常能赢；知道哪条线能赢，就不会在和棋局面里浪费时间。`, cost: `象前兵和边线兵常有逼和陷阱，一不小心就把赢棋走成和棋。` },
    en: { goal: `Against a pawn on the 7th, check which file it's on, then use checks and pins to force the king in front of it.`, benefit: `Center and knight pawns usually lose for the defender; knowing which files win saves time in drawn cases.`, cost: `Bishop and rook pawns hide stalemate tricks, so one careless move can turn a win into a draw.` },
  },
  et6: {
    zh: { goal: `把马残局当兵残局来下：走活王，推外侧通路兵。`, benefit: `马跑得慢、顾不了两边，多一个兵或一个外侧通路兵常常就能赢。`, cost: `马残局计算很绕，马的跳法容易漏看；对方的马堵住通路兵时，就很难推进。` },
    en: { goal: `Play a knight ending like a pawn ending: activate the king and push the outside passer.`, benefit: `Knights are slow and can't cover both wings, so an extra pawn or an outside passer often wins.`, cost: `Knight lines are tricky to calculate and jumps are easy to miss; a knight blockading the passer makes progress hard.` },
  },
  et7: {
    zh: { goal: `只剩象和边线兵时，先看象的颜色能不能控制升变格。`, benefit: `防守方能把看似必输的残局守和；进攻方能提前避开这种白费力气的局面。`, cost: `进攻方多一个象也赢不了，如果早早换光兵，优势就白白丢掉了。` },
    en: { goal: `With only a bishop and a rook pawn, check whether the bishop's color controls the queening square.`, benefit: `The defender can save a "lost" ending; the attacker can avoid steering into a dead draw.`, cost: `For the attacker, a whole extra bishop can't win; trading pawns too early throws the advantage away.` },
  },
  et8: {
    zh: { goal: `后残局里推通路兵，同时把自己的王藏好，躲开对方的长将。`, benefit: `通路兵越往前，对方的后越要分心看住它，你常常能赢兵或者找到杀王的将军。`, cost: `后的将军很多，王一暴露就会被长将成和；推兵时自己的王也可能变得不安全。` },
    en: { goal: `In queen endings, push your passed pawn while hiding your king from perpetual check.`, benefit: `The further the passer goes, the more their queen gets tied down; you often win it outright or find mating checks.`, cost: `Queens give endless checks; an exposed king lets them force a perpetual draw, and pushing the pawn can leave your king bare.` },
  },
}); })();
