const DIGITAL=[
["מפות קרנו, SOP, POS ותנאי Don't Care","Karnaugh Maps & Canonical Forms","צמצום פונקציות בוליאניות מטבלת אמת או מביטוי קנוני: סכום מכפלות (SOP) על פי האחדות ('1') ומכפלת סכומים (POS) על פי האפסים ('0').","SOP: F(A,B,C) = Σ(0,1,6,7);POS: F(A,B,C) = Π(2,3,4,5);Don't Care: Σφ(...) / Πφ(...)","אוספים רק קבוצות בגודל חזקה של 2 (1, 2, 4, 8, 16) הגדולות ביותר האפשריות.;תנאי 'לא אכפת' (φ) משמשים להגדלת קבוצות של 1 (ב-SOP) או 0 (ב-POS) רק אם הם עוזרים לצמצם.;זוגות ומשלשים שכנים עוטפים את שולי המפה (שורה עליונה עם תחתונה, עמודה שמאלית עם ימנית)."],
["מימוש בשערי NAND ו-NOR בלבד","Universal Gate Realization","המרת ביטוי לוגי לשערי NAND בלבד (מתאים לצורת SOP) או לשערי NOR בלבד (מתאים לצורת POS) באמצעות חוקי דה-מורגן ושלילה כפולה.","NAND (מ-SOP): F = A·B' + A'·C = ((A·B')' · (A'·C)')';NOR (מ-POS): F = (A+B)·(C+D') = ((A+B)' + (C+D')')';NOT מ-NAND: (A·A)' = A';NOT מ-NOR: (A+A)' = A'","למימוש בשערי NAND: קח ביטוי SOP מצומצם ובצע שלילה כפולה.;למימוש בשערי NOR: קח ביטוי POS מצומצם ובצע שלילה כפולה (או צמצם את F' ב-SOP ואז בצע שלילה).;כדי לקבל NOT משער NAND או NOR, מקצרים את שתי הכניסות יחד."],
["מרבבים (MUX)","Multiplexers","בורר מידע דיגיטלי: 2ⁿ מבואות מידע (D), n קווי ברירה (S) ומוצא יחיד (Y). משמש לניתוב אותות ולמימוש פונקציות לוגיות.","MUX 2→1: Y = S'·D0 + S·D1;MUX 4→1: Y = S1'·S0'·D0 + S1'·S0·D1 + S1·S0'·D2 + S1·S0·D3;מימוש n משתנים ב-2ⁿ→1: '1' במינטרמים, '0' בשאר","למימוש פונקציית n משתנים במרבב 2ⁿ⁻¹→1: מחברים n−1 משתנים לקווי הברירה (S) ומהמשתנה הנותר (X) מכניסים לכל מבוא 0, 1, X או X'.;בהרחבת מרבבים (למשל 16→1 מארבעה 4→1): מחברים את S0,S1 לכל המרבבים בדרגה הראשונה, ואת S2,S3 למרבב הדרגה השנייה."],
["מפצלים (DEMUX)","Demultiplexers","מבוא מידע יחיד (D), n קווי ברירה (S) ו-2ⁿ מוצאים (Y). מנתב את המידע D למוצא שנבחר ע״י S.","1→2: Y0 = S'·D, Y1 = S·D;1→4: Y0 = S1'·S0'·D, Y1 = S1'·S0·D, Y2 = S1·S0'·D, Y3 = S1·S0·D","כדי לממש פונקציות לוגיות עם מפצל (כמו 1→8): מחברים את כניסת המידע D='1', ומחברים את המוצאים הנדרשים לשער OR (עבור Σ) או NOR.;בהרחבת מפצל (למשל 1→8): משתמשים במפצל 1→2 בדרגה הראשונה שמפצל את D לשני מפצלים 1→4."],
["מפענחים (Decoder)","Decoders & Enable","מפעיל מוצא אחד מתוך 2ⁿ לפי צירוף n כניסות הברירה (S). כולל כניסת אפשור Enable (E) להפעלה ולהרחבה.","Active High: Yk = E · minterm(k);Active Low (NAND): Yk = (E · minterm(k))';פונקציית Σ ב-Active High: שער OR;פונקציית Σ ב-Active Low: שער NAND;פונקציית Π ב-Active Low: שער AND","במפענח Active High רק מוצא אחד מוציא '1' והשאר '0'.;במפענח Active Low (מסומן בבועה במוצא) רק מוצא אחד מוציא '0' והשאר '1'.;להרחבת מפענחים (למשל 3→8 משני 2→4): מחברים את MSB (S2) לכניסות ה-Enable (אחת ישירה ואחת דרך NOT)."],
["תכנון צירופי, קוד BCD ומשווה","Combinational Design, BCD & Comparator","שלבי פתרון של בעיה מילולית, עבודה עם קוד BCD (ספרות 0–9 ב-4 סיביות) והשוואת מספרים בינאריים.","BCD: 0..9 תקין, 10..15 תנאי Don't Care (φ);שוויון 2 סיביות (A1A0 = B1B0): F = (A1⊙B1)·(A0⊙B0);A > B (2 סיביות): F = A1·B1' + (A1⊙B1)·A0·B0'","שלבי תכנון: 1) זיהוי כניסות ויציאות, 2) בניית טבלת אמת, 3) צמצום במפת קרנו, 4) מימוש בשערים.;בבעיות מילוליות (כמו מערכת אזעקה/מוסך) שים לב היטב להגדרה הלוגית של '0' ו-'1' עבור כל מתג."]];

const digitalChapter=(c,i)=>`<details><summary><b>${i+1}</b>${c[0]}</summary><div class="en">${c[1]}</div><p>${c[2]}</p>${c[3].split(';').map(f=>`<code>${f}</code>`).join('')}<ul>${c[4].split(';').map(p=>`<li>${p}</li>`).join('')}</ul></details>`;

function draw(){
  const s=$('q').value.trim().toLowerCase();
  const has=t=>t.toLowerCase().includes(s);
  const items=SUBJ.map((u,n)=>{
    if(u[0]==='מערכות תקשורת'){
      const own=!s||has(u[0]+' '+u[1]);
      const inner=COMMS.map((c,i)=>own||has(c.join(' '))?commsChapter(c,i):'').join('');
      return inner?`<details><summary><b>${n+1}</b>${u[0]}</summary><div class="en">${u[1]}</div>${inner}</details>`:'';
    }
    if(u[0]==='מערכות ספרתיות'){
      const own=!s||has([u[0],u[1],u[2],u[3].join(' '),u[4]].join(' '));
      const ids=u[5].filter(i=>own||has(C[i].join(' ')+X[i].join(' ')+(i===10?GATES_TABLE:'')));
      const inner=DIGITAL.map((c,i)=>own||has(c.join(' '))?digitalChapter(c,i):'').join('');
      if(!own&&!ids.length&&!inner)return '';
      return `<details><summary><b>${n+1}</b>${u[0]}</summary><div class="en">${u[1]}</div><p>${u[2]}</p>${u[3].map(f=>`<code>${f}</code>`).join('')}${u[4]?`<pre dir="ltr" style="text-align:left;overflow-x:auto">${esc2(u[4])}</pre>`:''}${ids.map(chapter).join('')}${inner}</details>`;
    }
    const own=!s||has([u[0],u[1],u[2],u[3].join(' '),u[4]].join(' '));
    const ids=u[5].filter(i=>own||has(C[i].join(' ')+X[i].join(' ')+(i===10?GATES_TABLE:'')));
    if(!own&&!ids.length)return '';
    return `<details><summary><b>${n+1}</b>${u[0]}</summary><div class="en">${u[1]}</div><p>${u[2]}</p>${u[3].map(f=>`<code>${f}</code>`).join('')}${u[4]?`<pre dir="ltr" style="text-align:left;overflow-x:auto">${esc2(u[4])}</pre>`:''}${ids.map(chapter).join('')}</details>`;
  }).filter(Boolean);
  $('q-count').textContent=`${items.length} / ${SUBJ.length} מקצועות`;
  $('list').innerHTML=items.join('')||'<p>לא נמצא נושא. נסה מונח אחר, למשל op-amp.</p>';
}
