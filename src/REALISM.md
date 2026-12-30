
## 22. What the frame is made of (phone settings, crowd, fortress)
Walls 28 %, floor 12 %, the last look 12 %, near foes 12 %, drops 6 %, the lord 4 %; shadow map 1-2 %, far foes and old dead 1-2 %.
- `LITE` programs (`pFarM/pFarN`): far foes (LOD 2-3) and the dead before the last twelve: no shadow lookup, one stain for wounds, no highlights from moving lights.
- `g.old`: all but the last twelve dead; beyond sixteen they go when out of view.
- `mediump` only for colour and light sums; positions, uv, noise and the half vector stay `highp`.
- The shadow map must be redrawn every frame: one frame old it makes runners blink. It costs almost nothing.
- WebKit before Dec 2026 loses hidden surface removal under MSAA (PR 83828): keep drawing near things first.

## 23. Shadows, edges, the trial
- Every living foe has a true shadow up to 20 m from the eye; from 20 to 27 m it melts into a spot. The distance is from the eye, and the eye is 7 m behind the lord. The dead cast one only close by (`K` has `_` for those at rest, they are their own group).
- `AAM` 0: samples of the chip, the way it is played. 1: one sample, then `pEdge`: on the iPhone it saved nothing and he saw at once that the picture went soft. Do not turn it on.
- `?proba` (44-proba.js): a minute of the same crowd without one part at a time, numbers in ms. Ask the player for the picture before cutting anything else.
- Do not thin out the sides of far stones: the towers become see-through.

Measured on his iPhone 15 Pro (portrait, 16 foes): full frame 5.7 ms; foes 12 %, shadows 11, walls 10, dead 7, glow 7, sky 4, floor 3, drops 3; half the points only -12 %. The game itself 1 ms.

## 31. Сталь касается тела
- Смерть от удара наступает только там, где прошло само лезвие: `path_` строит девять положений клинка между кадрами, `air_` считает просвет до тела, `EDGE` это ширина лезвия. Дуга и дальность (`inArc`) больше никого не убивают.
- До кого дошёл только кончик или ветер, того отбрасывает раненым (`graze_`).
- Шаг в удар зависит от расстояния до ближнего перед клинком (`o.lg`).
- Кто добегает издалека на свой длинный удар, того владыка отбивает, а не убивает.
- По трещине тяжёлого удара идут шипы: они и убивают.
- Вожди: без лишней яркости, тёмные ткани; жизнь за вождя не возвращается; бегут сначала ближние; охота стреляет залпом по знаку, если крюк долго не попал; первый удар щитом всегда толчок.

## 32. Ум и страх у каждого (46-mind.js вместо 46-army.js)
- Вождей, планов и «Сделки» больше нет.
- `mindTick` раз в треть секунды раздаёт дела: щит к стрелку (`wd_`), копьё к щиту (`pt_`), места вокруг владыки (`plc`). `mnOpen` это миг, когда он промахнулся или потратил рывок.
- `TRADE` описывает ремёсла: щит, копьё, клинок, стрелок, ловчий, огонь, помощники. `knightly` это рыцарь.
- Страх лежит в `e.nrv.fr`: до .35 спокоен, до .65 насторожен, выше боится, с 1 бежит. Его льёт `scare`; `MN.dr` это страх всего поля для новых врагов. Бегут не больше двух из пяти.
- Сломленный может бросить оружие и просить пощады, а у стены дерётся насмерть.

## 33. Удобная секира
- Подъём и рубка сверху теперь проходят широко перед владыкой. Лезвие продолжает видимый тёмный след (×1.17), и он тоже режет.
- `pointed` ищет, где врагов гуще, но недалеко от направления стика; шаг в удар тянется к третьему врагу.
- Кровь на телах не зависит от оттенка врага и огня рядом.

## 34. Ближний главный, Час ужаса, хардкор
- `pointed`: удар идёт в ближнего с той стороны, куда показывает стик; толпу берёт, лишь пока лезвие проходит через ближнего. До падения лезвия владыка следит за целью (`aimE`).
- Простые люди вблизи не уворачиваются: шаг назад и отскок возможны только на краю удара. Ловчий больше не уходит кувырком от первого удара.
- 47-hour.js: в Час ужаса каждый ведёт себя по-своему (`e.hr`): бежит, ползёт, упирается, толкает соседа, молит, жмётся к стене; рыцарь бьёт напоследок. После часа выжившие напуганы (`hourOver`).
- Страх заразен, бегущий сбивает своих; если владыка медлит, они приходят в себя. Под знаменем не бегут, знаменосец идёт к напуганным, его смерть пугает всех рядом.
- Удар с двух сторон, выстрел в занятого, огонь поперёк дороги к стрелкам, навал, пока держит нить.
- Смелый отдыхает меньше. Хардкор: стрелы ×1.34, болты ×1.24, больше умных, чаще ловят ошибку.

## 35. Страх не уводит из боя
- Бегства, молитв и брошенного оружия больше нет. Испуганные и часть спокойных сбиваются в кучки (`PKS`: сжались, тишина, бросок); бросок одной зовёт другую с другой стороны, `MN.ru` разрешает бить вместе.
- Бегущий бежит в полный рост: сжатая поза гаснет на скорости (`fearPose`).
- Час ужаса: все бегут, никто не стоит; кучка порой бросается в пасть (`ds`).
- Скуку мерит /tmp/s/dull.py: доля времени, когда никто не бьёт, и длина пауз. Следующая волна выходит, когда от прежней осталось 3 (хардкор 5) врага; издали бегут; врагов на поле до 18 (хардкор 20).
- Хардкор: состав волн и темп старше номера волны на четыре.
