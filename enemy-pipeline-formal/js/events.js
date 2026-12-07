/* Field transmissions. A choice applies its effects, then the epilogue
   stays on screen until the carrier is closed. */

(function (root) {
  const RAW = [
    {
      id: "event_dead_vessel",
      title: "廃棄された同業者",
      text: "暗号化された通信を傍受した。座標に向かうと、完全に沈黙した所属不明の素体が転がっていた。首のコネクタからはまだ微かに青いオイルが漏れている。…まだ使えそうな部品が残っているようだ。",
      choices: [
        {
          label: "バッテリーを奪う",
          flavor: "「同情は命を短くする。こいつの残機は俺が貰う」",
          effect_text: "HPを 15 回復する。",
          effects: [{ type: "heal", value: 15 }],
          result_text: "錆びついたラッチを引きちぎり、バッテリーを引き抜く。漏れ出した青いオイルが素体の装甲を焦がしたが、動力は確かに息を吹き返した。",
        },
        {
          label: "メモリーチップを引き抜く",
          flavor: "「死人に知る権利はない。情報は俺が有効活用してやる」",
          effect_text: "強力なカードを1枚得る。10 ダメージを受ける。",
          effects: [{ type: "take_damage", value: 10 }, { type: "add_card", rarity: "rare", value: 1 }],
          result_text: "チップを引き抜いた瞬間、防壁AIの罠（自己崩壊プロトコル）が作動した！強烈な電磁パルスが素体の光学系を焼き、切断の衝撃が幻肢痛となって操者の神経を激しく揺さぶる。だが、引き換えに貴重な戦術データを手に入れた。",
        },
        {
          label: "立ち去る",
          flavor: "「出来すぎた話だ。防壁AIの罠の匂いがする」",
          effect_text: "何もせず立ち去る。",
          effects: [{ type: "none" }],
          result_text: "罠の匂いしかしない。パンドラは無造作に踵を返し、そのガラクタを永遠の沈黙の中に置き去りにした。",
        },
      ],
    },
    {
      id: "event_junk_dealer",
      title: "闇のジャンク屋『ラットホール』",
      text: "違法なアナログ回線を通じて、ノイズまみれの音声が響く。『良い\u201d部品（レリック）\u201dが入ったぜ、操者。代金は…お前の素体の寿命でどうだ？』",
      choices: [
        {
          label: "寿命で支払う",
          flavor: "「安い取引だ。どうせ長く生かすつもりはない」",
          effect_text: "最大HPが 8 減少する。ランダムなレリックを獲得する。",
          effects: [{ type: "lose_max_hp", value: 8 }, { type: "add_relic", value: 1 }],
          result_text: "『毎度あり…』ノイズまみれの笑い声と共に、素体のシステム領域の一部が強制的に削り取られた。代償として、違法な強化パーツが、パイプライン経由で送り届けられてくる。",
        },
        {
          label: "通信を切る",
          flavor: "「あいにく、今日は持ち合わせがない」",
          effect_text: "何もせず立ち去る。",
          effects: [{ type: "none" }],
          result_text: "パンドラは無言でアナログ回線を物理的に切断した。ジャンク屋の舌打ちは、ノイズの海に消えていった。",
        },
      ],
    },
    {
      id: "event_supply_cache",
      title: "放棄された補給庫",
      text: "死線の配線を辿った先に、施設が放棄した旧世代の補給庫があった。錆びた棚には、打ち抜き済みのパンチカードの束と、封の切られていない予備電源が転がっている。監視の気配はない。",
      choices: [
        {
          label: "カードの束を持ち出す",
          flavor: "「誰の物でもなくなった備えだ。有効活用してやる」",
          effect_text: "ランダムなカードを2枚得る。",
          effects: [{ type: "add_card", value: 2 }],
          result_text: "束を解くと、孔の配列はどれも読み解ける形をしていた。使い古しの戦術ばかりだが、歯車は正直だ。嘘の混ざりようがない。",
        },
        {
          label: "予備電源で応急充電する",
          flavor: "「満タンとはいかないが、ないよりましだ」",
          effect_text: "HPを 8 回復する。",
          effects: [{ type: "heal", value: 8 }],
          result_text: "端子を噛ませると、鈍い唸りと共に動力へ少しずつ灯が戻った。長居は無用だ。充電が済む頃には、補給庫を後にしていた。",
        },
        {
          label: "立ち去る",
          flavor: "「タダの備えほど高い物はない」",
          effect_text: "何もせず立ち去る。",
          effects: [{ type: "none" }],
          result_text: "棚の埃ひとつ動かさずに踵を返した。置き忘れられた物には、置き忘れた側の都合が眠っている。",
        },
      ],
    },
    {
      id: "event_old_relay",
      title: "死んだ中継局",
      text: "地下の死線が束ねられた、旧式のアナログ中継局。施設に見捨てられて久しいが、主電源のランプだけがまだ鈍く明滅していた。銅線の束は太く、流れている電力は素体の応急充電の域を超えている。",
      choices: [
        {
          label: "主電源に直結する",
          flavor: "「焼ける端子は、焼けた分だけ取り戻せばいい」",
          effect_text: "HPを 20 回復する。最大HPが 4 減少する。",
          effects: [{ type: "heal", value: 20 }, { type: "lose_max_hp", value: 4 }],
          result_text: "絶縁の限界を超えた電力が装甲の内側を走り、焼けた端子と隔壁が二度と戻らない形で歪んだ。だが動力は確かに満ちた。失くしたはずの指先が、過負荷の残響でじんと痺れている。",
        },
        {
          label: "制御盤の戦術カードを抜き取る",
          flavor: "「先にここを使っていた奴の、置き土産だ」",
          effect_text: "ランダムなカードを1枚得る。5 ダメージを受ける。",
          effects: [{ type: "take_damage", value: 5 }, { type: "add_card", value: 1 }],
          result_text: "制御盤の奥に、打ち抜き済みの戦術カードが一枚残されていた。抜き取る指先に残留電荷が走り、装甲の表面を浅く弾いたが、孔の配列は無事に読み取れた。",
        },
        {
          label: "立ち去る",
          flavor: "「死んだ設備に、用はない」",
          effect_text: "何もせず立ち去る。",
          effects: [{ type: "none" }],
          result_text: "明滅するランプを背に、中継局を後にした。死んだ機械の夢に付き合う暇はない。",
        },
      ],
    },
    {
      id: "event_predecessor_box",
      title: "先代の操者の置き函",
      text: "施設の回収区画の隅に、名札の削り取られた金属函が積まれていた。先に死線を降りて、戻らなかった操者たちの私物だ。彼らが駆った素体ごと施設に回収され、廃棄待ちの遺品として置かれたままになっていたのだろう。函のひとつに、防衛機構の生きている気配があった。",
      choices: [
        {
          label: "防衛機構を解除して開ける",
          flavor: "「死人に断る口はない。…すまない」",
          effect_text: "強力なカードを1枚得る。最大HPが 3 減少する。",
          effects: [{ type: "lose_max_hp", value: 3 }, { type: "add_card", rarity: "rare", value: 1 }],
          result_text: "解除の代償に、函の焼却機構が作動し、掴んでいた腕部の装甲を焼いた。残ったのは、丁寧に孔を打ち抜かれた一枚の戦術カード。使い手の癖まで読み取れそうな、几帳面な配列だった。",
        },
        {
          label: "応急修理キットだけ貰う",
          flavor: "「せめて、残した物の役には立たせてやる」",
          effect_text: "HPを 12 回復する。",
          effects: [{ type: "heal", value: 12 }],
          result_text: "函の外側に括り付けられた修理キットは、まだ使えた。誰かが『次に来る奴』のために残した手際の良さが、装甲の継ぎ目を静かに塞いでいく。",
        },
        {
          label: "手を触れない",
          flavor: "「これは、俺が開けていい物じゃない」",
          effect_text: "何もせず立ち去る。",
          effects: [{ type: "none" }],
          result_text: "函の前で一度だけ頭を下げ、回収区画を後にした。死者の荷物は、死者のままがいい。",
        },
      ],
    },
    {
      id: "event_black_shipment",
      title: "未登録の搬送ケース",
      text: "搬送路の影に、登録番号の削られた移送ケースが一時置きされていた。中身は施設の部品倉庫行きの強化パーツらしい。見張りの哨戒が戻るまで、そう長くはない。",
      choices: [
        {
          label: "ケースを強奪する",
          flavor: "「届け先は変更だ。文句はAIに言え」",
          effect_text: "12 ダメージを受ける。ランダムなレリックを獲得する。",
          effects: [{ type: "take_damage", value: 12 }, { type: "add_relic", value: 1 }],
          result_text: "ケースを引き剥がした瞬間、搬送路の防衛機構が火を吹いた。装甲を数発受けながらも、ケースごと死線の影へ引きずり込む。封を切ると、中には未登録の強化パーツが無造作に詰められていた。",
        },
        {
          label: "見なかったことにする",
          flavor: "「今は、騒ぎを起こす場面じゃない」",
          effect_text: "何もせず立ち去る。",
          effects: [{ type: "none" }],
          result_text: "哨戒の足音が近づく前に、搬送路の影から離れた。ケースは予定どおり、施設の倉庫へ消えていった。",
        },
      ],
    },
  ];

  function freezeChoice(choice) {
    return Object.freeze({
      ...choice,
      effects: Object.freeze((choice.effects || []).map((effect) => Object.freeze({ ...effect }))),
    });
  }

  const CATALOG = Object.freeze(RAW.map((event) => Object.freeze({
    ...event,
    choices: Object.freeze(event.choices.map(freezeChoice)),
  })));

  const byId = new Map(CATALOG.map((event) => [event.id, event]));

  function get(id) {
    return byId.get(id) || null;
  }

  /* イベント拡充 (J-7, 2026-11-30): 出現はランダム抽選へ変更。
     抽選はマップ生成時に生成側の rng で済ませ、結果はノードの eventId に保持する
     （map.js の generate が draw を呼ぶ）。route はノードごとセーブ／MPスナップ
     ショットに載るため、セーブ再現性とホスト決定の同期は保持で担保される。 */
  function draw(rng) {
    if (!CATALOG.length) return null;
    const random = typeof rng === "function" ? rng : Math.random;
    const index = Math.min(CATALOG.length - 1, Math.floor(random() * CATALOG.length));
    return CATALOG[index];
  }

  function forNode(node) {
    if (!CATALOG.length) return null;
    // 生成時に抽選済みのノードは保持された eventId で解決する（再抽選はしない）。
    if (node && typeof node.eventId === "string") {
      const held = byId.get(node.eventId);
      if (held) return held;
    }
    // eventId を持たないノード（本変更前の v:2 セーブ等）は従来の決定的交互で解決し、
    // 旧セーブの挙動を変えない。
    const index = node && Number.isFinite(Number(node.index)) ? Math.abs(node.index | 0) : 0;
    return CATALOG[index % CATALOG.length];
  }

  /* 第0陣 0-7 (R-15): ジャンク屋（add_relic を含む選択肢）の事前判定。
     支払いが発生する前に「渡せる部品があるか／枠が満杯か／入れ替え可能か」が分かるようにする。
     判定は Relics.candidates("normal")（通常プールのみ・R-6）に一本化する。 */
  function relicDeal(run) {
    const owned = run && Array.isArray(run.relics) ? run.relics : [];
    if (!run || !root.Relics) return { candidates: 0, full: false, removable: 0 };
    const cands = root.Relics.candidates("normal", {
      owned, lost: run.relicsLost, character: run.character,
    });
    return {
      candidates: cands.length,
      full: !root.Relics.hasRoom(owned),
      removable: owned.filter((id) => root.Relics.canRemove(owned, id)).length,
    };
  }

  function choiceHasRelic(choice) {
    return !!choice && (choice.effects || []).some((effect) => effect.type === "add_relic");
  }

  function cardPool(rarity) {
    const pool = (root.Rewards && root.Rewards.POOL) || [];
    if (!rarity) return pool.slice();
    const matched = pool.filter((card) => card.rarity === rarity);
    return matched.length ? matched.slice() : pool.slice();
  }

  function apply(run, choice, rng, opts) {
    const random = typeof rng === "function" ? rng : Math.random;
    const logs = [];
    const notes = [];
    const grantedRelics = [];
    const addedCards = [];
    if (!run || !choice) {
      return { logs, notes, note: "", grantedRelics, addedCards, dead: false };
    }
    /* 第0陣 0-7 (R-15): 事前判定の最終ガード。add_relic を含む選択肢で候補が枯渇している場合は、
       効果を一切適用せず（支払いも発生させず）不成立として返す。ジャンク屋（取引）と
       搬送ケース（強奪）で共有する。UI 側でも選択肢を無効化するが、ここでも保証して二重に防ぐ。 */
    if (choiceHasRelic(choice) && relicDeal(run).candidates <= 0) {
      logs.push("RELIC  空きなし");
      notes.push("渡せる部品はもう残っていない。");
      return { logs, notes, note: notes.join(""), grantedRelics, addedCards, dead: false, blocked: "relic_pool_empty" };
    }
    for (const effect of choice.effects || []) {
      if (effect.type === "heal") {
        const before = run.hp;
        const amount = effect.value | 0;
        run.hp = Math.min(run.hpMax, Math.max(0, before) + amount);
        const gained = run.hp - before;
        logs.push(gained > 0 ? `HEAL  HP ${before} > ${run.hp}` : "HEAL  HP FULL");
        notes.push(gained > 0 ? `耐久が ${gained} 戻った。` : "耐久は既に満タンだ。");
      } else if (effect.type === "take_damage") {
        const before = run.hp;
        const amount = effect.value | 0;
        run.hp = Math.max(0, before - amount);
        const dealt = before - run.hp;
        logs.push(`DMG ${dealt}  HP ${run.hp}`);
        notes.push(`耐久が ${dealt} 削れた。`);
      } else if (effect.type === "add_card") {
        const count = Math.max(1, effect.value | 0);
        const pool = cardPool(effect.rarity);
        if (!Array.isArray(run.deck)) run.deck = [];
        for (let i = 0; i < count; i += 1) {
          if (!pool.length || !root.Rewards) break;
          const card = pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
          if (!root.Rewards.grant(run.deck, card.id)) continue;
          addedCards.push(card.id);
          logs.push(`DECK +1  ${card.name}`);
          notes.push(`${card.name} をデッキに加えた。`);
        }
      } else if (effect.type === "lose_max_hp") {
        const beforeMax = run.hpMax;
        const beforeHp = run.hp;
        run.hpMax = Math.max(1, beforeMax - (effect.value | 0));
        if (run.hp > run.hpMax) run.hp = run.hpMax;
        const lost = beforeMax - run.hpMax;
        logs.push(`MAXHP -${lost}  HP ${run.hp}/${run.hpMax}`);
        notes.push(lost > 0 ? `最大耐久が ${lost} 削れた。` : "最大耐久はこれ以上削れない。");
        if (beforeHp !== run.hp) notes.push(`耐久は ${run.hp} まで落ちた。`);
      } else if (effect.type === "add_relic") {
        const count = Math.max(1, effect.value | 0);
        if (!Array.isArray(run.relics)) run.relics = [];
        if (!Array.isArray(run.relicsLost)) run.relicsLost = [];
        /* 第0陣 0-7 (U-2): 枠満杯時は UI 側で先に引いた1つを、指定された所持レリックと
           入れ替えて受け取る（opts.relicExchange = { outId, relicId }）。支払い（この選択肢の
           lose_max_hp）は効果順どおり先に適用済みで、入れ替えは受け取りの段でのみ行う。 */
        if (opts && opts.relicExchange && root.Relics) {
          const swap = opts.relicExchange;
          const inRelic = root.Relics.resolve([swap.relicId])[0];
          const outRelic = root.Relics.resolve([swap.outId])[0];
          if (inRelic && outRelic && root.Relics.exchange(run.relics, run.relicsLost, swap.outId, swap.relicId)) {
            grantedRelics.push(inRelic.id);
            logs.push(`RELIC -1  ${outRelic.name} を切り離した`);
            logs.push(`RELIC +1  ${inRelic.name} を接続した`);
            notes.push(`${outRelic.name} を外し、${inRelic.name} を接続した。`);
          } else {
            logs.push("RELIC  空きなし");
            notes.push("接続枠に空きがなく、部品を受け取れなかった。");
          }
          continue;
        }
        for (let i = 0; i < count; i += 1) {
          // 第0陣 0-1: 抽選は Relics.draw("normal", ...) 経由に統一。ジャンク屋は通常プールのみ（R-6）、
          // 所持済み・喪失リスト・キャラ別除外（U-1 等）は candidates() 側で一括して外れる。
          const relic = root.Relics
            ? root.Relics.draw("normal", { owned: run.relics, lost: run.relicsLost, character: run.character, rng: random })
            : null;
          if (!relic) {
            logs.push("RELIC  空きなし");
            notes.push("渡された部品は、すでに素体へ繋がっている。");
            break;
          }
          if (!root.Relics.grant(run.relics, relic.id)) {
            // 第0陣 0-3: draw() が所持・喪失・除外を外した後で grant が失敗するのは枠満杯のみ。
            // 従来の continue は同じ候補集合で再抽選し続けて無限ループになるため、打ち切って結果を出す。
            logs.push("RELIC  空きなし");
            notes.push("接続枠に空きがなく、部品を受け取れなかった。");
            break;
          }
          grantedRelics.push(relic.id);
          // 第1陣: 接続ログは FINAL §1.5 の形式（RELIC +1  ○○ を接続した）へ統一する。
          // 第0陣の新規経路（0-5 提示・0-7 入れ替え）は同形式で先行実装済みで、本経路が最後の混在箇所。
          logs.push(`RELIC +1  ${relic.name} を接続した`);
          notes.push(`${relic.name} を接続した。`);
        }
      }
    }
    return {
      logs,
      notes,
      note: notes.join("") || choice.effect_text || "通信は切れた。",
      grantedRelics,
      addedCards,
      dead: run.hp <= 0,
    };
  }

  root.Events = { CATALOG, get, forNode, draw, apply, relicDeal, choiceHasRelic };
})(typeof window !== "undefined" ? window : globalThis);
