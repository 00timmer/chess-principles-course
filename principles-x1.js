(function () {
  window.PRINCIPLE_EXTRA = window.PRINCIPLE_EXTRA || {};
  Object.assign(window.PRINCIPLE_EXTRA, {
    // ===== Opening =====
    o1: {
      zh: { goal: `占住或盯住棋盘中间的四个格子，让自己的子活动空间最大。`, benefit: `你的子能快速支援两翼，对方的马象找不到好位置，常常要被兵赶来赶去。`, cost: `中心兵冲得太远会变成靶子，对方可以从侧面攻击它；守住中心也要花子力。` },
      en: { goal: `Own or watch the four middle squares so your pieces have the most room.`, benefit: `Your pieces can swing to either side fast, and the opponent’s knights and bishops get pushed off good squares.`, cost: `Over-pushed center pawns become targets the opponent can attack from the side, and holding the center ties up pieces.` }
    },
    o2: {
      zh: { goal: `用最少的步数让马和象都参加战斗。`, benefit: `子力多的一方能先发动进攻，也更容易挡住对方的进攻，王也能早点易位。`, cost: `只顾出子容易忽略对方的威胁，或把子放到容易被兵赶走的格子，反而浪费步数。` },
      en: { goal: `Get knights and bishops into the game in as few moves as possible.`, benefit: `The side with more pieces out can start an attack first, defend more easily, and castle sooner.`, cost: `Rushing pieces out can make you miss the opponent’s threats or put pieces where pawns kick them, wasting the time you wanted to save.` }
    },
    o3: {
      zh: { goal: `先把位置最确定的马放好，象等兵形清楚后再决定去哪。`, benefit: `少走冤枉路：马一步到位，象也不会放错斜线后还要再挪一次。`, cost: `马太早出来可能挡住c兵或f兵；象晚出，有时会错过最好的斜线或被对方先牵制。` },
      en: { goal: `Put the knights on their sure squares first and wait to see where the bishops belong.`, benefit: `Fewer wasted moves: knights land in one go, and bishops don’t need a second move after picking the wrong diagonal.`, cost: `An early knight can block the c- or f-pawn, and a late bishop may miss its best diagonal or let the opponent pin first.` }
    },
    o4: {
      zh: { goal: `把王藏到兵后面的角落，同时把车带出来。`, benefit: `王不怕中心打开后的将军，车也能马上去中间开放线作战。`, cost: `易位后对方知道王在哪，可以集中进攻那一翼；太早易位也让对方先决定怎么攻。` },
      en: { goal: `Tuck the king into a corner behind pawns and bring a rook toward the center.`, benefit: `The king is safe when the center opens, and the rook is ready for central files right away.`, cost: `Once castled, the opponent knows where to aim and can mass an attack on that side; castling too early also commits before you see their plan.` }
    },
    o5: {
      zh: { goal: `让后先待在家里，等小子出来后再上场。`, benefit: `后不会被对方小子一边追一边出子，你也不会因为逃后而落后好几步。`, cost: `后待太久，可能错过真正的战术机会；后不出，车也连不起来。` },
      en: { goal: `Keep the queen home until the minor pieces are out.`, benefit: `The opponent can’t develop for free by chasing your queen, and you don’t lose several moves running with it.`, cost: `Keeping it home too long can miss a real tactic, and the rooks can’t connect until the queen moves.` }
    },
    o6: {
      zh: { goal: `开局每一步都让一个新的子参加战斗。`, benefit: `出子速度最快，到中局时你比对方多一两个子在战斗位置。`, cost: `机械执行会错过必须再走的情况，比如子被攻击、能吃子或能走出更好的位置。` },
      en: { goal: `Make each opening move bring a new piece into play.`, benefit: `You develop fastest and reach the middlegame with one or two more pieces in action than the opponent.`, cost: `Following it blindly means missing moves you must make again: escaping an attack, winning material, or reaching a clearly better square.` }
    },
    o7: {
      zh: { goal: `开局别为了一个边兵耽误出子和王的安全。`, benefit: `你不会落后好几步，也不会让后跑到角落被困，王不容易遭到突然袭击。`, cost: `有时对方真送了一个兵，你不吃就白白放过了一点优势。` },
      en: { goal: `Don’t trade development and king safety for a wing pawn.`, benefit: `You don’t fall several moves behind, your queen doesn’t get trapped offside, and your king avoids a sudden attack.`, cost: `Sometimes the pawn really is free, and refusing it gives away a small, safe advantage.` }
    },
    o8: {
      zh: { goal: `开局只走能占中心或给象开路的兵。`, benefit: `更多步数用来出子，王前和阵地里留下的弱格更少。`, cost: `少走兵有时会让对方的马象跳到烦人的格子上，或让自己的子被牵制。` },
      en: { goal: `In the opening, move only pawns that take the center or free a bishop.`, benefit: `More moves go to development, and fewer holes appear in your camp and around your king.`, cost: `Skipping a small pawn move can let an enemy knight or bishop land on an annoying square or set up a pin.` }
    },
    o9: {
      zh: { goal: `让两个车之间没有别的子，可以互相保护。`, benefit: `开局正式完成，车可以随时去开放线，底线也更安全。`, cost: `要花一步把后挪开，后可能被放到容易被攻击的格子。` },
      en: { goal: `Clear the back rank so the two rooks protect each other.`, benefit: `Development is complete, the rooks can take any open file, and your back rank is sturdier.`, cost: `It takes a move to shift the queen, and the queen may land on a square where it can be harassed.` }
    },
    o10: {
      zh: { goal: `出子时别让一个子堵住另一个子或该走的兵。`, benefit: `所有子都能顺利出来，不用之后再花步数把挡路的子挪开。`, cost: `有时最自然的格子正好会挡路，换个格子可能不够积极，需要提前多想一步。` },
      en: { goal: `Develop each piece without blocking another piece or a key pawn.`, benefit: `Every piece gets out smoothly, and you don’t spend later moves clearing the traffic jam.`, cost: `The most natural square sometimes blocks something, and the alternative may be less active; it takes extra planning.` }
    },
    o11: {
      zh: { goal: `每次对方走完，先弄明白他想干什么。`, benefit: `你能提前看到陷阱和威胁，不会被一步棋突然吃掉子或被将杀。`, cost: `每步都要多花时间，快棋里容易超时；有时会把普通的一步想得太复杂。` },
      en: { goal: `After every opponent move, figure out what it wants.`, benefit: `You see traps and threats coming and stop losing pieces or getting mated to a single move.`, cost: `It costs clock time every move, which hurts in fast games, and you may over-read a harmless move.` }
    },
    o12: {
      zh: { goal: `面对弃兵，先追上出子速度，别为一个兵死守。`, benefit: `你的王安全、子力跟上，对方弃兵换来的进攻就落空了。`, cost: `把兵还回去，等于放弃了多一兵的物质优势；判断错了还可能两头落空。` },
      en: { goal: `Against a gambit, catch up in development instead of clinging to the pawn.`, benefit: `With your king safe and pieces out, the attack they paid a pawn for fizzles.`, cost: `Returning the pawn gives up your extra material, and misjudging when to do it can leave you with neither pawn nor development.` }
    },

    // ===== Middlegame =====
    m1: {
      zh: { goal: `看兵的位置来决定在哪里作战、往哪里调子。`, benefit: `计划有方向，子力往同一处集中，不会东走一步西走一步。`, cost: `兵形一变计划就要跟着变；只看兵形可能忽略眼前的战术。` },
      en: { goal: `Read the pawns to decide where to fight and where your pieces go.`, benefit: `Your plan has a direction and your pieces gather in one place instead of drifting.`, cost: `When the pawns change, the plan must change too, and focusing on structure can blind you to an immediate tactic.` }
    },
    m2: {
      zh: { goal: `在自己空间更大的那一翼发动进攻。`, benefit: `子力调动更方便，进攻更快，对方在那一侧往往施展不开。`, cost: `对方也知道你会攻哪边，会提前加强防守，并在另一翼反击。` },
      en: { goal: `Attack on the side where your pawns give you more space.`, benefit: `Your pieces move more easily there, so the attack is faster and the opponent is cramped on that side.`, cost: `The opponent knows where you’ll attack, can reinforce in advance, and will counter on the other wing.` }
    },
    m3: {
      zh: { goal: `对方在侧翼进攻时，在中心打开局面反击。`, benefit: `对方攻王的子被切断或被拉回，进攻还没成形就失去力量。`, cost: `中心突破要准备，常常要弃兵或交换；时机晚了，对方的侧翼进攻会先到。` },
      en: { goal: `When they attack on a wing, hit back by opening the center.`, benefit: `Their attacking pieces get cut off or pulled back, so the attack loses force before it lands.`, cost: `A central break needs preparation and may cost a pawn or trades; if it comes too late, their wing attack arrives first.` }
    },
    m4: {
      zh: { goal: `双方王在不同侧时，用兵冲开对方王前的线。`, benefit: `兵冲上去能打开直线，让你的车和后直接攻王，进攻速度快。`, cost: `这是一场赛跑：你冲兵的同时对方也在冲，慢一步就可能先被将杀。` },
      en: { goal: `With kings on opposite sides, use pawns to rip open lines toward their king.`, benefit: `Advancing pawns opens files for your rooks and queen to hit the king directly, and fast.`, cost: `It’s a race: they storm too, and being one move slower can mean getting mated first.` }
    },
    m5: {
      zh: { goal: `把车放到没有兵挡着的直线，最好能打进对方第七横线。`, benefit: `车能吃掉对方没动过的兵，还能把王困在底线，常常直接赢子。`, cost: `车去进攻时自己底线可能空了；对方也能用自己的车来争夺这条线。` },
      en: { goal: `Put rooks on files with no pawns in the way, aiming for the opponent’s seventh rank.`, benefit: `A rook there eats unmoved pawns and traps the king on the back rank, often winning material.`, cost: `Your own back rank may be left empty, and the opponent can contest the file with their own rook.` }
    },
    m6: {
      zh: { goal: `给马找一个对方兵永远赶不走的好格子。`, benefit: `马在前哨上能控制对方阵地很多格子，常常比对方的象还强。`, cost: `建前哨要花好几步调马，还可能要用兵去支撑；对方也可以用小子把它换掉。` },
      en: { goal: `Find your knight a square that enemy pawns can never kick it from.`, benefit: `An outposted knight controls many squares in the enemy camp and often beats a bishop.`, cost: `Getting there takes several knight moves and maybe a pawn to support it, and the opponent can still trade it off with a minor piece.` }
    },
    m7: {
      zh: { goal: `根据手里是象还是马，决定把局面打开还是保持封闭。`, benefit: `你的子能发挥最大作用，对方的子则被局面限制住。`, cost: `打开或封闭局面要花步数和兵，有时打开后对方的子也一起活了。` },
      en: { goal: `Open or close the position depending on whether you hold bishops or knights.`, benefit: `Your pieces get their best working conditions while the opponent’s are hampered.`, cost: `Opening or closing takes moves and pawns, and opening lines can free the opponent’s pieces too.` }
    },
    m8: {
      zh: { goal: `保住两个象，并让局面打开，让它们发挥作用。`, benefit: `双象能控制两种颜色的格子，残局里尤其厉害，长期相当于多半个兵。`, cost: `为了保双象可能要多走几步躲马；局面封闭时双象没那么值钱，还可能拖慢出子。` },
      en: { goal: `Keep both bishops and open the position so they can work.`, benefit: `Two bishops cover both square colors and grow stronger toward the endgame, worth about half a pawn long term.`, cost: `Dodging knights to keep the pair costs moves, and in a closed position the pair is worth little and slows development.` }
    },
    m9: {
      zh: { goal: `把兵放在和自己象不同颜色的格子上，让象自由活动。`, benefit: `象不会被自己的兵堵住，兵和象还能分工控制两种颜色的格子。`, cost: `另一种颜色的格子没兵也没象控制，可能变成对方的好格子。` },
      en: { goal: `Put pawns on the color your bishop doesn’t use, so the bishop moves freely.`, benefit: `Your bishop isn’t blocked by its own pawns, and pawns and bishop share the work of covering both colors.`, cost: `The squares of the pawns’ color can end up covered by neither, giving the opponent good squares there.` }
    },
    m10: {
      zh: { goal: `找出对方守不住的兵和格子，长期针对它们。`, benefit: `对方的子被迫被动防守，你可能最后吃掉兵，或在弱格上放一个强子。`, cost: `围攻弱兵要花很多步，对方可能趁这段时间在别处发动反击。` },
      en: { goal: `Find pawns and squares the opponent can’t defend well, and target them over time.`, benefit: `Their pieces are tied to passive defense, and you may win the pawn or plant a strong piece on the weak square.`, cost: `Besieging a weakness takes many moves, giving the opponent time to start counterplay elsewhere.` }
    },
    m11: {
      zh: { goal: `领先时简化局面，落后时保留子力争取机会。`, benefit: `领先方子越少越好赢、越不容易出意外；落后方子多就有更多反击和陷阱。`, cost: `领先时换错了可能换进和棋残局；落后时躲交换可能让自己的子位置更差。` },
      en: { goal: `Simplify when ahead; keep pieces on when behind.`, benefit: `Ahead, fewer pieces means an easier win with fewer surprises; behind, more pieces mean more chances for counterplay and tricks.`, cost: `A careless trade can reach a drawn ending, and dodging trades when behind can leave your pieces on worse squares.` }
    },
    m12: {
      zh: { goal: `空间小时用交换腾出地方，空间大时保留子力继续压制。`, benefit: `被挤压的一方子力能喘口气；空间大的一方能让对方一直难受。`, cost: `被挤压时为了交换可能要接受别的弱点；空间大的一方避免交换可能要绕路浪费步数。` },
      en: { goal: `Trade when cramped; avoid trades when you have more space.`, benefit: `The cramped side gets breathing room, and the side with space keeps the opponent uncomfortable.`, cost: `Forcing trades when cramped may mean accepting other weaknesses, and dodging trades with more space can cost roundabout moves.` }
    },
    m13: {
      zh: { goal: `找出最没用的那个子，把它调到有用的位置。`, benefit: `整个阵型变强，没有明显计划时也有事可做，局面慢慢变好。`, cost: `调动一个子常要好几步，对方可能趁机先行动；有时忙着改善会忽略对方的威胁。` },
      en: { goal: `Find your least useful piece and reroute it to a useful square.`, benefit: `The whole position gets stronger, and you always have a sensible plan when nothing else is obvious.`, cost: `Rerouting can take several moves, giving the opponent time to act, and you may overlook their threats while busy improving.` }
    },
    m14: {
      zh: { goal: `先想对方最想做什么，然后提前阻止它。`, benefit: `对方的好计划落空，只能找次一等的办法，相当于你多走了一步。`, cost: `防守性的一步本身不推进你的计划；防得太多会让你变被动，错过自己进攻的时机。` },
      en: { goal: `Work out what the opponent most wants to do and stop it in advance.`, benefit: `Their best plan fails and they must settle for something worse, which is like gaining a move.`, cost: `A preventive move doesn’t advance your own plan, and too much prevention makes you passive and miss your attacking window.` }
    },
    m15: {
      zh: { goal: `攻王前先保证进攻的子比防守的子多。`, benefit: `进攻有足够力量突破，不会冲上去后半路没子可用。`, cost: `把子调到王翼要时间，别的地方可能空虚；对方看到你集结也会加强防守。` },
      en: { goal: `Make sure your attackers outnumber their king’s defenders before you strike.`, benefit: `The attack has enough force to break through instead of running out of pieces halfway.`, cost: `Bringing pieces over takes time and leaves other areas thin, and the opponent sees the buildup and reinforces.` }
    },
    m16: {
      zh: { goal: `保留威胁，让对方一直被牵着走，而不急着兑现。`, benefit: `对方的子被绑住防守，你能趁机改善其他子，最后得到更大的好处。`, cost: `拖太久，对方可能找到办法化解威胁，你手里的好处就没了。` },
      en: { goal: `Keep a threat hanging so the opponent stays tied down, instead of cashing it in.`, benefit: `Their pieces stay stuck defending while you improve the rest, often leading to a bigger gain later.`, cost: `Wait too long and they may find a way to defuse it, and the gain you had disappears.` }
    },
    m17: {
      zh: { goal: `对方的子打进你的阵地时，用交换或带先手追赶赶走它。`, benefit: `威胁被解除，你追赶的同时还在出子或改善位置，没有浪费步数。`, cost: `换后可能失去你自己的进攻力量；追赶时容易让自己的兵形变弱或漏掉别的威胁。` },
      en: { goal: `When an enemy piece invades, trade it off or chase it while gaining moves.`, benefit: `The threat is gone, and your chasing moves also develop or improve your pieces.`, cost: `Trading queens can kill your own attack, and chasing with pawns can weaken your structure or make you miss another threat.` }
    },
    m18: {
      zh: { goal: `用一步兵的冲击打开封闭的局面，让子力活起来。`, benefit: `原本没路可走的车、象有了开放线，你的计划可以真正展开。`, cost: `突破常要弃兵或准备好几步；打开局面后，对方的子也可能一起变活。` },
      en: { goal: `Use a pawn push to crack open a closed position and free your pieces.`, benefit: `Rooks and bishops that had nowhere to go suddenly get open lines, and your plan can start working.`, cost: `A break often costs a pawn or several preparatory moves, and opening lines may free the opponent’s pieces too.` }
    },
    m19: {
      zh: { goal: `找到一步好棋后，再花一点时间看有没有更好的。`, benefit: `常常能发现更强的将军、吃子或组合，把小优势变成大优势。`, cost: `会多花时间，快棋里可能超时；也可能因为想太多而放弃原本好的那步。` },
      en: { goal: `After finding a good move, spend a little more time looking for a better one.`, benefit: `You often find a stronger check, capture or combination, turning a small edge into a big one.`, cost: `It eats clock time, risky in fast games, and overthinking can lead you away from the good move you had.` }
    },
    m20: {
      zh: { goal: `让王前的兵留在原位，保持王的掩护。`, benefit: `王前没有弱格，对方的后和小子很难找到进攻的落脚点。`, cost: `不动王前兵，有时会被对方的象牵制，或王底线被闷杀；自己的王翼进攻也会少一个武器。` },
      en: { goal: `Leave the pawns in front of your king where they are, keeping its shield intact.`, benefit: `No holes appear near your king, so enemy queen and minor pieces find no landing squares.`, cost: `Never moving them can allow annoying pins or a back-rank mate, and you give up pawn pushes as an attacking weapon.` }
    },

    // ===== Tactics =====
    t1: {
      zh: { goal: `每一步先检查所有将军、吃子和威胁，不漏掉强制性的棋。`, benefit: `你能抓住对方的失误，也能看到对方给你设的陷阱。`, cost: `要花时间一一检查；有时会太迷恋强制走法，忘了安静的一步更好。` },
      en: { goal: `Check every check, capture and threat each move so no forcing move slips by.`, benefit: `You catch the opponent’s mistakes and spot the traps they set for you.`, cost: `Going through them all takes time, and you can get hooked on forcing moves when a quiet move is better.` }
    },
    t2: {
      zh: { goal: `尽量让每个子都有保护，同时找对方没保护的子。`, benefit: `你很少被捉双或闪击吃子，对方没保护的子则成为你的战术目标。`, cost: `给每个子都安排保护会让子力变被动；只盯着“有没有保护”会忽略子的活跃程度。` },
      en: { goal: `Keep your pieces protected and hunt for the opponent’s unprotected ones.`, benefit: `You rarely lose pieces to forks or discovered attacks, while their loose pieces become your targets.`, cost: `Guarding everything can make your pieces passive, and focusing only on protection can make you ignore activity.` }
    },
    t3: {
      zh: { goal: `别让王、后等大子排在同一条线上，提前避开。`, benefit: `对方没机会用牵制或串击赢走你的后或车。`, cost: `提前挪开要花一步，有时还得把子放到不太好的格子上。` },
      en: { goal: `Avoid lining up your king, queen and other big pieces on one line.`, benefit: `The opponent gets no chance to win your queen or rook with a pin or skewer.`, cost: `Stepping out of line costs a move and sometimes puts a piece on a worse square.` }
    },
    t4: {
      zh: { goal: `吃子前先算清楚攻击和保护的数量，确保交换后不吃亏。`, benefit: `你知道什么时候能安全吃子，也不会在一串交换后发现自己少了子。`, cost: `只数数量容易忽略子的价值差别和中间插入的将军；算错一个就会丢子。` },
      en: { goal: `Count attackers and defenders before capturing so the exchange comes out in your favor.`, benefit: `You know when a capture is safe and never end a trade sequence a piece down.`, cost: `Counting alone can miss value differences or an in-between check, and one miscount loses material.` }
    },
    t5: {
      zh: { goal: `找一步既将军又攻击另一个子的棋。`, benefit: `对方必须先应将，没时间救另一个子，你几乎一定能赢子。`, cost: `将军的子常常深入敌阵，如果对方能吃掉它或应将时反击，你可能反而丢子。` },
      en: { goal: `Find a move that checks the king and attacks another piece at once.`, benefit: `They must answer the check first, so the other piece usually falls.`, cost: `The checking piece is often deep in enemy territory; if it can be captured or the reply comes with a counterattack, you may lose material.` }
    },
    t6: {
      zh: { goal: `数保护者时，不把被牵制的子算进去，并利用它。`, benefit: `你能发现对方看似有保护、其实守不住的子，加大压力就能赢子。`, cost: `如果是“相对牵制”，对方可能不顾后面的子硬走，你算错就会吃亏。` },
      en: { goal: `Don’t count pinned pieces as defenders, and pile pressure on them.`, benefit: `You spot pieces that look defended but aren’t, and adding pressure wins material.`, cost: `In a relative pin the opponent may break it anyway by giving up what’s behind; misjudge that and you lose out.` }
    },
    t7: {
      zh: { goal: `领先时每一步先检查对方还有什么将军、威胁和陷阱。`, benefit: `把赢的局面稳稳赢下来，不会被一步将杀或捉双翻盘。`, cost: `过度小心会走得太慢，给对方时间组织防守；还会花掉更多用时。` },
      en: { goal: `When ahead, check the opponent’s checks, threats and tricks before every move.`, benefit: `You convert won positions safely instead of losing to one mate threat or fork.`, cost: `Too much caution makes you slow, gives them time to regroup, and eats clock time.` }
    },
    t8: {
      zh: { goal: `给王留一个能逃的格子，避免底线被将杀。`, benefit: `车和后可以放心离开底线去进攻，不怕突然的底线杀。`, cost: `要花一步走兵，而且推过的兵会在王旁边留下小弱点。` },
      en: { goal: `Give your king an escape square so it can’t be mated on the back rank.`, benefit: `Your rooks and queen can leave the back rank to attack without fearing a sudden mate.`, cost: `It costs a move, and the pushed pawn leaves a small weakness next to your king.` }
    }
  });
})();
