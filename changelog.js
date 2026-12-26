// Release notes, newest first. t: new | imp | fix. Text in Thai (th) and English (en); other languages show English.
window.CHANGELOG = [
{v:"1.1.548", date:"2026-12-26", items:[
 {t:"fix", c:{th:"ออโต้",en:"AUTO"}, th:["แก้ออโต้ ติดตามหัวตี้ ไม่เดินตาม ตอนนี้ถ้าห่างหัวตี้จะเดินไปหาหัวตี้ แล้วตีมอนรอบๆ หัวตี้ต่อ"], en:["Fixed AUTO follow party leader not walking after the leader; it now walks back to the leader and fights around him"]},
 {t:"imp", c:{th:"สกิล",en:"Skills"}, th:["สกิลสาย Pow ได้ Crushing Blow 30%: หมัด 107, ดาบ 117, ธนู 107 / 117 / 127 / 147 / 157"], en:["Pow skills gain 30% Crushing Blow: brawler 107, swordsman 117, archer 107 / 117 / 127 / 147 / 157"]},
]},
{v:"1.1.547", date:"2026-12-25", items:[
 {t:"fix", c:{th:"ผู้เล่น",en:"Players"}, th:["แก้ศพผู้เล่นยืนค้างตอนคนเยอะ (เช่นกิจกรรม Tyranny) ตีแล้วขึ้น MISS ตอนนี้ผู้เล่นที่ตายจะล้มทันที"], en:["Fixed killed players staying on their feet in crowds (such as Tyranny), where hitting them showed MISS; they now fall at once"]},
 {t:"fix", c:{th:"มอนสเตอร์",en:"Monsters"}, th:["แก้ชื่อมอนบางตัวลอยสูงเกินหัวมาก เช่น Stone Man ในคุกเอกชน"], en:["Fixed some monsters' names floating far above their heads, such as Stone Man in the private prison"]},
]},
{v:"1.1.546", date:"2026-12-25", items:[
 {t:"fix", c:{th:"GM",en:"GM"}, th:["แก้คำสั่ง GM อีเวนต์ EXP / ดรอปไอเทม / ดรอปเงิน, Free PK, เวลา, สภาพอากาศ และหยุดดรอปไอเทม ให้ทำงานทั้งเซิฟเหมือน PC และแสดงผลของคำสั่งดูเวลาเกิดบอสกับ PCID"], en:["Fixed the GM commands for EXP, item drop and money drop events, free PK, time, weather and item hold so they work server-wide like on PC; the boss spawn time and PCID commands now show their answers"]},
 {t:"imp", c:{th:"ของดรอป",en:"Drops"}, th:["บอส มนุษย์ทดลอง ไม่ดรอปอาวุธแล้ว (ยกเว้นอาวุธ Faint) ชุดเลเวล 195 และวัตถุดิบดรอปบ่อยขึ้น"], en:["The Experiment Human boss no longer drops weapons (except Faint weapons); level 195 armour and materials drop more often"]},
]},
{v:"1.1.545", date:"2026-12-25", items:[
 {t:"imp", c:{th:"หน้าจอ",en:"HUD"}, th:["หลอดโบนัสไทม์และตัวหนังสือ Bonus Time Gauge จะแสดงเฉพาะตอนที่ GM เปิดกิจกรรมโบนัสไทม์ ตอนไม่มีกิจกรรมจะซ่อนไว้"], en:["The Bonus Time Gauge and its title only show while a GM has the bonus time event running, and stay hidden otherwise"]},
 {t:"imp", c:{th:"ของดรอป",en:"Drops"}, th:["บอส มนุษย์ทดลอง ไม่ดรอปอาวุธกลุ่มรุนแรง (ดาบเทพ มีดดอกบัวขาว ถุงมือเสือขาว ธนู ฯลฯ) และชุดเลเวล 197-200 แล้ว ของที่เหลือดรอปบ่อยขึ้น"], en:["The Experiment Human boss no longer drops the strong-element weapons (God Sword, White Lotus Knife, White Tiger gloves, bows and more) or the level 197-200 armour; its other drops come more often"]},
]},
{v:"1.1.544", date:"2026-12-25", items:[
 {t:"fix", c:{th:"ยานพาหนะ",en:"Vehicles"}, th:["แก้คนซ้อนรถค้างอยู่ที่จุดขึ้นรถ: คนซ้อนไปกับคนขับทั้งจอตัวเอง จอคนขับ และจอคนอื่น ตำแหน่งและกล้องของคนซ้อนตามรถไปตลอดเหมือน PC"], en:["Fixed vehicle passengers staying where they got on: the passenger now rides along with the driver on their own screen, the driver's screen and everyone else's, and the passenger's position and camera follow the vehicle like on PC"]}
]},
{v:"1.1.543", date:"2026-12-25", items:[
 {t:"fix", c:{th:"สกิล",en:"Skills"}, th:["นักเวทย์สาย Pow: Wing Piece (เลเวล 117) และ Energy Booster (เลเวล 147) มีโอกาสโจมตีรุนแรง (Crushing Blow) 50% ทุกเลเวลสกิล เหมือนสกิลอื่นในสาย"], en:["Shaman Pow skills Wing Piece (level 117) and Energy Booster (level 147) now have a 50% Crushing Blow chance at every skill level, like the other skills of the tab"]},
]},
{v:"1.1.542", date:"2026-12-25", items:[
 {t:"fix", c:{th:"สกิล",en:"Skills"}, th:["คำอธิบายสกิลตรงกับเซิร์ฟแล้ว: นักธนู เร็วเหนือเสียง และ Arrow of Destructive มีโอกาสทำให้ศัตรูกระเด็นถอยหลัง 50% ทุกเลเวลสกิล"], en:["Skill details now match the server: the archer skills Supersonic Shot and Arrow of Destructive knock enemies back 50% of the time at every skill level"]},
]},
{v:"1.1.541", date:"2026-12-25", items:[
 {t:"new", c:{th:"พาหนะ",en:"Vehicles"}, th:["รถใหม่ D-Max ซิ่ง: กระบะซิ่งเครื่องเทอร์โบ นั่งได้ 2 คน ขายในไอเท็มมอล หมวดไอเท็มพิเศษ"], en:["New car D-Max Sing: a turbo street pickup for 2 riders, sold in the Item Mall (Special items)"]},
 {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["แก้ผู้เล่นคนอื่นยืนค้างอยู่ที่เดิม: ตอนตีโดนคนที่อยู่ไกลเกินระยะ เกมจะดึงตำแหน่งจริงของคนนั้นมาให้"], en:["Fixed other players appearing stuck in place: hitting a player who is out of range now fetches their real position"]},
]},
{v:"1.1.540", date:"2026-12-19", items:[
 {t:"imp", c:{th:"ภาพ",en:"Graphics"}, th:["แมพทุกแมพสว่างขึ้นประมาณ 10%: ที่ร่มและเงาไม่มืดเท่าเดิม ส่วนที่โดนแดดสีเท่าเดิม"], en:["Every map is about 10% brighter: shaded areas and shadows are less dark, sunlit areas keep their colours"]},
]},
{v:"1.1.539", date:"2026-12-19", items:[
 {t:"fix", c:{th:"กิจกรรม",en:"Events"}, th:["แก้ตายในวอร์แล้วลุกยืนตรงที่ตาย: ตอนโดนสกิลสตันฆ่า หลอดเกิดใหม่สีเหลืองจะนับจนครบ แล้วเกิดที่จุดเกิดโรงเรียนตามปกติ"], en:["Fixed dead players standing up on the spot in wars: after a killing stun the yellow revive gauge now runs out and you revive at your school's spawn point"]},
]},
{v:"1.1.538", date:"2026-12-19", items:[
 {t:"fix", c:{th:"PvP",en:"PvP"}, th:["แก้ตัวละครวาปหนีตอนสู้กัน: โดนสกิลผลัก ดึง หรือพุ่ง ตัวละครจะไถลไปตามแรงสกิลเหมือนเกม PC ทั้งตัวเราและคนอื่น"], en:["Fixed characters warping away in fights: push, pull and dash skills now slide characters along like the PC game, for you and for others"]},
 {t:"fix", c:{th:"ยานพาหนะ",en:"Vehicles"}, th:["แก้คนซ้อนท้ายหายตัว หลังคนขับออกจากระยะมองเห็นแล้วกลับมา"], en:["Fixed passengers turning invisible after the driver left view and came back"]},
 {t:"fix", c:{th:"บอส",en:"Bosses"}, th:["หลอดเลือดและเลขดาเมจของบอสราฟาเอลไม่ล้นพ้นจอแล้ว แสดงแบบเดียวกับบอสมนุษย์ทดลอง"], en:["Raphael's HP bar and damage numbers no longer go off screen; they show like the Test Subject boss"]},
]},
{v:"1.1.537", date:"2026-12-16", items:[
 {t:"fix", c:{th:"ความลื่น",en:"Smoothness"}, th:["แก้ iPhone ถูกล็อคเหลือ 30 FPS ตอนเครื่องอุ่น","ไม่นับอาการกระตุกตอนวาปเป็นเครื่องช้า FPS จึงไม่ถูกลดหลังวาป","ถ้าโดนลด FPS แล้วเครื่องยังเหลือแรง เกมจะลองกลับขึ้น 60 เองเร็วขึ้น"], en:["Fixed iPhones being held at 30 FPS when warm","Stutter right after a warp no longer counts as a slow phone, so it no longer lowers the FPS","After the FPS is lowered, the game goes back to 60 sooner when the phone has power to spare"]},
 {t:"imp", c:{th:"กระเป๋า",en:"Bag"}, th:["ปุ่ม \"ซ่อนเอฟเฟคและแฟชั่น\" และรูปตา ซ่อนแฟชั่นของผู้เล่นคนอื่นในจอเราด้วย ทั้งเสื้อ กางเกง ถุงมือ รองเท้า และอาวุธ"], en:["The hide effects and fashion button and the eyes now also hide other players' fashion on your screen: top, pants, gloves, shoes and weapon"]},
]},
{v:"1.1.536", date:"2026-12-16", items:[
 {t:"fix", c:{th:"กระเป๋า",en:"Bag"}, th:["ปุ่ม \"ซ่อนเอฟเฟคและแฟชั่น\" และรูปตา ซ่อนแฟชั่นที่ใส่ลงช่องโดยตรงได้แล้ว เช่น แว่น หมวก ปีก และสัตว์เกาะเข็มขัด"], en:["The hide effects and fashion button and the eyes now also hide fashion worn directly in a slot, such as glasses, hats, wings and belt pets"]},
]},
{v:"1.1.535", date:"2026-12-15", items:[
 {t:"new", c:{th:"กระเป๋า",en:"Bag"}, th:["ปุ่ม \"ซ่อนเอฟเฟคและแฟชั่น\" ซ่อนแฟชั่นที่เราใส่ทับทุกชิ้นพร้อมเอฟเฟคในกดเดียว (เห็นผลเฉพาะในเครื่องเรา คนอื่นยังเห็นแฟชั่นเราตามปกติ)"], en:["The \"Hide effects and fashion\" button also hides every fashion piece you wear over your gear (only on your own device; others still see your fashion)"]},
 {t:"fix", c:{th:"เอฟเฟคชุด",en:"Gear effects"}, th:["แก้กดซ่อนเอฟเฟคแล้วเปิดกลับไม่ได้","ซ่อนออร่าของชุดและเครื่องประดับได้แล้ว เช่น วงแสงใต้เท้า"], en:["Fixed gear effects that could not be turned back on after hiding them","Auras from gear and accessories, such as the ring of light at your feet, can now be hidden"]},
 {t:"fix", c:{th:"สกิล",en:"Skills"}, th:["แก้คำอธิบายสกิล Power Kick"], en:["Corrected the Power Kick description"]},
]},
{v:"1.1.534", date:"2026-12-15", items:[
 {t:"new", c:{th:"บอส",en:"Bosses"}, th:["หน้าต่างบอสเพิ่มแท็บ \"เกิดแล้ว\" ปักหมุดบอสที่สนใจ และตั้งแจ้งเตือนเวลาบอสเกิด","ปุ่ม \"ไปล่าบอส\" เดินทางไปหาบอสให้"], en:["The boss window has a list of bosses that are up now, pins for your favourites and spawn alerts","A \"hunt boss\" button takes you to the boss"]},
 {t:"new", c:{th:"กระเป๋า",en:"Bag"}, th:["รูปตาที่ช่องสวมใส่: เลือกซ่อนเอฟเฟคชุดทีละชิ้น หรือซ่อนทั้งหมด รวมแสงบวก"], en:["An eye on each worn slot hides that piece's effects, upgrade shine included, or hide them all at once"]},
 {t:"new", c:{th:"ตั้งค่า",en:"Settings"}, th:["จำกัด FPS เพิ่มตัวเลือก \"ลื่นนิ่ง 60\": คุมไว้ที่ 60 FPS โดยไม่ลดภาพ"], en:["New \"Steady 60\" FPS option: holds 60 FPS without lowering the picture"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ทยอยโหลดท่าทางและชุดตอนเข้าแมพ ลดอาการกระตุก","เอฟเฟคที่ใช้บ่อยและแสงไอเทมตกเตรียมไว้ล่วงหน้า"], en:["Animations and gear load step by step when entering a map, fewer hitches","Common effects and dropped-item markers are prepared in advance"]},
]},
{v:"1.1.533", date:"2026-12-15", items:[
 {t:"fix", c:{th:"มอนสเตอร์",en:"Monsters"}, th:["มอนสเตอร์และบอสไม่ขาวหรือกะพริบสว่างเกินไปแล้ว แสงเงาบนผิวคำนวณแบบเดียวกับเกม PC"], en:["Monsters and bosses no longer look washed out or flash too brightly; skin shine is worked out the same way as on PC"]},
 {t:"new", c:{th:"ยานพาหนะ",en:"Vehicles"}, th:["เพิ่มเปลวไฟตอนเร่งบูสต์ของรถ"], en:["Added flames when a vehicle boosts"]},
 {t:"imp", c:{th:"เข้าเกม",en:"Joining"}, th:["ถ้าเข้าเกมไม่ได้ จะบอกสาเหตุชัดเจนพร้อมรหัส"], en:["If you cannot enter the game, the reason is now shown clearly with a code"]},
 {t:"imp", c:{th:"สงคราม",en:"War"}, th:["ลดงานวาดตัวละครตอนคนเยอะ ให้วอร์ลื่นขึ้น"], en:["Less character drawing work in crowds for smoother wars"]},
]},
{v:"1.1.532", date:"2026-12-14", items:[
 {t:"imp", c:{th:"ผู้เล่นรอบตัว",en:"Nearby players"}, th:["ตอนผู้เล่นวาปลงพร้อมกันเยอะๆ โหลดตัวละครเร็วขึ้นมาก และไม่เห็นตัวสีฟ้าเทาอีก ระหว่างรอจะเห็นรูปร่างที่มีสีชุดจริง"], en:["When many players warp in together they load much faster, and the blue-grey figures are gone: while loading you see their shape in their real colours"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ส่วนของหน้าจอที่ขยับบ่อยแยกวาดเอง ลดกระตุกจากหน้าจอ","ยืนเฉยไม่แตะจอ 60 วินาที (ไม่เปิดออโต้) ลดเหลือ 30 FPS เครื่องเย็นลง แตะจอแล้วกลับทันที"], en:["Busy parts of the screen redraw on their own, fewer interface hitches","After 60 s idle with no touch (AUTO off) the game drops to 30 FPS to keep the phone cool; one touch brings it back"]},
 {t:"fix", c:{th:"เซิร์ฟเวอร์",en:"Server"}, th:["แก้ปัญหาเข้าเกมไม่ได้ (ค้างที่ กำลังเชื่อมต่อเซิร์ฟเวอร์เกม) จากการสแกนพอร์ตของบอทภายนอก"], en:["Fixed players being unable to enter the game (stuck on connecting to game server) after outside port scans"]}
]},
{v:"1.1.531", date:"2026-12-14", items:[
 {t:"new", c:{th:"ตั้งค่า",en:"Settings"}, th:["จำกัด FPS เพิ่มตัวเลือก \"อัตโนมัติ\": เริ่มที่ค่าสูงสุดของจอทุกครั้ง ถ้าเครื่องไม่ไหวค่อยลดลง แล้วลองขึ้นใหม่เมื่อพร้อม"], en:["FPS limit gets an \"Auto\" option: starts at the screen's top rate every time, steps down only when the phone can't keep up, and tries again later"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["เอฟเฟคสกิลนำกลับมาใช้ซ้ำ (รวมเอฟเฟคหาง) ลดกระตุกตอนออกสกิล","ลดงานวาดหน้าต่างกระเป๋า ช่องลัด ป้ายชื่อ และหน้าจอสถานะ","ล้างแรมล่วงหน้าตอนจอนิ่ง ลดการค้างกลางการเล่น"], en:["Skill effects (including trails) are reused, fewer hitches when casting","Less redraw work for the bag, quick slots, name tags and status screen","Memory is cleaned early while the screen is still, fewer freezes mid-play"]},
 {t:"imp", c:{th:"สงคราม",en:"War"}, th:["หน้าต่างเวลาสงครามย่อไว้ทุกครั้งที่เข้าเกม กดลูกศรเพื่อเปิด","Club War วันจันทร์รบ 19:00 - 20:00 เหมือนวันอื่น"], en:["The war timers panel starts folded each time you enter the game; tap the arrow to open it","Monday Club War now runs 19:00 - 20:00 like other days"]},
 {t:"imp", c:{th:"เอฟเฟค",en:"Effects"}, th:["เพิ่มเอฟเฟคจากเกม PC อีก 3 ตัวที่เคยแปลงไม่ได้"], en:["Added 3 more effects from the PC game that could not be converted before"]},
 {t:"fix", c:{th:"แชท",en:"Chat"}, th:["เอาปุ่มแปลภาษาออก"], en:["Removed the translate button"]},
]},
{v:"1.1.530", date:"2026-12-14", items:[
 {t:"new", c:{th:"กราฟิก",en:"Graphics"}, th:["ชุดกราฟิกใหม่ 5 ระดับ: น้อย · ปานกลาง · สูง · สูงมาก · อัลตรา ทุกระดับเฟรมเต็มที่","ป้าย \"แนะนำ\" บอกระดับที่มือถือรุ่นนั้นเล่นได้ลื่น","ระดับต่ำซ่อน/ลดชุด อาวุธ และเอฟเฟคบัพของคนอื่น ช่วยให้ที่คนเยอะลื่นขึ้น","หน้ากราฟิกเปิดมาเห็นแค่ชุดสำเร็จรูป กด \"ตั้งค่าขั้นสูง\" เพื่อปรับทีละรายการ"], en:["New graphics presets: Low, Medium, High, Very High and Ultra, all at full frame rate","A \"Recommended\" badge on the preset your phone runs smoothly","Lower presets hide or simplify other players' outfits, weapons and buff effects for smoother crowds","The graphics page opens on the presets; tap \"Advanced\" to adjust each setting"]},
 {t:"new", c:{th:"อินเทอร์เฟซ",en:"Interface"}, th:["ตั้งค่าตัวเลขดาเมจ: ปิด / ของฉัน / ทั้งหมด","ปรับขนาดแผนที่ย่อ 70–150%","จอยสติ๊กเลือกได้: ลอยตามนิ้ว หรือ อยู่กับที่","โหมดมือซ้าย: สลับจอยกับปุ่มโจมตี/สกิลในกดเดียว","ปุ่มรีเซ็ตอินเทอร์เฟซทั้งหมด"], en:["Damage numbers setting: off, mine only, or everyone","Minimap size 70–150%","Joystick: follows your finger or stays fixed","Left-hand mode: swap the joystick and the attack/skill buttons in one tap","Reset the whole interface in one button"]},
 {t:"new", c:{th:"แชท",en:"Chat"}, th:["ปุ่ม \"แปล\" แปลข้อความผู้เล่นภาษาอื่นได้ 10 ภาษา แตะบรรทัดเพื่อดูต้นฉบับ","ตำแหน่งแชท \"ซ้าย\" ขยายเต็มครึ่งจอซ้าย"], en:["A \"Translate\" button: other players' messages in 10 languages, tap a line for the original","Chat position \"Left\" now fills the left half of the screen"]},
 {t:"imp", c:{th:"แผนที่",en:"Map"}, th:["ชื่อแผนที่ พิกัด X Y ไอคอนกิลด์ และเวลา ย้ายไปอยู่บนแผนที่ย่อ"], en:["Map name, X/Y position, guild mark and time now sit on the minimap"]},
 {t:"imp", c:{th:"สกิล",en:"Skills"}, th:["ปรับสมดุลสกิล: Evassive Chant, Light Speed, ว่องไว, Illusion Squall","ดาเมจไล่ขั้นบันไดสม่ำเสมอ: Dragon's Arc, Whirlwind Dragon Kick, Rising Edge, Whirlwind Sword Strike, Art of Destroyer Blade, Blue Rising Dragon, Illusion Squall, Tai Shi Wave, Ambush, Demon Palm, Shadow Spear, Force of Illusion, Fire Spirit Arrow","แก้ค่าสกิลที่ขั้นสูงกว่าแต่ได้น้อยกว่า: Light Speed (ธนู), พลังมหาศาล ขั้น 2, Metal Head, Spirit Sword Strike"], en:["Skill balance: Evassive Chant, Light Speed, Agility, Illusion Squall","Even damage steps for 13 skills","Fixed skills whose higher rank gave less: Light Speed (archer), Great Power 2, Metal Head, Spirit Sword Strike"]},
 {t:"fix", c:{th:"ตั้งค่า",en:"Settings"}, th:["แก้ปุ่มชุดกราฟิกติดไฮไลต์ค้างหลังปรับค่าเอง","แก้กดตั้งค่าแชทแล้วเกมสะดุด","แก้ป้าย [AUTO BOT] ค้างบนชื่อผู้เล่นที่แค่เดิน"], en:["Fixed the preset button staying lit after manual changes","Fixed a hitch when changing chat settings","Fixed the [AUTO BOT] tag staying on players who were only walking"]},
]},
{v:"1.1.529", date:"2026-12-14", items:[
 {t:"fix", c:{th:"ความลื่น",en:"Smoothness"}, th:["แก้กดปุ่มไมค์/ลำโพง/AFK แล้วเกมสะดุด โดยเฉพาะในที่คนเยอะ"], en:["Fixed a hitch when tapping the mic, speaker or AFK button, especially in crowded places"]},
]},
{v:"1.1.528", date:"2026-12-14", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ตอนเครื่องร้อน FPS ลงไปนิ่งค่าเดียว (60 หรือ 40) ไม่ลอยลงไป 30 แล้วกระโดดไปมา ทั้ง iOS และ Android"], en:["When the phone is hot the frame rate settles on one even rate (60 or 40) instead of drifting down to 30 and jumping around, on iOS and Android"]},
 {t:"imp", c:{th:"ระบบ",en:"System"}, th:["เพิ่มการวัดว่าแต่ละจอวาดอะไรบ้าง เพื่อลดงานวาดให้เครื่องเย็นลงในรุ่นถัดไป"], en:["Measures what each screen draws, to cut drawing work and keep phones cooler in coming versions"]},
]},
{v:"1.1.527", date:"2026-12-14", items:[
 {t:"fix", c:{th:"PvP",en:"PvP"}, th:["ลด MISS ติดกันใน PvP: ถ้าตีผู้เล่นพลาดติดกันตอนยืนนิ่ง เกมจะแจ้งตำแหน่งตัวเราให้เซิร์ฟใหม่ ระยะตรงกันทันที"], en:["Fewer MISS streaks in PvP: after repeated misses while standing still, the game re-sends your position so the server measures from the right spot"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ฉากไกลที่ทยอยโหลดหลังเข้าแมพ แบ่งทำทีละน้อย ลดการสะดุดหลังเข้าแมพ"], en:["Far scenery that loads after entering a map is prepared in smaller pieces, fewer hitches after a map change"]},
 {t:"imp", c:{th:"ระบบ",en:"System"}, th:["รายงานแอปเด้งบอกจุดที่เด้งชัดขึ้น ช่วยแก้ได้เร็วขึ้น"], en:["Crash reports now show where the crash happened, so fixes come faster"]},
]},
{v:"1.1.526", date:"2026-12-14", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["FPS นิ่งแบบ PC: แต่ละเครื่องอยู่ที่ค่าที่ทำได้จริงค่าเดียว ไม่กระโดด 120 → 30 → 120 อีก ภาพไม่ลด"], en:["PC-like steady FPS: each phone stays at one rate it can really hold, no more 120 → 30 → 120 jumps; picture unchanged"]},
 {t:"fix", c:{th:"ความลื่น",en:"Smoothness"}, th:["แก้พับจอนานแล้วกลับมา FPS ค้างที่ 30 จนต้องเข้าเกมใหม่"], en:["Fixed FPS staying at 30 after the app was in the background for a while"]},
 {t:"fix", c:{th:"เน็ต",en:"Network"}, th:["แก้ปิงขึ้นสูงผิดปกติตอนเปิดจอกลับมา"], en:["Fixed the ping showing very high right after returning to the app"]},
]},
{v:"1.1.525", date:"2026-12-13", items:[
 {t:"fix", c:{th:"PvP",en:"PvP"}, th:["แก้ตีหรือออกสกิลใส่ผู้เล่นแล้วขึ้น MISS รัวๆ ทั้งที่ยืนชิดกัน (ตำแหน่งบนจอไม่ตรงกับเซิร์ฟ)"], en:["Fixed hits and skills on other players showing MISS over and over while standing close (positions on screen did not match the server)"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["คนเยอะลื่นขึ้น: ระบบรวมร่างตัวละครกลับมาทำงานกับผู้เล่นที่ใส่ชุดแฟชั่น ลดงานวาดลงมาก ภาพเหมือนเดิม"], en:["Smoother in crowds: players in fashion outfits are drawn merged again, far fewer draws, same picture"]},
]},
{v:"1.1.524", date:"2026-12-13", items:[
 {t:"imp", c:{th:"โหลดแผนที่",en:"Map loading"}, th:["โหลดแผนที่แบบ PC: อ่านและเตรียมแผนที่เบื้องหลังระหว่างหน้าโหลด เกมไม่ค้างตอนเข้าแมพ","โหลดรอบตัวก่อน ส่วนที่ไกลหลังหมอกทยอยตามมาระหว่างเล่น เริ่มจากทางที่เดินไป"], en:["Maps load the PC way: read and prepared in the background behind the loading screen, so entering a map no longer freezes","The area around you loads first; far scenery behind the fog follows while you play, starting where you are heading"]},
]},
{v:"1.1.523", date:"2026-12-13", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["มือถือที่แรงพอ (เช่น iPhone รุ่นใหม่) ไม่ถูกล็อกไว้ที่ 30 FPS อีก ขึ้น 40-60 ได้ตามแรงเครื่อง ไม่ลดกราฟิก","ผู้เล่นทุกคนที่มองเห็นขยับและเล่นท่าทุกเฟรมแบบ PC ระบบประหยัดจะทำงานเองเฉพาะตอนเครื่องไม่ไหว","กดเดินแล้วตัวละครออกเดินทันทีแบบ PC"], en:["Phones with power to spare (such as recent iPhones) are no longer held at 30 FPS; they run at 40-60 without lowering graphics","Every visible player moves and animates every frame as on PC; savings switch on only when the phone falls behind","Your character starts walking the moment you move, as on PC"]},
 {t:"fix", c:{th:"ผู้เล่นคนอื่น",en:"Other players"}, th:["ผู้เล่นคนอื่นวิ่งด้วยความเร็วตรงกับเซิร์ฟเวอร์ ไม่เร่ง/ชะลอ และวาร์ปน้อยลงมาก","ไม่ยืนค้างแล้วกระโดดเมื่อเดินไปขอบพื้น","คนหรือมอนที่โดนกระแทกหรือพุ่งเคลื่อนที่ด้วยความเร็วที่ถูกต้อง","คนที่ใช้สกิลหยุดเดินทันที และมอนเข้ามาตีแบบไหลแทนการวาร์ป"], en:["Other players run at the server's speed: less surging and slowing, far fewer warps","No more freezing and jumping at the edge of walkable ground","Knock-backs and dashes move at the right speed","Players stop walking when they cast, and monsters glide into attack range instead of warping"]},
 {t:"imp", c:{th:"ลดการกระตุก",en:"Fewer stutters"}, th:["หน้าต่างคุย NPC ไม่กระตุกตอนอยู่ในปาร์ตี้หรือทำเควส","ไอคอนสกิลและไอเทมโหลดไว้ล่วงหน้า เปิดหน้าต่างครั้งแรกไม่กระตุก","เปลี่ยนชุดหลายชิ้นพร้อมกันไม่กระตุก"], en:["The NPC talk window no longer stutters while in a party or on quests","Skill and item icons load ahead, so windows open without a stutter","Changing several pieces of equipment at once no longer stutters"]},
 {t:"fix", c:{th:"การต่อสู้",en:"Combat"}, th:["ความเร็วโจมตีจากไอเทมเท่ากับบน PC ทุกเครื่อง ไม่ขึ้นกับ FPS","ค่าตัวคูณ EXP ในแอปตรงกับเซิร์ฟเวอร์"], en:["Attack speed from items now matches PC on every phone, whatever the FPS","The app's EXP multiplier matches the server"]},
]},
{v:"1.1.522", date:"2026-12-13", items:[
 {t:"fix", c:{th:"ป๊อกเด้ง",en:"Pok Deng"}, th:["เวลาตัดสินใจ 30 วินาทีต่อตา มีวงนับถอยหลัง","ห้องที่ไม่มีเจ้ามือ กดปุ่ม \"นั่งเจ้ามือ\" ได้ทันที","เจ้ามือออกกลางตาหรือไม่อยู่หน้าจอ เงินเดิมพันคืนผู้เล่น"], en:["30 seconds per turn with a countdown ring","Rooms without a dealer show a \"Sit as dealer\" button","If the dealer leaves mid-round or goes idle, players get their bets back"]},
]},
{v:"1.1.521", date:"2026-12-12", items:[
 {t:"new", c:{th:"ป๊อกเด้ง",en:"Pok Deng"}, th:["หน้าล็อบบี้ป๊อกเด้ง เลือกห้องได้"], en:["A Pok Deng lobby to pick a room"]},
]},
{v:"1.1.520", date:"2026-12-12", items:[
 {t:"new", c:{th:"ป๊อกเด้ง",en:"Pok Deng"}, th:["โต๊ะป๊อกเด้งโฉมใหม่"], en:["A redesigned Pok Deng table"]},
 {t:"fix", c:{th:"ความปลอดภัย",en:"Security"}, th:["ปรับปรุงความปลอดภัย"], en:["Security improvements"]},
]},
{v:"1.1.519", date:"2026-12-11", items:[
 {t:"new", c:{th:"ตั้งค่า",en:"Settings"}, th:["เพิ่มตัวเลือก \"เห็นครบ\" ใน ผู้เล่นที่แสดงเต็มตัว (ตั้งค่า > กราฟิก): เห็นทุกคนในจอเต็มตัว พร้อมท่าและเอฟเฟกต์สกิลทุกระยะ เหมาะกับเครื่องแรง ตอนวอร์คนเยอะ FPS จะลดลง"], en:["New \"See all\" choice in the fully-shown-players setting (Settings > Graphics): everyone on screen in full with skill poses and effects at any distance. Best on strong phones; FPS drops in big wars"]},
 {t:"fix", c:{th:"ตัวละครและสกิล",en:"Characters and skills"}, th:["ตอนคนเยอะหรือเน็ตสะดุด สกิลของคนใกล้ตัวไม่หาย และคนร่ายสกิลไม่ยืนแข็ง","ในแมพวอร์เห็นท่าและเอฟเฟกต์สกิลของคนอื่นไกลขึ้นตอนฉากไม่แน่น"], en:["In crowds or on a shaky connection, skills of players near you no longer go missing and casters no longer stand frozen","In war maps other players' skill poses and effects are seen from further away when the scene is not packed"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ลดอาการกระตุกตอนคนเดินเข้ามา ตอนปาร์ตี้มีบัฟเปลี่ยน และตอนข้อความแชทเข้า","เครื่องที่ยังไหวกลับมา 60 FPS เร็วขึ้นหลังเกมปรับลงเป็น 30","เอฟเฟกต์และท่าทางของคนไกลใช้แรงเครื่องน้อยลง"], en:["Fewer stutters when players walk in, when party buffs change and when chat messages arrive","Phones that can handle it return to 60 FPS sooner after the game drops to 30","Effects and far players' animations use less processing power"]},
 {t:"fix", c:{th:"อัปเดตเกม",en:"Updates"}, th:["แก้หน้าอัปเดตค้างกดปุ่มไม่ได้ ตอนหน้าต่างยืนยันติดตั้งของ Android ไม่ขึ้น"], en:["Fixed the update screen getting stuck when Android's install confirmation does not appear"]},
 {t:"fix", c:{th:"เสียงพูด",en:"Voice chat"}, th:["แก้ปัญหาตอนไมค์หลุดระหว่างพูด"], en:["Fixed a problem when the microphone is lost while talking"]},
]},
{v:"1.1.518", date:"2026-12-11", items:[
 {t:"new", c:{th:"การต่อสู้",en:"Combat"}, th:["ล็อกเป้าอัตโนมัติตอนแตะสกิล เปิดให้ทุกคนตั้งแต่แพตช์นี้ (เป้าใกล้ที่สุด) เลือกได้: ใกล้ที่สุด, HP น้อยที่สุด, HP % น้อยที่สุด (ตั้งค่า > เกม > การต่อสู้)","ลากเล็งสกิลเป็นรูปกรวย เล็งเฉพาะเป้าที่อยู่ในกรวย"], en:["Auto target lock when tapping a skill, on for everyone from this patch (nearest target). Choose nearest, lowest HP or lowest HP % (Settings > Game > Combat)","Dragging a skill now shows a cone and only picks targets inside it"]},
 {t:"new", c:{th:"ระบบอัตโนมัติ",en:"Automation"}, th:["การ์ดบัฟอัตโนมัติ 2 ช่อง ใช้ให้ทุก 10 วินาทีตอนเปิดกินยาอัตโนมัติ"], en:["Two auto buff-card slots, used every 10 seconds while auto potion is on"]},
 {t:"new", c:{th:"อินเตอร์เฟซ",en:"Interface"}, th:["กดปุ่ม F มุมขวาล่าง ปุ่ม F1-F4 จะเด้งขึ้นมาค้างให้กดเปลี่ยนหน้าสกิลทันที กดอีกครั้งเพื่อย่อ","หน้าจัดปุ่มปรับได้เกือบทุกอย่างบนจอ: หลอดเลือด บัฟ แผนที่ย่อ เวลาวอร์ และอื่นๆ พร้อมซ่อนปุ่มที่ไม่ใช้"], en:["Tap the F button to open F1-F4 buttons that stay on screen for instant skill pages; tap again to fold them","The button editor now covers almost the whole HUD: HP bars, buffs, minimap, war timers and more, and can hide what you do not use"]},
 {t:"imp", c:{th:"อินเตอร์เฟซ",en:"Interface"}, th:["ปิดการปัดปุ่มสกิลเพื่อเปลี่ยนหน้า F1-F4 เปลี่ยนหน้าด้วยปุ่ม F อย่างเดียว"], en:["Swiping a skill button no longer changes the F1-F4 page; use the F button instead"]},
 {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["ผู้เล่นที่ตีเราจากไกลในที่คนเยอะ แสดงตัวทันที ไม่ล่องหนเพราะระบบจำกัดจำนวนคน"], en:["In crowds, a player hitting you from afar is drawn at once instead of staying hidden by the player limit"]},
 {t:"fix", c:{th:"ร้านค้าส่วนตัว",en:"Private shop"}, th:["ตัวหนังสือในหน้าร้านค้าไม่กระพริบ"], en:["Text in the private shop window no longer flickers"]},
 {t:"fix", c:{th:"ความเสถียร",en:"Stability"}, th:["แก้แรมรั่วทุกครั้งที่วาร์ป ต้นเหตุที่เกมเด้งออกเองเมื่อเล่นนานๆ","แก้เกมค้างตอนปัดปิดบน iPhone และเกมเด้งเบื้องหลังบนมือถือ OPPO"], en:["Fixed a memory leak on every warp, the cause of the game closing after long play","Fixed hangs when closing the game on iPhone and background crashes on OPPO phones"]},
 {t:"fix", c:{th:"กราฟิก",en:"Graphics"}, th:["ผู้เล่นที่กำลังโหลดไม่เป็นแคปซูลสีดำอีก"], en:["Players still loading no longer show as a black capsule"]},
]},
{v:"1.1.517", date:"2026-12-11", items:[
 {t:"new", c:{th:"การต่อสู้",en:"Combat"}, th:["เลือกวิธีล็อกเป้าตอนลากยิงสกิลได้: ตามทิศนิ้ว, ใกล้ที่สุด, เลือดน้อยที่สุด, % เลือดน้อยที่สุด (ตั้งค่า > เกม > การต่อสู้)"], en:["Choose how dragged skills pick a target: finger direction, nearest, lowest HP or lowest HP % (Settings > Game > Combat)"]},
 {t:"new", c:{th:"อินเตอร์เฟซ",en:"Interface"}, th:["หน้าจัดปุ่มใหม่: ลากมุมกรอบเหลืองเพื่อย่อ/ขยายปุ่ม ปรับความทึบทีละปุ่ม และเก็บชุดปุ่มได้ 3 ชุด A/B/C"], en:["New button editor: drag the corners of the yellow frame to resize a button, set its opacity, and keep three layouts A/B/C"]},
 {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลดอาการกระตุกตอนเข้าแมพและเมื่อเจอผู้เล่นอาชีพใหม่"], en:["Fewer stutters when entering a map and when meeting players of a new class"]},
]},
{v:"1.1.516", date:"2026-12-11", items:[
 {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["Android ที่วิ่งสูงกว่า 60 FPS ไม่นิ่ง จะคุมเฟรมไว้ที่ 60 ให้ภาพสม่ำเสมอขึ้น ไม่ลดกราฟิก"], en:["Android phones that cannot hold more than 60 FPS now stay at an even 60 for a steadier picture, with graphics unchanged"]},
]},
{v:"1.1.515", date:"2026-12-11", items:[
 {t:"fix", c:{th:"ผู้เล่นคนอื่น",en:"Other players"}, th:["ตำแหน่งผู้เล่นคนอื่นตอนวิ่งตรงกับเซิร์ฟเวอร์มากขึ้น","ผู้เล่นที่เพิ่งเข้ามาใกล้จะเห็นชื่อและตัวแบบย่อทันที ไม่ต้องรอโหลดชุดเสร็จ และกดล็อกเป้าได้เลย"], en:["Running players now stay closer to where the server has them","Players who come near show their name and a simple figure right away, before their outfit finishes loading, and can be targeted at once"]},
]},
{v:"1.1.514", date:"2026-12-11", items:[
 {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["มือถือแรม 4 GB ลงมา ใช้หน่วยความจำตอนเข้าเกมน้อยลง ลดการเด้งออกเอง","ลดการกระตุกตอนเจอผู้เล่นคนอื่น ตอนใช้สกิล และในสงครามที่มีคนเยอะ"], en:["Phones with 4 GB of memory or less use less memory when entering the game, so it closes by itself less often","Fewer stutters when meeting other players, when using skills and in crowded wars"]},
 {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["หน้าร้านไอเทม กิลด์ ร้าน NPC และแถบปาร์ตี้ทำงานลื่นขึ้น","ตัวเลขนับเควสไม่ทับกันแล้ว","กดสมัคร Emperium โดยไม่มีกิลด์จะมีข้อความบอกทันที"], en:["The item shop, guild window, NPC shops and party list run more smoothly","Quest counters no longer overlap","Signing up for Emperium without a guild now tells you why right away"]},
]},
{v:"1.1.513", date:"2026-12-10", items:[
 {t:"imp", c:{th:"แลกเปลี่ยน",en:"Trade"}, th:["แตะไอเทมของเราในช่องแลกเปลี่ยนเพื่อดูข้อมูลได้แล้ว ถ้าจะเอาออกให้กดปุ่ม \"นำออกจากช่องแลกเปลี่ยน\""], en:["Tap your own item in a trade to see its details. To take it back, use the button in that window"]},
 {t:"fix", c:{th:"ออโต้",en:"AUTO"}, th:["ปรับปรุงการตรวจสอบสิทธิ์ VIP AUTO"], en:["Improved the AUTO VIP check"]},
]},
{v:"1.1.512", date:"2026-12-10", items:[
 {t:"new", c:{th:"ออโต้",en:"AUTO"}, th:["ระบบ VIP AUTO (Android และ Windows): กดปุ่ม AUTO แล้วเลือก ทดลองฟรี 3 วัน, 7 วัน 29 พ้อยท์ หรือ 30 วัน 99 พ้อยท์ สิทธิ์ใช้ได้ทุกตัวละครในไอดี","หน้าต่าง BOT AUTO บอกวันเปิดสิทธิ์ วันหมดอายุ และเวลาที่เหลือ"], en:["AUTO VIP (Android and Windows): press AUTO to choose a free 3-day trial, 7 days for 29 points or 30 days for 99 points. It covers every character on your account","The BOT AUTO window shows the start date, expiry date and time left"]},
 {t:"fix", c:{th:"ไอเทม",en:"Items"}, th:["กล่องข้าวที่ยังมีเวลาเหลือ แสดงไอคอนและกดยกเลิกได้หลังเข้าเกมใหม่"], en:["Lunch boxes still running after you log back in now show their icon and can be cancelled"]},
]},
{v:"1.1.511", date:"2026-12-10", items:[
 {t:"fix", c:{th:"มอนสเตอร์",en:"Monsters"}, th:["ป้ายชื่อและหลอดเลือดมอนสเตอร์กลับไปอยู่บนหัวตามปกติ","ตีบอสมนุษย์ทดลองและเพชรฆาตขวานไฟ เห็นเลขดาเมจ มิส และคริติคอลแล้ว ไม่หลุดขอบจอด้านบน"], en:["Monster names and HP bars are back over their heads","Damage, miss and critical numbers on the two giant bosses now stay on screen"]},
 {t:"fix", c:{th:"ภารกิจ",en:"Quests"}, th:["แก้ตัวหนังสือทับกันในหน้าภารกิจ"], en:["Fixed overlapping text on the quest page"]},
 {t:"imp", c:{th:"ออโต้",en:"AUTO"}, th:["นำหัวข้อ \"เก็บของ\" ออกจากการตั้งค่า AUTO"], en:["Removed the Loot option from the AUTO settings"]},
]},
{v:"1.1.510", date:"2026-12-09", items:[
 {t:"imp", c:{th:"สงคราม",en:"Wars"}, th:["หลังจบกิจกรรม หน้าสงครามยังแสดงชื่อและไอคอนกิลด์ที่ชนะ และดูอันดับ/อันดับสดของรอบที่แล้วได้ จนกว่ารอบใหม่จะเริ่ม (ทั้ง 3 กิจกรรม)"], en:["After an event ends the war window keeps the winning guild's name and mark and the last round's rankings until the next round starts (all 3 events)"]},
 {t:"fix", c:{th:"สงคราม",en:"Wars"}, th:["ป้าย [AUTO BOT] ไม่ค้างบนหัวผู้เล่นในแมพกิจกรรมแล้ว","กดกลับเข้าสนามไม่ได้ จะขึ้นข้อความบอกเหตุผล","Emperium: ผู้เล่นที่ไม่มีกิลด์นับเป็นฝ่ายของตัวเอง ตีกันได้ปกติเหมือน Tyranny"], en:["The [AUTO BOT] tag no longer sticks over players in event maps","If you cannot return to the battlefield the reason is shown","Emperium: players without a guild are each their own side, like Tyranny"]},
 {t:"imp", c:{th:"ออโต้เควสต์",en:"Quest AUTO"}, th:["ออโต้เควสต์ไม่หยุดตีมอนที่ไล่ตามระหว่างทาง วิ่งไปหามอนเป้าหมายของเควสต์โดยตรง"], en:["Quest AUTO no longer stops to fight monsters chasing it; it goes straight to the quest's monsters"]},
 {t:"fix", c:{th:"ชื่อผู้เล่น",en:"Name tags"}, th:["ชื่อของผู้เล่นที่วิ่งเร็วอยู่ตรงตัวละครแล้ว ไม่ลอยนำหน้าตัว"], en:["A fast runner's name now stays over the character instead of running ahead"]},
 {t:"fix", c:{th:"มอนสเตอร์",en:"Monsters"}, th:["หลอดเลือดบอสตัวใหญ่ไม่ลอยหลุดขอบจอด้านบนแล้ว"], en:["Large bosses' HP bars no longer float off the top of the screen"]},
]},
{v:"1.1.509", date:"2026-12-09", items:[
 {t:"fix", c:{th:"Tyranny",en:"Tyranny"}, th:["ผู้เล่นที่ไม่มีกิลด์นับเป็นฝ่ายของตัวเอง ตีผู้เล่นไม่มีกิลด์คนอื่นได้แล้ว (คนในปาร์ตี้เดียวกันยังตีกันไม่ได้ กิลด์เดียวกันยังเป็นพวกเดียวกัน)"], en:["Players without a guild are now each their own side and can fight other guildless players (party members and guild mates are still allies)"]},
]},
{v:"1.1.508", date:"2026-12-09", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ถ้าเครื่องทำ 60 FPS ไม่ไหว เกมจะล็อกเฟรมให้นิ่งตามจอ (40/45/30) ทุกเฟรมยาวเท่ากัน ภาพตอนวิ่ง/เดินนิ่งขึ้น แล้วลองกลับ 60 เองเป็นระยะ ภาพไม่ลด"], en:["When a phone cannot hold 60 FPS the game holds a steady rate that fits the screen (40/45/30), so running and walking look steady; it tries 60 again from time to time. Graphics are not lowered"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ลดอาการภาพค้างเป็นช่วง ๆ ตอนอยู่ในที่คนเยอะ (เก็บกวาดหน่วยความจำทีละน้อยเร็วขึ้น)"], en:["Fewer short freezes in crowded places (memory is cleaned up in smaller steps, earlier)"]},
 {t:"imp", c:{th:"ภาพ",en:"Graphics"}, th:["ระบบกันกระตุกไม่ลดภาพอีกต่อไป: เงา แสงเรือง เอฟเฟค และผู้เล่นรอบตัวแสดงครบเสมอ"], en:["The stutter guard no longer lowers graphics: shadows, glow, effects and nearby players always show in full"]},
 {t:"imp", c:{th:"ประกาศ",en:"Announcements"}, th:["ประกาศตีบวกของคนเดิมที่เด้งถี่ภายใน 15 วินาที รวมเป็นบรรทัดเดียวในแชท (จำนวนครั้ง สำเร็จ/ไม่สำเร็จ)"], en:["Rapid upgrade notices from the same player within 15 s are grouped into one chat line (count, success/fail)"]},
 {t:"imp", c:{th:"รายงานปัญหา",en:"Problem reports"}, th:["รายงานบันทึกผลการตีบวกของตัวเอง ช่วยทีมงานตรวจสอบเมื่อแจ้งปัญหา"], en:["Reports include your own upgrade results, to help the team check issues you report"]},
]},
{v:"1.1.507", date:"2026-12-09", items:[
 {t:"fix", c:{th:"เอฟเฟคชุดและอาวุธ",en:"Gear effects"}, th:["เอฟเฟคประกายแสงที่วิ่งตามแขน มือ และตัวของชุด/อาวุธ (เช่น หมัดเหล็กไหล) กลับมาแสดงเหมือน PC แล้ว (หายไปตั้งแต่ 1.1.482)"], en:["Sparkle effects that run along the arms, hands and body of gear (e.g. the iron fist) show again as on PC (missing since 1.1.482)"]},
 {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["สีและตัวหนาของข้อความในหน้าตั้งค่า และชื่อเล่นชมรมบนหัวตัวละคร แสดงถูกต้องอีกครั้ง"], en:["Text colours and bold in the options window, and the club nickname above characters, show correctly again"]},
 {t:"fix", c:{th:"รายงานปัญหา",en:"Problem reports"}, th:["การนับเน็ตหลุดไม่นับตอนเกมเปลี่ยนการเชื่อมต่อเองระหว่างเข้าเกม และวันที่ในรายการแครชแสดงถูกบนเครื่องที่ตั้งปฏิทินไทย"], en:["Disconnect counts no longer include the game's own reconnects while entering, and crash list dates show correctly on phones set to the Thai calendar"]},
]},
{v:"1.1.506", date:"2026-12-09", items:[
 {t:"imp", c:{th:"รายงานปัญหา",en:"Problem reports"}, th:["รายงานที่ส่งถึงทีมงานละเอียดขึ้น: จุดที่เกมเด้ง/ค้าง, ปิงและการหลุดของเน็ต, แบตและความร้อน, ไทม์ไลน์ก่อนเกิดปัญหา และไอดี/ตัวละครที่แจ้ง ทำให้แก้ปัญหาได้ตรงจุดขึ้น"], en:["Reports reaching the team are more detailed: where the game crashed or froze, ping and disconnects, battery and heat, a timeline before the problem and the reporting account/character, so issues can be fixed at the source"]},
 {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["เกมเก็บข้อมูลว่าภาพสะดุดเพราะส่วนไหน (UI เอฟเฟค ชุด/อาวุธ แผนที่ ตัวละคร) และแรมแต่ละส่วน โดยไม่ทำให้เกมกระตุก เพื่อใช้ปรับให้ลื่นขึ้นในเวอร์ชันถัดไป"], en:["The game now records what causes stutters (UI, effects, worn sets, maps, characters) and how RAM is split, without causing stutters itself, to make the next versions smoother"]},
 {t:"imp", c:{th:"iPhone",en:"iPhone"}, th:["รับรายงานสาเหตุที่ iOS ปิดเกม (แรมเต็ม ค้าง แครช) จาก Apple โดยตรง"], en:["Receives Apple's own reports on why iOS closed the game (memory, hang, crash)"]},
]},
{v:"1.1.505", date:"2026-12-09", items:[
 {t:"imp", c:{th:"การต่อสู้",en:"Combat"}, th:["เห็นเลขดาเมจของผู้เล่นอื่นที่ตีกันในระยะ 30 เมตรบนจอ (จำกัดจำนวนพร้อมกันเพื่อไม่ให้กระตุก)"], en:["See damage numbers of other players fighting within 30 m on screen (capped so it never stutters)"]},
 {t:"imp", c:{th:"แผนที่กิจกรรม",en:"Event maps"}, th:["ออโต้สกิลใช้ไม่ได้ในแผนที่ Tyranny, Club War และ Emperium (ถ้าเปิดค้างไว้ จะปิดให้เองเมื่อเข้าแผนที่)"], en:["Auto skill is disabled in Tyranny, Club War and Emperium (it switches off by itself on entering)"]},
 {t:"fix", c:{th:"สงครามสถาบัน",en:"School war"}, th:["แถบเลือดเสาสถาบันอยู่กลางตัวเสาเหมือนกันทุกเครื่อง"], en:["School pillar health bars sit mid-pillar on every device"]},
 {t:"fix", c:{th:"GM",en:"GM"}, th:["หน้า GM ค้นหาไอเทมเจอครบทุกชิ้นตามไฟล์ PC และเปลี่ยนชื่อผู้เล่นที่ออนไลน์อยู่ได้"], en:["GM item search lists every item from the PC data, and renaming an online player works"]},
]},
{v:"1.1.504", date:"2026-12-08", items:[
 {t:"imp", c:{th:"ป้ายชื่อ",en:"Name plates"}, th:["คนเยอะแค่ไหนก็เห็นป้ายชื่อทุกคนในระยะ 45 เมตร และป้ายชื่อไม่กระพริบรัวๆ อีก"], en:["Every name plate within 45 m now shows however crowded it is, and plates no longer blink rapidly"]},
 {t:"fix", c:{th:"ช่องลัด",en:"Quick slots"}, th:["แตะช่องลัดตอนเกมกระตุก จะไม่เด้งหน้าต่างตั้งค่าช่องลัดขึ้นมาเองอีก (กดค้างตั้งใจยังใช้ได้)"], en:["Tapping a quick slot during a stutter no longer opens the quick slot settings by itself (a deliberate hold still does)"]},
 {t:"fix", c:{th:"ไอเทม",en:"Items"}, th:["ระดับตีบวกโชว์ตรงกับ PC ไอเทมที่มีออปชั่นตีบวกเพิ่ม จะไม่ขึ้นเกิน +9 อีก (พลังจริงไม่เปลี่ยน)"], en:["Enhancement grades now match PC: items with an extra enhancement option no longer show above +9 (actual stats unchanged)"]},
 {t:"fix", c:{th:"GM",en:"GM"}, th:["หน้า GM ค้นหาไอเทมด้วยรหัสแบบ PC ได้ เช่น 77 7, 77_7 หรือ IN_077_007"], en:["GM panel item search accepts PC-style codes such as 77 7, 77_7 or IN_077_007"]}
 ]},
{v:"1.1.502", date:"2026-12-08", items:[
 {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["ผู้เล่นที่โจมตีเราหรือเป้าของเรา จะโผล่บนจอก่อนคนอื่นทันที ไม่โดนดาเมจจากคนที่ยังมองไม่เห็นอีก"], en:["Players who attack you or your target now appear on screen first, so you are no longer hit by someone you cannot see yet"]},
 {t:"fix", c:{th:"ดาเมจ",en:"Damage"}, th:["ตอนคนเยอะ ตัวเลขดาเมจของเราไม่โดนดาเมจคนอื่นเบียดหายอีก"], en:["In crowds, your own damage numbers are no longer pushed off screen by other players' numbers"]},
 {t:"imp", c:{th:"เน็ต",en:"Network"}, th:["รายงานปัญหาเก็บข้อมูลเน็ตสะดุด เพื่อแยกว่าอาการหน่วงมาจากเน็ตหรือจากเครื่อง"], en:["Problem reports now record network stalls, to tell network lag apart from device lag"]}
 ]},
{v:"1.1.501", date:"2026-12-08", items:[
 {t:"fix", c:{th:"ท่าวิ่ง",en:"Running"}, th:["ขาของผู้เล่นคนอื่นก้าวตามความเร็วจริงของตัว เท้าไม่ไถล เหมือนบน PC แม้ตอนวิ่งเร็วในกิจกรรมที่คนเยอะ"], en:["Other players' legs now keep pace with how fast they really move, so feet no longer slide, like on PC, even when running fast in crowded events"]},
 {t:"fix", c:{th:"ท่าวิ่ง",en:"Running"}, th:["คนที่วิ่งเร็วกว่าปกติขยับท่าทุกเฟรม ไม่กระตุกเป็นจังหวะ และขาตัวเราเองก้าวพอดีกับความเร็วตัวตลอด"], en:["Fast runners animate every frame instead of in steps, and your own legs always match your speed"]}
 ]},
{v:"1.1.500", date:"2026-12-08", items:[
 {t:"fix", c:{th:"เสียง",en:"Voice"}, th:["ไมค์ห้องกิลด์ (iPhone): กดพูดและปล่อยไมค์ไม่ทำให้เกมค้างอีก และไมค์เปิดเตรียมไว้ 1 นาทีหลังพูด เสียงสะท้อนลดลง"], en:["Guild room mic (iPhone): pressing and releasing the mic no longer freezes the game, and the mic stays warm for a minute after talking so echo is much lower"]},
 {t:"fix", c:{th:"เสียง",en:"Voice"}, th:["ระหว่างกดพูด เสียงเพลงและเอฟเฟคในเกมเงียบลง ไมค์จะส่งเฉพาะเสียงเรา"], en:["While you talk, game music and effects fade out so only your voice goes through the mic"]},
 {t:"fix", c:{th:"แชท",en:"Chat"}, th:["แชทคลับ พันธมิตร และแชทพื้นที่ ไม่ขึ้นซ้ำสองบรรทัดในเครื่องคนส่ง"], en:["Club, alliance and regional chat no longer shows twice for the sender"]},
 {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["ผู้เล่นคนอื่นไม่ยืนค้างเป็นหุ่นแล้ววาปในที่คนเยอะ และร่างของคนที่ออกเกมไปแล้วไม่ค้างอยู่บนจอ"], en:["Other players no longer stand frozen and then warp in crowds, and players who logged out no longer leave a body on screen"]}
 ]},
{v:"1.1.499", date:"2026-12-08", items:[
 {t:"fix", c:{th:"อัปเดต",en:"Updates"}, th:["แถบแจ้งเวอร์ชันใหม่: ข้อความสั้นลงและย่อให้พอดี ไม่ทับปุ่มอัปเดตอีก"], en:["New-version notice: shorter text that always fits and no longer runs under the update button"]}
 ]},
{v:"1.1.498", date:"2026-12-08", items:[
 {t:"fix", c:{th:"กิจกรรม",en:"Events"}, th:["หลอดไอคอนสถาบันของเสาโรงไฟฟ้ากลับมาอยู่กลางเสา และหลอดคริสตัล Emperium อยู่กลางตัวคริสตัล (ไม่หลุดขอบจอ)"], en:["The school bar of the power-station towers sits on the middle of the tower again, and the Emperium crystal bar on the middle of the crystal (kept on screen)"]},
 {t:"fix", c:{th:"เควส",en:"Quests"}, th:["เควสทำความสะอาดหอพัก: ถือไม้กวาดไปหา ผ.อ. แล้วเริ่มเควสและส่งขยะได้ ไม่ต้องโยนไม้กวาดแล้วเก็บใหม่ และปุ่มส่งเควสที่ NPC ขึ้นเสมอเมื่อเควสรอส่ง"], en:["Dorm-cleaning quest: bring the broom to the principal to start it and hand in the trash, no need to drop and pick the broom up again; a quest waiting at an NPC always shows its hand-in button"]},
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["ป้ายหลอดเลือดของผู้เล่นที่เลือกเบาลง ไม่ทำให้หน้าจอ UI ทั้งหมดวาดใหม่ตอนตีกัน"], en:["The selected player's HP plate is lighter and no longer makes the whole HUD redraw during fights"]}
 ]},
{v:"1.1.497", date:"2026-12-08", items:[
 {t:"fix", c:{th:"เอฟเฟค",en:"Effects"}, th:["สายฟ้าของชุดอาวุธอัคคีพิพากษาทุกอาชีพ (หมัด ดาบ ธนู ไม้เท้า) ติดไปกับอาวุธตลอด ไม่ทิ้งเป็นเส้นยาวบนพื้นตอนวิ่งหรือออโต้"], en:["The lightning of every thunder weapon costume (fist, sword, bow, staff) stays on the weapon and is no longer left as long lines on the ground while running or on auto"]}
 ]},
 {v:"1.1.496", date:"2026-12-08", items:[
 {t:"new", c:{th:"ออโต้",en:"Auto"}, th:["ตั้งค่าออโต้เพิ่ม \"เมื่อตายให้ใช้สร้อยคืนชีพแล้วออโต้ต่อ\": ตายแล้วใช้สร้อยทันทีที่เซิร์ฟเวอร์อนุญาต แล้วล่าต่อที่จุดเดิม (แมพกิจกรรมใช้การฟื้นแบบเดิม)"], en:["New auto setting \"revive with the necklace and keep hunting\": after death the necklace is used as soon as the server allows and auto hunts on at the same spot (event maps keep their own revive)"]},
 {t:"fix", c:{th:"อัปเดต",en:"Updates"}, th:["iPhone: แถบแจ้งเวอร์ชันใหม่จะขึ้นเมื่อ TestFlight มีตัวให้ติดตั้งจริงแล้วเท่านั้น"], en:["iPhone: the new-version notice only appears once TestFlight really offers that version"]},
 {t:"fix", c:{th:"เอฟเฟค",en:"Effects"}, th:["สายฟ้าของชุดอาวุธอัคคีพิพากษาอยู่บนกำปั้นตาม PC ไม่ไปตั้งอยู่บนพื้นข้างตัวละคร"], en:["The lightning of the thunder weapon costumes now runs along the fist like on PC instead of standing on the ground beside the character"]}
 ]},
 {v:"1.1.495", date:"2026-12-08", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Performance"}, th:["ระบบอุ่นเชเดอร์ใหม่: เกมจดว่าเครื่องวาดเอฟเฟค/ชุด/วัสดุแบบไหนจริง แล้ววาดอุ่นไว้หลังจอโหลดแมพ ลดอาการกระตุกตอนเจอของใหม่ (ระบบเดิมใช้ไม่ได้ในแอปที่แจกจริง)","เครื่องที่ไม่ร้อนจะไม่ถูกล็อคเฟรมต่ำกว่า 60 อีก การกระตุกครั้งเดียวไม่ทำให้เกมลดเฟรมหรือลดภาระ","iPhone ProMotion อ่านรอบจอ 120Hz ได้ถูกต้อง"], en:["New shader warm-up: the game notes which effects, outfits and materials this phone really draws and draws them once behind the map loading screen, so new things no longer hitch the first time (the old warm-up did not work in release builds)","A phone that is not hot is no longer locked under 60 FPS; a single hitch no longer lowers the frame rate or the load level","iPhone ProMotion panels are read correctly as 120 Hz"]},
 {t:"imp", c:{th:"อัปเดต",en:"Updates"}, th:["แถบแจ้งเวอร์ชันใหม่ย้ายลงใต้แถบเมนู ไม่ทับปุ่ม ข้อความบรรทัดเดียว กรอบเหมือนหน้าต่างในเกม","Android มีปุ่มอัปเดต: กดแล้วยืนยัน เกมจะไปโหลดแพตช์แล้วกลับเข้าตัวละครเดิมให้เอง"], en:["The new-version notice now sits under the top menu bar without covering buttons, on one line, in the game window style","Android gets an update button: confirm, the game patches and signs you back in to the same character"]}
 ]},
 {v:"1.1.494", date:"2026-12-08", items:[
 {t:"fix", c:{th:"ควบคุม",en:"Controls"}, th:["ลากเล็งสกิล: ลูกศรชี้ตามทิศที่ลากออกจากปุ่มสกิลตลอด ลากไกลแล้วไม่เด้งกลับมาทางนิ้ว และไม่หมุนตามตัวละครหรือกล้องที่กำลังตามตัว"], en:["Skill drag aim: the arrow always follows the drag from the skill button, no longer swings back toward the thumb on long drags, and does not turn with the character or the following camera"]}
 ]},
 {v:"1.1.493", date:"2026-12-08", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Performance"}, th:["รายการเชเดอร์ที่เครื่องเคยใช้ถูกเก็บข้ามแพชแล้ว (เดิมเริ่มใหม่ทุกเวอร์ชั่น) เกมอุ่นไว้หลังจอโหลด ลดกระตุกครั้งแรกที่เห็นเอฟเฟค/ชุดใหม่","ท่าสกิลของแต่ละอาชีพทยอยเตรียมไว้ล่วงหน้าเมื่อเจอผู้เล่นอาชีพนั้น ไม่กระตุกตอนคนข้าง ๆ กดสกิลครั้งแรก"], en:["The list of shaders this phone has used is now kept across patches (it used to start over every version) and is prepared behind the loading screen, so new effects and outfits no longer hitch the first time","Each class's skill animations are prepared in the background when a player of that class appears, so a nearby player's first skill no longer hitches"]},
 {t:"fix", c:{th:"เอฟเฟค",en:"Effects"}, th:["แก้หางเอฟเฟค (เช่นปีก ryg_stl) ที่ลากเส้นยาวผิดปกติเมื่อกลับมาโชว์หรือเมื่อตัวละครถูกย้ายตำแหน่ง"], en:["Fixed effect trails (such as the ryg_stl wings) drawing a long streak when shown again or when a character was moved"]}
 ]},
 {v:"1.1.492", date:"2026-12-08", items:[
 {t:"fix", c:{th:"เอฟเฟค",en:"Effects"}, th:["แก้วงขาวทึบใหญ่รอบตัวละครที่ใส่ต่างหูโลกันตร์ ตอนโดนบัพ Frenzy Attack ของพระ: เรืองแสงของบัพตัดส่วนใสของชิ้นชุดเหมือน PC","แผ่นฐานใสของต่างหูโลกันตร์ไม่โผล่เป็นแผ่นขาวอีก ทั้งตอนรวมร่าง ฝูงชน และเงาซ้อนตอนโจมตี วงสีของต่างหูยังขึ้นครบ"], en:["Fixed a big solid white swirl around players wearing a Lokan earring when buffed with the priest's Frenzy Attack: the buff glow now skips the clear parts of each piece, as on PC","The Lokan earring's clear base sheet no longer shows as a white sheet (merged far players, crowds, attack afterimages); the coloured loops still show"]}
 ]},
 {v:"1.1.491", date:"2026-12-08", items:[
 {t:"imp", c:{th:"ความลื่น",en:"Performance"}, th:["Android 12 ขึ้นไป: บอกเครื่องล่วงหน้าว่าแต่ละเฟรมต้องเสร็จภายในเวลาเท่าไร (ADPF) เครื่องเร่ง CPU ก่อนเฟรมจะหลุด และผ่อนเมื่อว่าง ร้อนน้อยลง เฟรมนิ่งขึ้น","รองรับ Game Mode ของ Android: โหมดประหยัดแบตจะล็อคเฟรมนิ่ง 40/45/30 ส่วนภาพเหมือนเดิม (ไม่ให้เครื่องลดความละเอียดเอง)","เก็บรายการเชเดอร์ที่เครื่องเคยใช้ แล้วเตรียมไว้ล่วงหน้าตอนโหลดแมพ ลดกระตุกตอนเห็นสกิล/ชุด/ของใหม่ครั้งแรก"], en:["Android 12+: the phone is told how long each frame may take (ADPF), so it speeds up before a frame would be late and slows down when there is room: cooler and steadier","Android Game Mode support: battery mode holds a steady 40/45/30 lock with the picture unchanged (the phone may not lower the resolution)","Shaders this phone has used are remembered and prepared during map loading, so a new skill, costume or object no longer hitches the first time"]},
 {t:"imp", c:{th:"การควบคุม",en:"Controls"}, th:["จอยสติกนุ่มขึ้น ทิศทางไม่สั่นตามนิ้ว แต่ยังเริ่มเดินทันที"], en:["Smoother joystick: the direction no longer twitches with your thumb, and walking still starts instantly"]},
 {t:"imp", c:{th:"ฝูงชน",en:"Crowds"}, th:["เครื่องแรม 6GB ใช้การ์ดจอทำท่าทางฝูงชนได้แล้ว (เดิมเฉพาะ 8GB ขึ้นไป)","ผู้เล่นอื่นเดินตามเส้นทางนุ่มขึ้น เลี้ยวเป็นโค้งไม่หักมุม"], en:["6 GB phones now use the graphics card for crowd animation (was 8 GB+ only)","Other players move more smoothly and turn in curves instead of sharp snaps"]}
 ]},
 {v:"1.1.490", date:"2026-12-08", items:[
 {t:"new", c:{th:"แจ้งเตือน",en:"Notice"}, th:["ป้ายแจ้งด้านบนจอเมื่อมีเกมรุ่นใหม่ (iPhone มีปุ่มเปิด TestFlight) กด × ซ่อนได้ 30 นาที"], en:["A notice at the top tells you when a newer version is out (iPhone gets a TestFlight button); × hides it for 30 minutes"]},
 {t:"imp", c:{th:"ความลื่น",en:"Performance"}, th:["ไม่ลดความละเอียดภาพอัตโนมัติอีกต่อไป เครื่องที่ทำ 60 ไม่ไหวจะล็อคเฟรมนิ่ง 40/45/30 ให้ลงตัวกับรอบจอแทน","ตัวเลือก 45 FPS ใช้โหมดจอ 90Hz ถ้ามี และเช็ครอบจอจริงทุก 2 วินาที","กล้องและเวลาเฟรมเกลี่ยให้นิ่ง ภาพไม่สั่นตอนวิ่ง"], en:["Automatic resolution lowering is gone: a phone that cannot hold 60 gets a steady 40/45/30 lock that matches its screen instead","The 45 FPS option uses a 90 Hz screen mode where available, and the real refresh rate is checked every 2 seconds","Camera and frame timing are smoothed, so the picture no longer shakes while running"]},
 {t:"fix", c:{th:"ลดกระตุก",en:"Hitches"}, th:["เปิดร้านค้าไอเท็ม หน้าต่างสกิล และผู้เล่นที่เดินเข้าจอ สร้างทีละส่วนหลายเฟรม ไม่กระตุก","ผู้เล่นอื่นเลื่อนไหลแทนวาร์ป และเกลี่ยความสูงตอนเดินขึ้นลง","เตรียมร่างตัวละครและตัวอักษรไทยไว้ตอนโหลดแมพ เก็บขยะหน่วยความจำตอนโหลด/ยืนนิ่ง"], en:["The item shop, skill window and players walking into view are built over several frames, so nothing hitches","Other players glide instead of warping, and height steps are smoothed","Character bodies and Thai text are prepared during map loading, and memory is cleaned while loading or standing still"]},
 {t:"imp", c:{th:"ฝูงชน",en:"Crowds"}, th:["มอนสเตอร์ตัวซ้ำในฝูงวาดรวมทีเดียว เอฟเฟคเดียวกันที่ซ้อนเกิน 3 ชั้นจะซ่อนชั้นเกิน และเงาจริงเฉพาะตัวสำคัญ (ตัวเอง ปาร์ตี้ คนใกล้)"], en:["Identical monsters in big groups are drawn together, the same effect stacked more than 3 times hides the extras, and real shadows are kept for those who matter (you, your party, nearby players)"]}
 ]},
 {v:"1.1.489", date:"2026-12-08", items:[
 {t:"fix", c:{th:"สงคราม",en:"War"}, th:["แก้ศพผู้เล่นที่เกิดใหม่แล้วยังยืนค้างที่จุดตายบนจอคนอื่น และการล็อคเป้าที่ไปติดศพเก่า","หลอดเลือด/ไอคอนสถาบันของเสาย้ายมาอยู่กลางจอด้านบน ไม่ถูกขอบจอตัด"], en:["A revived player's old body no longer stays standing where he died on other screens, and targeting no longer locks onto it","The tower's school bars now sit at the top centre of the screen, no longer cut off by the edge"]},
 {t:"fix", c:{th:"หน้าจอ",en:"HUD"}, th:["ไอคอนกิลไม่ทับชื่อแผนที่ใต้มินิแมพ และแถวชื่อแผนที่ไม่ล้นไปทับไอคอนบัพกิจกรรม (ชื่อยาวจะย่อ/ตัดให้พอดี)"], en:["The guild mark no longer covers the map name under the minimap, and the line no longer runs into the event buff icons (long names shrink or are cut)"]}
 ]},
 {v:"1.1.488", date:"2026-12-07", items:[
 {t:"imp", c:{th:"ลดความร้อน",en:"Cooler phone"}, th:["เครื่องร้อนช้าลง แบตอยู่นานขึ้น โดยภาพคมชัดเท่าเดิม: เปิดหน้าต่างเต็มจอ (ร้านค้า กระเป๋า กาชา เติมเงิน) หรือไม่ได้แตะจอสักพัก เกมจะวาดภาพถี่น้อยลง แตะจอแล้วกลับมาลื่นเต็มที่ทันที"], en:["Phones run cooler and the battery lasts longer with the same sharp picture: full-screen windows and a while without touching the screen draw fewer frames; the next touch brings the full frame rate back"]},
 {t:"fix", c:{th:"กระเป๋า",en:"Bag"}, th:["แก้ error ที่อาจเกิดตอนกระเป๋ารีเฟรช"], en:["Fixed a rare error when the bag refreshed"]}
 ]},
 {v:"1.1.487", date:"2026-12-07", items:[
 {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นตอนกิจกรรมและที่คนเยอะ โดยภาพคมชัดเท่าเดิม: ไม่สร้างเอฟเฟคสกิลและเลขดาเมจที่อยู่นอกจอ ท่าสกิลของคนที่อยู่ไกลมากใช้แรงเครื่องน้อยลง เลขดาเมจใช้ซ้ำไม่สร้างใหม่ทุกครั้ง","เปิดร้านไอเทมค้างไว้ไม่กระตุกเวลาคนอื่นซื้อของ"], en:["Smoother events and crowds with the same sharp picture: off-screen skill effects and damage numbers are skipped, far players' skill poses cost less, damage numbers are reused","An open item shop no longer stutters when other players buy"]}
 ]},
 {v:"1.1.486", date:"2026-12-07", items:[
 {t:"fix", c:{th:"ออร่า",en:"Aura"}, th:["แก้ออร่าโลกันตร์ (ต่างหู) ที่ขึ้นเป็นแผ่นสีขาวเพี้ยน ตอนนี้วงแหวนหมุนรอบตัวละครเหมือน PC ทุกสี ทั้งในเกมและหน้าตัวอย่างกาชา"], en:["Fixed the Lokan aura earring drawing as a distorted white sheet; the ring now spins around the character like on PC, in all colours, in game and in the gacha preview"]},
 {t:"imp", c:{th:"เติมเงิน",en:"Top-up"}, th:["พ้อยเข้าแล้วมีป็อปอัปกลางจอบอกยอดที่ได้ ยอดคงเหลือ และบัตรโปรสะสมที่ได้รับ","เติมสำเร็จแล้วกล่อง QR กลับไปหน้าแรก","วันที่ในประวัติเติมเงินแสดงเป็น พ.ศ. ถูกต้อง"], en:["A popup shows the points received, your balance and any promo cards when a top-up lands","The QR box returns to its first page after a successful top-up","Top-up history dates now show correctly"]},
 {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ป้าย MMR และตราชมรมบนหัวตัวละครเบาลง ลดอาการกระตุกในที่คนเยอะ"], en:["Lighter MMR badges and club marks over characters, less stutter in crowds"]}
 ]},
 {v:"1.1.485", date:"2026-12-07", items:[
 {t:"new", c:{th:"เติมเงิน",en:"Top-up"}, th:["เติมพ้อยในเกมด้วย QR พร้อมเพย์ตามแพ็กที่เลือก โอนแล้วกด \"แนบสลิป\" เลือกรูปจากอัลบั้ม ระบบตรวจสลิปและเติมพ้อยให้อัตโนมัติ (1 บาท = 1 พ้อย + โบนัส 10%)","หน้าประวัติเติมเงินแสดงรายการเติมจริงจากเซิร์ฟเวอร์"], en:["Top up points in game with a PromptPay QR for the chosen pack; after paying, tap \"Attach slip\" and pick it from the album, and the slip is checked and points are added automatically (1 baht = 1 point + 10% bonus)","Top-up history shows your real top-ups from the server"]},
 {t:"new", c:{th:"โปรสะสม",en:"Top-up promo"}, th:["โปรเติมสะสม: ทุกรอบ 6,000 บาท ถึง 1,000 / 3,000 / 4,000 / 6,000 ได้บัตรโปรโมชั่นสะสม 1K / 3K / 4K / 6K เข้าคลังไอเทมอัตโนมัติ ครบรอบแล้ววนรอบใหม่ ยอดเกินยกไปรอบถัดไป"], en:["Cumulative top-up promo: every 6,000 baht round gives the 1K / 3K / 4K / 6K promo cards at 1,000 / 3,000 / 4,000 / 6,000 baht, straight to the item storage; rounds repeat and extra baht carries over"]}
 ]},
 {v:"1.1.484", date:"2026-12-07", items:[
 {t:"new", c:{th:"กาชา",en:"Gacha"}, th:["หมวดใหม่ \"ออร่า\" ในหน้ากาชา รวมตู้ต่างหูออร่า วิญญาณ / วงเวทนิรันดร์ / โลกันตร์ แยกตู้ละ 1 ชุด การันตีหมุนครบ 100 ได้กล่องต่างหูแน่นอน"], en:["New \"Aura\" gacha group: Spirit, Eternal Magic Circle and Lokan aura earring gachas, each guaranteeing its earring box on the 100th pull"]},
 {t:"imp", c:{th:"ออโต้",en:"Auto"}, th:["ออโต้และออโต้เควส เดินเข้าระยะสกิลครั้งเดียวแล้วยืนตี ไม่เดินชิดมอนทุกครั้ง"], en:["Auto and quest auto walk into skill range once and attack from there instead of closing in every time"]},
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["ลดอาการกระตุกตอนเจอผู้เล่นใหม่: โหลดลายชุดล่วงหน้า เตรียมตัวละครในเฟรมที่ว่าง และแยกป้ายชื่อเป็นกลุ่มย่อย","iPhone แรม 3GB ประหยัดแรมเพิ่ม และ Android ทุกเครื่องคืนหน่วยความจำเร็วขึ้น ลดการเด้งออก","ร้านไอเทมไม่กระพริบวาดใหม่ตอนสินค้าไม่เปลี่ยน"], en:["Less stutter when new players appear: outfit textures load ahead, characters are prepared in quiet frames and name tags are split into small groups","3 GB iPhones save more memory and every Android phone frees memory sooner, so the game is closed less often","The item shop no longer redraws when nothing changed"]}
 ]},
 {v:"1.1.483", date:"2026-12-07", items:[
 {t:"new", c:{th:"ตั้งค่า",en:"Settings"}, th:["เพิ่มตัวเลือกล็อกเฟรม 80 FPS (เลือกได้ 30 / 45 / 60 / 80 / แม็กซ์) ล็อก 60 หรือ 80 แล้วจอจะสลับโหมด Hz ให้ตรงกัน ภาพนิ่งไม่สั่น"], en:["New 80 FPS frame lock (30 / 45 / 60 / 80 / Max); the 60 and 80 locks also switch the screen to the matching refresh rate"]},
 {t:"new", c:{th:"Tyranny",en:"Tyranny"}, th:["หลอดดาเมจสามโรงเรียนเหนือเสาโชว์ทันทีที่เลือกเสา ไม่ต้องรอโดนตีครั้งแรก"], en:["The three school bars over a tower show as soon as it is selected, before the first hit"]},
 {t:"imp", c:{th:"หน้าจอ",en:"HUD"}, th:["ปุ่มโจมตีธรรมดาเล็กลง 20%"], en:["The basic attack button is 20% smaller"]},
 {t:"imp", c:{th:"สกิล",en:"Skills"}, th:["ปรับค่าสกิลที่เพี้ยนระหว่างขั้นให้ไล่ตามขั้นถูกต้อง (ดาเมจ ระยะ มุม จำนวนเป้า คูลดาวน์)"], en:["Skill levels with out-of-order values were corrected (damage, range, angle, targets, cooldown)"]},
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["ภาพสั่นตอนเดินเจอผู้เล่นเยอะ: ถ้าเครื่องทำ 80 FPS ไม่ไหวจะลดเป็น 60 นิ่งๆ ให้เอง","มือถือ Android แรม 4GB ลงไปใช้โหมดประหยัดแรมอัตโนมัติ ลดการเด้งออก","แก้แอปเด้งตอนโหลดท่าทางตัวละครบางเครื่อง"], en:["Less judder in crowds: a phone that cannot hold 80 FPS settles at a steady 60","Android phones with 4 GB RAM or less use a memory saver automatically","Fixed a crash while preparing character animations on some phones"]},
 {t:"fix", c:{th:"แชท",en:"Chat"}, th:["แก้ตัวหนังสือในช่องแชททับกัน"], en:["Fixed overlapping letters in the chat box"]}
 ]},
 {v:"1.1.482", date:"2026-12-07", items:[
 {t:"new", c:{th:"เสียง",en:"Voice"}, th:["ตัดเสียงสะท้อน (เสียงตัวเองย้อนกลับ) ด้วยตัวกรองของเครื่องทั้ง Android และ iPhone คุยเสียงชัดขึ้น"], en:["Echo cancelling built into the phone (Android and iPhone): your own voice no longer comes back to you"]},
 {t:"imp", c:{th:"ความลื่น",en:"Performance"}, th:["หน้าจอ HUD วาดใหม่เฉพาะส่วนที่เปลี่ยน (ช่องกระเป๋า หน้าตัวละคร สกิล เควส ร้านค้า)","เอฟเฟคที่อยู่นอกจอไม่ถูกคำนวณ และแต่งตัวผู้เล่นใหม่ทีละขั้นไม่ให้กระตุก"], en:["The HUD only redraws the parts that change (bag cells, character page, skills, quests, shop)","Effects off screen are skipped, and new players are dressed in steps to avoid hitches"]},
 {t:"fix", c:{th:"iPhone",en:"iPhone"}, th:["iPhone แรม 3–4GB คืนหน่วยความจำทีละน้อยและใช้แคชเล็กลง ลดอาการเด้งออกระหว่างเล่น"], en:["iPhones with 3–4 GB RAM free memory a little at a time and use smaller caches, so the game closes far less often"]}
 ]},
 {v:"1.1.481", date:"2026-12-06", items:[
 {t:"imp", c:{th:"เสียง",en:"Voice"}, th:["ห้องเสียงกิล ห้องเสียงปาร์ตี้ และโทร 1-1 คุยกันได้แม้อยู่คนละแมพ/คนละแชนแนล"], en:["Guild voice, party voice and 1-1 calls now work across different maps and channels"]},
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["iPhone คุมจังหวะเฟรมนิ่งขึ้น ไม่ติดเพดาน 90","Android แรม 4GB ลงไปคืนหน่วยความจำตอนเปลี่ยนแมพ ลดการเด้งออก"], en:["Steadier frame pacing on iPhone without a 90 FPS cap","Android phones with 4 GB RAM or less free memory on map change, so the game closes less often"]}
 ]},
 {v:"1.1.480", date:"2026-12-06", items:[
 {t:"fix", c:{th:"กระเป๋า",en:"Bag"}, th:["เปิดกระเป๋าค้างไว้ตอนเก็บของไม่กระตุก วาดใหม่เฉพาะช่องที่เปลี่ยน"], en:["No more hitch when looting with the bag open: only changed cells are redrawn"]}
 ]},
 {v:"1.1.479", date:"2026-12-06", items:[
 {t:"new", c:{th:"กิจกรรม",en:"Events"}, th:["เข้ากิจกรรมสงครามที่เริ่มไปแล้วได้ และถ้าหลุดออกมีปุ่มถามให้กลับเข้าไปใหม่"], en:["You can join a war event that has already started, and you are asked to rejoin if you drop out"]},
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["เปิดร้านค้าหรือกระเป๋าค้างไว้ไม่ทำให้เกมค้าง","ผู้เล่นที่อยู่ไกลในฝูงชนเดินไหลลื่น ไม่กระโดดเป็นช่วงๆ","ป้ายชื่อตอนสงครามขยับตามตัวทุกเฟรม (เครื่องกลาง-แรง)"], en:["Keeping the shop or bag open no longer freezes the game","Far players in crowds glide smoothly instead of jumping","War name tags follow players every frame (mid and strong phones)"]}
 ]},
 {v:"1.1.478", date:"2026-12-06", items:[
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["ลดกระตุกตอนเจอผู้เล่นใหม่: เตรียมชุด อาวุธ ผม หน้า และท่าโจมตีล่วงหน้า แล้วใส่ตัวละครเข้าโลกทีละคนต่อเฟรม","ร้านค้าไอเท็มไม่วาดใหม่บ่อยเกินไป"], en:["Fewer hitches when new players appear: clothes, weapons, hair, face and first attacks are prepared ahead, and players are added one per frame","The item shop no longer redraws too often"]}
 ]},
 {v:"1.1.477", date:"2026-12-06", items:[
 {t:"imp", c:{th:"กิล",en:"Guild"}, th:["ปุ่มห้องเสียงกิลขนาดพอดี มีชื่อคนบนที่นั่ง และหน้าต่างห้องไม่ถูกบัง"], en:["Guild voice room: right-sized button, names on seats, and the room window is no longer covered"]},
 {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["สร้างตัวละครไม่สำเร็จแล้วลองใหม่ได้ทันที"], en:["Character creation can be retried right away if it fails"]},
 {t:"imp", c:{th:"GM",en:"GM"}, th:["เครื่องมือ GM ดูรายละเอียดผู้เล่น ประวัติการลงโทษ ชื่อไอเท็ม และตู้เก็บของ"], en:["GM tools show player details, punishment history, item names and the locker"]}
 ]},
 {v:"1.1.476", date:"2026-12-06", items:[
 {t:"new", c:{th:"กิล",en:"Guild"}, th:["ห้องเสียงกิล: มีหัวห้อง ปิดไมค์สมาชิกได้"], en:["Guild voice room with hosts who can mute members"]},
 {t:"imp", c:{th:"กิล",en:"Guild"}, th:["อัปโหลดตรากิลบน iPhone ได้ พร้อมคำแนะนำขนาดภาพ"], en:["Guild marks can be uploaded on iPhone, with size tips"]},
 {t:"fix", c:{th:"การเชื่อมต่อ",en:"Connection"}, th:["การเชื่อมต่อใหม่ (reconnect) เสถียรขึ้น และแก้กรอบหน้าต่างซ้อนสองชั้น"], en:["Steadier reconnecting, and fixed double window borders"]}
 ]},
 {v:"1.1.475", date:"2026-12-06", items:[
 {t:"imp", c:{th:"พาหนะ",en:"Vehicles"}, th:["ขึ้น/ลงพาหนะแล้วบัพฝั่งเราหายเหมือนเวอร์ชัน PC","ขี่พาหนะเข้าวาป ถึงแผนที่ใหม่จะขึ้นพาหนะให้อัตโนมัติ"], en:["Mounting or dismounting clears your own buffs, like the PC version","Riding through a warp remounts you automatically on the next map"]},
 {t:"imp", c:{th:"ประหยัดพลังงาน",en:"Power save"}, th:["หน้าจอประหยัดพลังงานค่อยๆ มืดลงหลัง 5 วินาที แตะทีเดียวสว่างกลับ แล้วเลื่อนแถบเพื่อกลับเข้าเกม"], en:["The power-save screen fades to dark after 5 s; one tap lights it again, then slide to return"]},
 {t:"fix", c:{th:"ความลื่น",en:"Performance"}, th:["ลดอาการกระตุกตอนผู้เล่นใส่ชุดเดินเข้ามาหรือเปลี่ยนชุด","มือถือแรม 4GB คืนหน่วยความจำเร็วขึ้น ลดการเด้งออก"], en:["Less stutter when geared players appear or change gear","4 GB phones free memory sooner to avoid being closed"]}
 ]}, {v:"1.1.474", date:"2026-12-06", items:[
 {t:"new", c:{th:"กาชา",en:"Gacha"}, th:["การันตีกาชา: หมุนครบ 100 ครั้งได้รางวัลใหญ่ (ไอเทมเรทต่ำสุดของตู้) แน่นอน นับแยกตัวละครและแยกตู้ มีตัวเลขบอกในหน้าตู้ เช่น 0/100"], en:["Gacha guarantee: the 100th pull always gives the rarest prize of that gacha, counted per character and gacha, with a counter in the window"]},
 {t:"imp", c:{th:"สกิล",en:"Skills"}, th:["ลากสกิลแบบ RoV ไม่หลุดออกจากช่องอีก เล็งได้อิสระตามทิศที่ลาก ปล่อยตรงที่ไม่มีเป้าจะไม่ร่ายเปล่า"], en:["RoV-style skill drag no longer pulls the skill out of its slot; aiming follows the finger freely"]},
 {t:"imp", c:{th:"ประกาศ",en:"Notices"}, th:["ประกาศจาก GM ขึ้นกลางจอเสมอ แม้ปิดป้ายประกาศไว้"], en:["GM announcements always show, even with the notice card turned off"]},
 {t:"fix", c:{th:"GM",en:"GM"}, th:["GM ล่องหนแล้วผู้เล่นอื่นไม่เห็นตัวอีก","ช่องพิมพ์ประกาศของ GM แสดงข้อความที่พิมพ์แล้ว"], en:["A hidden GM is now hidden from other players","The GM announcement box shows what was typed"]}
 ]},
 {v:"1.1.473", date:"2026-12-06", items:[
 {t:"imp", c:{th:"ตีบวก",en:"Enhance"}, th:["ตีบวกทันทีข้ามการถามได้ทุกขั้น"], en:["Enhance-at-once skips the question at every grade"]},
 {t:"imp", c:{th:"พิมพ์",en:"Typing"}, th:["แถบพิมพ์มีปุ่มวางข้อความ"], en:["The typing strip has a paste button"]}
 ]},
 {v:"1.1.472", date:"2026-12-06", items:[
 {t:"imp", c:{th:"สกิล",en:"Skills"}, th:["ลูกศรเล็งสกิลลื่นขึ้นแบบ RoV: ลูกศรยาวถึงขอบวงระยะพอดี หมุนตามนิ้วนุ่มๆ ไม่กระตุก เปลี่ยนเป้าแล้วเครื่องหมายเลื่อนตาม","ยังไม่มีเป้า ลูกศรก็ชี้ตามทิศที่ลาก"], en:["Smoother RoV-style aim arrow: it always ends on the reach ring, turns smoothly with the finger and glides to a new target","With no target the arrow follows the drag direction"]},
 {t:"imp", c:{th:"ดวล",en:"Duel"}, th:["กดออโต้ตอนดวล จะล็อกคู่ดวลอัตโนมัติ ไม่ไปตีมอนสเตอร์"], en:["AUTO in a duel locks the duel opponent instead of monsters"]},
 {t:"fix", c:{th:"การต่อสู้",en:"Combat"}, th:["แก้ผู้เล่นอื่นที่ฟื้นแล้วแต่เรายังเห็นนอนตายค้าง (ตีกลับไม่ได้)"], en:["Fixed revived players still showing as lying dead (could not be hit back)"]}
 ]},
 {v:"1.1.471", date:"2026-12-06", items:[
 {t:"new", c:{th:"สกิล",en:"Skills"}, th:["ลากสกิลเล็งเป้าแบบ RoV: กดค้างปุ่มสกิลแล้วลากไปทับตัวบนจอหรือลากไปทางทิศเป้า ปล่อยมือ = ใช้สกิล มีหอกน้ำแข็งนอนราบบนพื้นชี้เป้า หยุดที่ขอบวงระยะสกิล","ลากไปปุ่มยกเลิกสีแดงแล้วปล่อย = ไม่ใช้สกิล เปิด/ปิดได้ในตั้งค่า"], en:["RoV-style drag aim: hold a skill and drag onto a character on screen or toward it, release to cast; an ice spear on the ground points at the target and stops at the skill's reach","Release on the red cancel button to cast nothing; can be turned off in Settings"]},
 {t:"new", c:{th:"อินเตอร์เฟซ",en:"Interface"}, th:["จัดตำแหน่งปุ่มเองได้: ตั้งค่า > อินเตอร์เฟซ > จัดตำแหน่งปุ่ม ลากย้ายจอยสติ๊ก ปุ่มโจมตี สกิล เมนู แชท และปุ่มอื่นๆ แล้วกดตกลง"], en:["Move the on-screen buttons yourself: Settings > Interface > Arrange buttons; drag the joystick, attack, skills, menus, chat and more, then press OK"]},
 {t:"fix", c:{th:"กระเป๋า",en:"Bag"}, th:["ของที่หยิบค้างในมือตอนกระเป๋าเต็ม: แตะช่องในกระเป๋าเพื่อวางหรือสลับได้เหมือน PC และปุ่มเก็บของแสดงไอคอนของที่ถืออยู่"], en:["An item held while the bag is full: tap a bag cell to drop or swap it like on PC; the stow button shows the held item"]},
 {t:"imp", c:{th:"เสียง",en:"Sound"}, th:["เพลงใหม่หน้าก่อนเข้าเกม และเพลงใหม่ในตลาดปลอดภาษี"], en:["New music on the pre-game screens and in the Duty-Free Market"]}
 ]},
 {v:"1.1.470", date:"2026-12-05", items:[
 {t:"imp", c:{th:"ตัวละคร",en:"Characters"}, th:["หน้าเลือกตัวละครแสดงเฉพาะช่องที่ไอดีมีจริง (เริ่มต้น 2 ช่อง) ใช้บัตรสร้างตัวละครเพิ่มช่องได้ทีละ 1 สูงสุด 4 ตัวต่อไอดี","ใช้บัตรสร้างตัวละครแล้วมีข้อความแจ้งผล"], en:["Character select shows only the slots the account owns (2 to start); each character card adds one, up to 4 per account","Using a character card now shows the result"]}
 ]},
 {v:"1.1.469", date:"2026-12-05", items:[
 {t:"imp", c:{th:"สงคราม",en:"Wars"}, th:["บัพวิ่งเร็วใน Tyranny ปรับเป็น +10% ทุกเลเวล วิ่งไม่โดนดึงกลับ"], en:["The Tyranny run-speed buff is now +10% at every level, no more pull-backs while running"]},
 {t:"imp", c:{th:"แผนที่",en:"Maps"}, th:["แผนที่ที่เคยต้องทำเควสต์ก่อน (Tiger, Hangout, คุกเอกชน, ลานจอดรถใต้ดิน) เลเวลถึงก็เข้าได้เลย (หลังรีเซิฟเซิร์ฟ)"], en:["Maps that needed a quest first (Tiger, Hangout, private prison, underground car park) now only need the level (after the server restart)"]}
 ]},
 {v:"1.1.468", date:"2026-12-05", items:[
 {t:"fix", c:{th:"ยา",en:"Potions"}, th:["ออโต้ยาทำงานต่อเองหลังตายหรือวาร์ป ไม่ต้องเปิดใหม่"], en:["Auto-potion keeps running after death or a warp"]},
 {t:"fix", c:{th:"สกิล",en:"Skills"}, th:["บัพ Frenzy Attack / MP Boost ลงผู้เล่นที่เลือกไว้ ถ้าไม่ได้เลือกผู้เล่นจะลงตัวเอง และไม่วิ่งเข้าหามอน"], en:["Frenzy Attack / MP Boost go on the selected player, otherwise on yourself, without running at monsters"]},
 {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลดอาการกระตุก: แชท หน้าต่างปาร์ตี้ เควสต์ และกระเป๋าไม่วาดใหม่ถี่เกินไป เครื่องสเปคต่ำลื่นขึ้น","ในแมพวอร์ (วอร์กิลด์ ห้องคอม Tyranny เอ็มเพอเรี่ยม) และตอนเครื่องร้อน ลดการลบรอยหยักลงครึ่งหนึ่ง แล้วกลับค่าเดิมเอง"], en:["Less stutter: chat, party, quest and bag windows redraw less often; smoother on low-end phones","In war maps (club war, computer room, Tyranny, Emperium) and while the phone is hot, anti-aliasing is halved, then restored"]},
 {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวเลขดาเมจใหญ่ขึ้น","เวลา PK สีแดงขยับเข้ามา ตัวเลขไม่หลุดขอบจอ","ฉายากิลไม่ทะลุกรอบชื่อของคนที่ยืนอยู่ด้านหน้า","ผ่านประตูไม่ได้จะบอกเหตุผลเป็นภาษาไทย"], en:["Bigger damage numbers","The red PK timer moved in so its digits stay on screen","Guild titles no longer show through the name plate of a nearer player","Gates that refuse you now say why"]},
 {t:"fix", c:{th:"แพตช์",en:"Patching"}, th:["ตรวจสอบแพตช์รอนานขึ้นและลองใหม่เองก่อนแจ้งว่าไม่สำเร็จ"], en:["The patch check waits longer and retries by itself before reporting a failure"]}
 ]},
 {v:"1.1.467", date:"2026-12-05", items:[
 {t:"fix", c:{th:"ประกาศ",en:"Notices"}, th:["ปิด \"ป้ายประกาศกลางจอ\" แล้วแถบเลื่อนประกาศกาชาหายทันที ไม่วิ่งค้างต่อ"], en:["Turning off centre notices now also stops the scrolling gacha bar at once"]},
 {t:"fix", c:{th:"ออโต้",en:"AUTO"}, th:["ออโต้ไม่เดินๆ หยุดๆ เมื่อเซิร์ฟเวอร์ส่งตำแหน่งซ้ำ"], en:["AUTO no longer stops and starts when the server repeats a position"]},
 {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["เครื่องเริ่มหนักหรือร้อน ซ่อนเอฟเฟคชุดของผู้เล่นที่อยู่ไกลอัตโนมัติ"], en:["Far players' gear effects are hidden automatically when the phone is under load or hot"]},
 {t:"fix", c:{th:"กาชา",en:"Gacha"}, th:["หน้าต่างกาชา NPC ไม่ผิดพลาดเมื่อเปลี่ยนแมพ"], en:["The NPC gacha window no longer breaks on a map change"]}
 ]},
 {v:"1.1.466", date:"2026-12-05", items:[
 {t:"fix", c:{th:"กราฟิก",en:"Graphics"}, th:["แก้แสงขาวเป็นวงใหญ่รอบโคมไฟเมื่อเปิดเรืองแสง/อัลตร้า (เห็นชัดบน PC)"], en:["Fixed large white glow balls around lamps with Glow / Ultra (most visible on PC)"]},
 {t:"fix", c:{th:"วาร์ป",en:"Warp"}, th:["วาร์ปไปจุดที่ไม่มีพื้นเดิน ตัวละครจะไปยืนบนพื้นที่ใกล้ที่สุด ไม่ตกแมพ"], en:["Warping to a spot off the walkable ground places you on the nearest ground instead of under the map"]}
 ]},
 {v:"1.1.465", date:"2026-12-05", items:[
 {t:"new", c:{th:"ตั้งค่า",en:"Options"}, th:["ตั้งค่า > อินเตอร์เฟซ: ปรับขนาดปุ่มโจมตีและปุ่มสกิลได้ 70-120%"], en:["Options > Interface: attack and skill button size 70-120%"]},
 {t:"fix", c:{th:"แฟชั่น",en:"Fashion"}, th:["แฟชั่นดาบใส่บนอาวุธดาบโค้ง (Blade) ได้แล้ว"], en:["Sword costumes now fit blade weapons"]}
 ]},
 {v:"1.1.464", date:"2026-12-05", items:[
 {t:"imp", c:{th:"ออโต้",en:"AUTO"}, th:["ออโต้บัพใหม่ตอนบัพใกล้หมด ไม่บัพซ้ำถี่จนสกิลโจมตีไม่ออก"], en:["AUTO re-casts a buff only when it is nearly over, so attack skills go out"]},
 {t:"imp", c:{th:"ภารกิจ",en:"Quests"}, th:["แถบภารกิจบนจอแสดงเฉพาะเควสที่กด \"โชว์บนจอ\" (สูงสุด 5) และจำไว้แยกตามตัวละคร"], en:["The on-screen quest list shows only quests chosen with \"show on screen\" (up to 5), kept per character"]}
 ]},
 {v:"1.1.463", date:"2026-12-05", items:[
 {t:"fix", c:{th:"กระเป๋า",en:"Bag"}, th:["กระเป๋าเต็มแล้วจะถอดของไม่ได้ (เดิมของค้างอยู่บนมือ กดอะไรไม่ได้)","ของที่ค้างบนมือตอนกระเป๋าเต็ม กด \"เก็บของที่ถือ\" จะสวมกลับเข้าช่องเดิมให้"], en:["Taking off gear with a full bag is now refused (the item used to stay stuck in hand)","A held item with a full bag goes back on with \"put held item away\""]},
 {t:"imp", c:{th:"PC",en:"PC"}, th:["ชื่อบนหัวตัวละครบน PC เป็นตัวหนา คมชัดขึ้น"], en:["Sharper bold name tags on PC"]}
 ]},
 {v:"1.1.462", date:"2026-12-05", items:[
 {t:"fix", c:{th:"ความเสถียร",en:"Stability"}, th:["มือถือแอนดรอยด์แรม 4GB ไม่หลุดออกจากเกมบ่อยแล้ว","เกมคอยดูแรมว่างของเครื่อง ถ้าใกล้เต็มจะคืนหน่วยความจำและลดขนาดพื้นผิวให้อัตโนมัติ"], en:["4 GB Android phones no longer get closed every few minutes","The game watches free memory and frees memory / halves textures before Android closes it"]}
 ]},
 {v:"1.1.461", date:"2026-12-05", items:[
 {t:"imp", c:{th:"กิลด์",en:"Guild"}, th:["รูปอาชีพสมาชิกกิลด์ขึ้นครบทุกคน","สมาชิกที่ยังไม่เคยเห็นตัวในเกม ก็แสดงรูปอาชีพแทนตัวอักษรแล้ว"], en:["Class portraits for every guild member","Members you have not met in game now show their class portrait instead of a letter."]},
 {t:"new", c:{th:"กิลด์",en:"Guild"}, th:["ตารางเวลากิลด์มี Tyranny และ Emperium","แท็บตารางเวลาแสดงรอบถัดไปของศึกชิงหอคอยและศึกชิงคริสตัล พร้อมนับถอยหลังกิจกรรมที่จะเริ่มก่อน"], en:["Tyranny and Emperium in the guild timetable","The timetable tab shows the next Tyranny and Emperium rounds and counts down to whichever comes first."]},
 {t:"new", c:{th:"ตีบวก",en:"Enhance"}, th:["ติ๊กตีบวกทันทีไม่ต้องยืนยัน","ติ๊กไว้แล้วกดตีบวกได้เลยไม่มีป็อปอัป (ยังเตือนเมื่อของอาจหายและไม่ได้ใส่สร้อยกันหาย)"], en:["Enhance without the confirm popup","A tick lets you enhance straight away (it still asks when the item could be lost without a guard necklace)."]},
 {t:"fix", c:{th:"กิลด์",en:"Guild"}, th:["ปุ่มบันทึกเท่ากับปุ่มยกเลิก","หน้าต่างฉายา ประกาศ และสิทธิ์กิลด์ ปุ่มบันทึกขนาดเดียวกับปุ่มยกเลิก"], en:["Save button matches Cancel","Guild title, notice and rights dialogs have Save the same size as Cancel."]},
]},
 {v:"1.1.460", date:"2026-12-05", items:[
 {t:"fix", c:{th:"ออโต้",en:"Auto"}, th:["ป้าย [AUTO BOT] ขึ้นเฉพาะคนที่กำลังออโต้อยู่จริง","ผู้เล่นที่ยืนนิ่งเกิน 90 วินาที ป้าย [AUTO BOT] จะหายเอง ไม่ว่าอีกฝ่ายจะใช้แอปเวอร์ชันไหน"], en:["[AUTO BOT] only over players really on AUTO","A player who stands still for over 90 seconds loses the [AUTO BOT] tag, whatever app version they use."]},
 {t:"fix", c:{th:"แผนที่",en:"Map"}, th:["แผนที่ใหญ่แสดงตำแหน่งปาร์ตี้หลังย้ายแมพ","เปิดแผนที่ใหญ่หลังวาร์ปแล้วไม่เกิดข้อผิดพลาด และเห็นตำแหน่งเพื่อนในปาร์ตี้ครบ"], en:["Big map shows the party after a map change","Opening the big map after a warp no longer fails, and party members show up."]},
]},
 {v:"1.1.459", date:"2026-12-05", items:[
 {t:"fix", c:{th:"ออโต้",en:"Auto"}, th:["ป้าย [AUTO BOT] ไม่ค้างบนตัวผู้เล่นที่ยืนเฉยๆ","เปลี่ยนจาก AUTO ไปทำภารกิจอัตโนมัติแล้ว คนรอบข้างจะไม่เห็นป้าย [AUTO BOT] ค้างอยู่อีก"], en:["[AUTO BOT] tag no longer sticks on idle players","Switching from AUTO to quest auto now clears the [AUTO BOT] tag that other players saw."]},
]},
 {v:"1.1.458", date:"2026-12-04", items:[
 {t:"fix", c:{th:"iPhone",en:"iPhone"}, th:["iPhone แรม 4GB ไม่หลุดออกจากเกมเอง","iPhone 11 / 12 / 13 ที่เกมปิดเองทุกไม่กี่นาที เกมจะคอยดูหน่วยความจำที่เหลือ แล้วคืนหน่วยความจำก่อนระบบจะปิดเกม (เฉพาะ iPhone ผ่าน TestFlight)"], en:["4 GB iPhones no longer get closed","On iPhone 11 / 12 / 13, where the game closed itself every few minutes, the game now watches the memory left and frees some before iOS closes it (iPhone, TestFlight)."]},
]},
{v:"1.1.457", date:"2026-12-04", items:[
 {t:"fix", c:{th:"ออโต้",en:"Auto"}, th:["ออโต้เควสต์ไม่กระตุกระหว่างฆ่ามอน","ฆ่ามอนเควสต์ตายแล้ว ตัวละครเดินไปหาตัวต่อไปทันที ไม่ยืนรอแวบหนึ่งก่อน"], en:["Smoother quest AUTO between kills","After a quest monster dies, the character heads for the next one straight away instead of pausing."]},
 {t:"fix", c:{th:"เอฟเฟกต์",en:"Effects"}, th:["หางเอฟเฟกต์ไม่ยืดยาวข้ามแมพ","หางเอฟเฟกต์ของมอนและบัฟไม่ลากเป็นเส้นยาวตอนตำแหน่งถูกปรับ และยังแสดงหางปกติตลอด"], en:["Effect trails no longer stretch across the map","Monster and buff effect trails no longer streak across the map when a position is corrected, and keep showing normally."]},
]},
{v:"1.1.456", date:"2026-12-04", items:[
 {t:"fix", c:{th:"ภาพ",en:"Graphics"}, th:["ภาพไม่ซ่ากระพริบตอนตั้งค่าอัลตร้า","เปิดภาพสูงสุดแล้วเดินไปสักพัก จะไม่เห็นภาพซ่าแวบขึ้นมาอีก ภาพคมตลอด"], en:["No more noise flashes on Ultra","With graphics at Ultra, the picture no longer flashes with noise after walking for a while and stays sharp."]},
]},
{v:"1.1.455", date:"2026-12-04", items:[
 {t:"fix", c:{th:"ภาษา",en:"Language"}, th:["ธงหน้าชื่อไม่หายหลังพับจอ","พับแอปไว้นานแล้วกลับเข้ามา ธงภาษาหน้าชื่อผู้เล่นจะกลับมาเอง ไม่ต้องออกเข้าเกมใหม่"], en:["Name flags come back after the app was in the background","After leaving the app in the background for a while, the language flags before player names come back on their own; no relog needed."]},
 {t:"fix", c:{th:"ดวล",en:"Duel"}, th:["หลอดเลือดคู่ดวลไม่ค้างที่ 0","จบการท้าดวลแล้ว หลอดเลือดบนป้ายชื่อของอีกฝ่ายกลับมาเต็มตามปกติ"], en:["Duel HP bar no longer stuck at 0","After a duel ends, the other player's HP bar above their name refills as it should."]},
 {t:"fix", c:{th:"กล้อง",en:"Camera"}, th:["ซูมออกสุดแล้วท่าทางคนอื่นปกติ","ซูมกล้องออกไกลแล้ว ผู้เล่นที่อยู่ใกล้ตัวละครเรายังเห็นท่าออกสกิลและท่าวิ่งปกติ ไม่ซอยขาเร็วผิดปกติ"], en:["Normal animation when zoomed out","With the camera zoomed all the way out, players near your character still show skill and run animations normally."]},
]},{v:"1.1.454", date:"2026-12-04", items:[
  {t:"new", c:{th:"บัญชี",en:"Account"}, th:["เข้าเกมด้วย Google บน iPhone","หน้าเข้าสู่ระบบบน iPhone มีปุ่ม เข้าด้วย Google คู่กับ Apple ใช้บัญชี Google เดียวกับที่ผูกไว้บน Android แล้วเข้าไอดีเดิมได้เลย (เฉพาะ iPhone ผ่าน TestFlight)"], en:["Google sign-in on iPhone","The iPhone sign-in page now has a Sign in with Google button next to Apple. Use the same Google account you linked on Android to open the same game ID (iPhone, TestFlight)."]},
 ]},
 {v:"1.1.453", date:"2026-12-04", items:[
  {t:"new", c:{th:"บัญชี",en:"Account"}, th:["เข้าเกมด้วย Apple บน iPhone","หน้าเข้าสู่ระบบบน iPhone มีปุ่ม เข้าด้วย Apple ยืนยันด้วย Face ID แล้วเข้าเกมได้เลย ครั้งแรกสร้างไอดีให้อัตโนมัติ ผูกกับไอดีเดิมได้ที่ ตั้งค่า > บัญชี"], en:["Sign in with Apple on iPhone","The iPhone sign-in page has a Sign in with Apple button: confirm with Face ID and play. The first time creates a game ID for you; link an existing ID in Settings > Account."]},
  {t:"new", c:{th:"เสียง",en:"Sound"}, th:["ปุ่มเปิด/ปิดเพลงหน้าก่อนเข้าเกม","ปุ่มลำโพงมุมขวาบนทุกหน้าก่อนเข้าเกม ปิดแล้วเพลงในเกมก็ปิดด้วย เปิดคืนได้ที่ ตั้งค่า > เสียง > เพลง"], en:["Music switch on the start pages","A speaker button in the top-right corner of every start page. Turning it off also mutes music in the game; turn it back on in Settings > Sound > Music."]},
  {t:"fix", c:{th:"iPhone",en:"iPhone"}, th:["ติ่งกล้องไม่บังปุ่มฝั่งซ้าย","หมุนเครื่องให้กล้องอยู่ซ้าย รูปโปรไฟล์ แถบภารกิจ และปุ่มซ้ายจะเลื่อนพ้นติ่งกล้อง"], en:["Camera no longer covers the left HUD","With the camera on the left, the portrait, quest rail and left buttons move clear of it."]},
 ]},
 {v:"1.1.452", date:"2026-12-04", items:[
  {t:"fix", c:{th:"iPhone",en:"iPhone"}, th:["ติ่งกล้องไม่บังปุ่มฝั่งซ้าย","หมุนเครื่องให้กล้องอยู่ซ้าย รูปโปรไฟล์ แถบภารกิจ และปุ่มซ้ายจะเลื่อนพ้นติ่งกล้อง (เฉพาะ iPhone ผ่าน TestFlight)"], en:["Camera no longer covers the left HUD","With the camera on the left, the portrait, quest rail and left buttons now move clear of it (iPhone, TestFlight)."]},
 ]},
 {v:"1.1.451", date:"2026-12-03", items:[
  {t:"fix", c:{th:"ต่อสู้",en:"Combat"}, th:["เห็นท่าออกสกิลของผู้เล่นอื่น","ผู้เล่นที่อยู่ใกล้กดสกิล จะเห็นท่าทางตั้งแต่ครั้งแรก ไม่ใช่แค่เอฟเฟกต์กับดาเมจ"], en:["See other players skill poses","When a nearby player uses a skill you now see the body move from the first cast, not just the effects and damage."]},
  {t:"fix", c:{th:"ระบบ",en:"System"}, th:["ตัวเลข EXP ไม่ตกขอบ","ตัวเลข EXP แถบล่างอยู่บรรทัดเดียวเสมอ ย่อขนาดเองเมื่อยาว"], en:["EXP number stays on screen","The EXP number in the bottom bar always stays on one line and shrinks when long."]},
 ]},
 {v:"1.1.450", date:"2026-12-03", items:[
  {t:"new", c:{th:"ตั้งค่า",en:"Settings"}, th:["ปิดป้ายประกาศกลางจอได้","ตั้งค่า > เกม > การแสดงผล > ป้ายประกาศกลางจอ ปิดแล้วประกาศยังดูได้ในแชท"], en:["Turn off centre-screen notices","Settings > Game > Display > Centre notices; when off, notices still show in chat."]},
  {t:"fix", c:{th:"ระบบ",en:"System"}, th:["ตัวหนังสือหน้าเติมเงินบน iPhone","สระและวรรณยุกต์ไม่เป็นวงกลมจุดอีกต่อไป"], en:["Top-up text on iPhone","Thai vowels and tone marks no longer show on dotted circles."]},
  {t:"fix", c:{th:"ระบบ",en:"System"}, th:["ขอบจอ iPhone ตามการหมุน","หมุนจอไปทางไหน ช่องว่างหลบกล้องจะย้ายไปฝั่งกล้องเสมอ"], en:["iPhone screen edge follows rotation","Whichever way you turn the phone, the gap for the camera moves to the camera side."]},
  {t:"imp", c:{th:"ระบบ",en:"System"}, th:["ปุ่มอัปเดตเปิดหน้า RanMobile ใน TestFlight","กดอัปเดตแล้วไปที่หน้าเกมใน TestFlight ทันที"], en:["Update button opens RanMobile in TestFlight","Tapping update takes you straight to the game page in TestFlight."]},
 ]},
 {v:"1.1.449", date:"2026-12-03", items:[
  {t:"fix", c:{th:"สัตว์เลี้ยง",en:"Pet"}, th:["สกิลสัตว์เลี้ยงฟื้นฟู HP/MP/SP ทำงานแล้ว","หลังเรียกสัตว์เลี้ยง เปลี่ยนแมพ หรือล็อกอินใหม่ สกิลที่เลือกไว้จะเปิดผลให้เองเหมือน PC ไม่ต้องกดใหม่"], en:["Pet HP/MP/SP regen skills work","After summoning, changing map or logging in, the chosen pet skills switch back on by themselves, like on PC."]},
  {t:"fix", c:{th:"กราฟิก",en:"Graphics"}, th:["รั้วสีขาวบน iPhone","รั้วและฉากบางชิ้นใน 10 แมพ (เช่นสถาบัน SacredGate) แสดงสีจริงแล้ว ไม่เป็นสีขาวล้วน"], en:["White fences on iPhone","Fences and some scenery on 10 maps (such as SacredGate) now show their real colours instead of plain white."]},
 ]},
 {v:"1.1.448", date:"2026-12-03", items:[
  {t:"fix", c:{th:"ระบบ",en:"System"}, th:["iPhone ไม่หลุดเมื่อพับจอ","พับจอหรือสลับไปแอปอื่น ตัวละครยังออนไลน์อยู่เหมือน Android กลับมาเล่นต่อได้ทันที"], en:["iPhone stays connected","Locking the screen or switching apps no longer drops you; like Android, you carry on when you come back."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["FPS นิ่งขึ้นบน iPhone","เครื่องเริ่มร้อนหรือฉากหนัก เกมลดไป 60 ที่นิ่งแทนการตกไป 30 แล้วกลับ 120 เมื่อเครื่องเย็นลง"], en:["Steadier FPS on iPhone","When the phone warms up or a scene gets heavy, the game holds a steady 60 instead of dropping to 30, and returns to 120 once it cools."]},
  {t:"imp", c:{th:"ระบบ",en:"System"}, th:["ปุ่มอัปเดตบน iPhone","มีเกมรุ่นใหม่ กดอัปเดตแล้วเปิดแอป TestFlight ให้ทันที"], en:["Update button on iPhone","When a new version is out, the update button opens TestFlight for you."]},
 ]},
 {v:"1.1.447", date:"2026-12-03", items:[
  {t:"new", c:{th:"ระบบ",en:"System"}, th:["เปิดทดสอบบน iPhone","ทดสอบเกมบน iPhone ผ่าน TestFlight ได้แล้ว"], en:["iPhone testing","The game can now be tested on iPhone through TestFlight."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวเลขและชื่อขึ้นครบบน iPhone","ค่าสเตตัส แต้ม ราคาในร้านค้า และชื่อคลับในหน้าอันดับแสดงครบ"], en:["Numbers and names on iPhone","Stats, points, shop prices and club names in the rankings all show."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["จอ iPhone เต็มขอบ","หน้าเกมเต็มลงถึงขอบล่าง และ Dynamic Island ไม่บังแถบด้านซ้าย"], en:["Full iPhone screen","Pages reach the bottom edge and the Dynamic Island no longer covers the left bar."]},
  {t:"fix", c:{th:"ออโต้",en:"Auto"}, th:["ช่องติ๊กบอทออโต้","ช่องติ๊กในตั้งค่าบอทออโต้แสดงชัดทุกเครื่อง"], en:["Auto-bot ticks","The tick boxes in the auto-bot settings show on every device."]},
  {t:"fix", c:{th:"ระบบ",en:"System"}, th:["จำรหัสผ่านบน iPhone","ติ๊กจดจำบัญชีแล้ว ครั้งต่อไปแตะการ์ดบัญชีเข้าเกมได้ทันที รหัสเก็บใน Keychain ของเครื่อง"], en:["Saved password on iPhone","Tick remember account and next time tap the account card to sign in; the password is kept in the iPhone Keychain."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ไอคอนและสัญลักษณ์ครบ","ฟอนต์ของเกมมีสัญลักษณ์ในตัว ไอคอนอย่าง ✓ ✕ ★ ▶ แสดงเหมือนกันทุกเครื่อง"], en:["Icons and symbols","The game font now carries its own symbols, so icons such as ✓ ✕ ★ ▶ look the same on every device."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวเลขหลอดเลือดอยู่กลางหลอด","ตัวเลข HP MP SP อยู่กลางหลอด หน้าตั้งค่าและหน้าเลือกภาษามีหัวข้อครบ"], en:["Bar numbers centred","HP, MP and SP numbers sit in the middle of their bars, and the settings and language pages show all their titles."]},
  {t:"fix", c:{th:"ร้านค้า",en:"Shop"}, th:["ร้านค้าและเติมเงิน","จำนวนคงเหลือไม่โดนแถบทับ ป้าย แลกกันเอง อยู่บรรทัดเดียว และปุ่มปิดหน้าต่างเติมเงินกลับมา"], en:["Shop and top-up","The stock count is no longer covered, the trade tag stays on one line, and the top-up close button is back."]}
 ]},
 {v:"1.1.446", date:"2026-12-03", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ฟอนต์ไทยในตัวเกม","เกมใช้ฟอนต์ไทยของตัวเอง ตัวหนังสือหน้าตาเหมือนกันทุกเครื่อง"], en:["Built-in Thai font","The game carries its own Thai font, so text looks the same on every device."]},
  {t:"fix", c:{th:"เติมเงิน",en:"Top-up"}, th:["กรอบไอดีพอดีชื่อ","กรอบไอดีในประวัติเติมเงินยืดตามความยาวชื่อ"], en:["ID box fits the name","The ID box in the top-up history grows with the name."]},
  {t:"imp", c:{th:"ระบบ",en:"System"}, th:["เตรียมรองรับ iPhone","ปรับไฟล์ภาพและระบบภายในเพื่อเตรียมเปิดเล่นบน iPhone"], en:["Getting ready for iPhone","Images and internals updated in preparation for iPhone."]}
 ]},
 {v:"1.1.445", date:"2026-12-03", items:[
  {t:"imp", c:{th:"ข่าวสาร",en:"News"}, th:["ป๊อปอัปประกาศมีแถบหัว","ป๊อปอัปประกาศมีแถบหัวพร้อมปุ่มปิด และขึ้นพร้อมหน้าจอเกมทันที"], en:["News popup header","The news popup has a title bar with its close button and opens together with the game screen."]},
  {t:"fix", c:{th:"ออโต้",en:"Auto"}, th:["เห็น [AUTO BOT] ครบ","ผู้เล่นที่เปิดออโต้ไว้ก่อนเราเข้ามาก็ขึ้นป้าย [AUTO BOT]"], en:["[AUTO BOT] for everyone","Players already on AUTO when you arrive now show the [AUTO BOT] tag."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ไอคอนนาฬิกาใหม่","ไอคอนนาฬิกาที่แถบล่างเป็นนาฬิกาสีสวยงาม"], en:["New clock icon","The bottom bar clock has a new coloured watch icon."]}
 ]},
 {v:"1.1.444", date:"2026-12-03", items:[
  {t:"imp", c:{th:"แชท",en:"Chat"}, th:["ป้ายแชทใหม่","ป้ายช่องแชทเล็กลงพอดีบรรทัด แยกป้าย ประกาศ (ทอง) กับ ระบบ (ฟ้า) และไม่มีคำซ้ำหน้าข้อความ"], en:["New chat tags","Smaller channel tags that fit the line, a gold Announcement tag separate from the blue System tag, and no repeated word before the text."]}
 ]},
 {v:"1.1.443", date:"2026-12-03", items:[
  {t:"fix", c:{th:"ชุดแฟชั่น",en:"Fashion"}, th:["เสื้อชุดแฟชั่นขึ้นครบ","เสื้อที่เคยหาย (นินจา XOBEAR ETERNITY naruto ฯลฯ) แสดงครบพร้อมลายเสื้อ และเอฟเฟคที่ติดกับเสื้อกลับมา"], en:["Fashion tops fixed","Tops that were missing (ninja, XOBEAR, ETERNITY, naruto and more) now show with their prints, and their effects are back."]},
  {t:"fix", c:{th:"บอส",en:"Boss"}, th:["โมเดลบอสในหน้าติดตามบอส","ปรับการตั้งกล้องพรีวิวบอสให้เห็นโมเดลบนมือถือ"], en:["Boss model in the tracker","The boss preview camera is placed so the model shows on phones."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["แชทและป้ายต่างๆ","แชทใหญ่เริ่มจากด้านล่าง Bonus Time Gauge อยู่บรรทัดเดียว ไอคอนกิลด์ไม่ทับชื่อแผนที่"], en:["Chat and labels","The big chat fills from the bottom, the Bonus Time Gauge stays on one line, and the guild mark no longer covers the map name."]}
 ]},
 {v:"1.1.442", date:"2026-12-03", items:[
  {t:"fix", c:{th:"ข่าวสาร",en:"News"}, th:["ป๊อปอัปเด้งแค่ตอนล็อกอิน","ป๊อปอัปประกาศขึ้นครั้งเดียวตอนเข้าเกม ไม่เด้งตอนวาร์ปไปแผนที่อื่น"], en:["Popup only at login","The announcement popup shows once when you enter the game, not on every map change."]}
 ]},
 {v:"1.1.441", date:"2026-12-03", items:[
  {t:"new", c:{th:"ข่าวสาร",en:"News"}, th:["ป๊อปอัปประกาศตอนเข้าเกม","ทุกครั้งที่เข้าเกมมีสไลด์ประกาศและกิจกรรม เลื่อนเอง ปัดดูได้ และกด X ปิด"], en:["Announcement popup","Each time you enter the game, news and event slides appear; they turn by themselves, can be swiped, and close with the X."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ชื่อตัวละครคมขึ้น","ป้ายชื่อเหนือหัวตัวละครคมชัดเหมือนตัวหนังสือในแชท"], en:["Sharper names","Name plates above characters are as crisp as chat text."]},
  {t:"imp", c:{th:"แผนที่",en:"Maps"}, th:["ป้ายโฆษณาในตลาดใหม่","ป้ายในตลาดเปลี่ยนเป็นภาพกิจกรรมใหม่ คมชัดขึ้น"], en:["New market billboards","Market billboards show the new event art, sharper than before."]}
 ]},
 {v:"1.1.440", date:"2026-12-03", items:[
  {t:"fix", c:{th:"บอส",en:"Boss"}, th:["หน้าต่างติดตามบอสลื่นขึ้น","เปิดครั้งแรกเห็นโมเดลบอส และเลือกบอสแล้วไม่กระตุก"], en:["Smoother boss tracker","The boss model shows on the first open, and picking a boss no longer hitches."]}
 ]},
 {v:"1.1.439", date:"2026-12-03", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ไอคอน G อยู่กลางเหรียญ","ตัว G บนเหรียญทองอยู่กึ่งกลางพอดีทุกหน้าต่าง"], en:["Centred G coin","The G on gold coins sits exactly in the middle in every window."]}
 ]},
 {v:"1.1.438", date:"2026-12-03", items:[
  {t:"imp", c:{th:"กระเป๋า",en:"Bag"}, th:["กระเป๋าเปิดคู่หน้าต่างตัวละคร","กดกระเป๋าแล้วหน้าต่างตัวละครเปิดมาด้วย ปุ่มสลับใช้ไอคอนตัวละคร"], en:["Bag opens with the character window","The bag button opens the character window beside it; the toggle uses a character icon."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ป้ายเลเวลสวยขึ้น","ป้ายเลเวลหน้าเลือกตัวละครกว้างขึ้น มีเงากระจกแวบๆ"], en:["Nicer level badge","The character-select level badge is wider with a glass glint."]},
  {t:"fix", c:{th:"ปาร์ตี้",en:"Party"}, th:["ตัวหนังสือนิ่ง","แถบภารกิจไม่กระตุกตอนอยู่ในปาร์ตี้ และปุ่มมอบหมายไม่ตกบรรทัด"], en:["Steady text","The quest rail no longer blinks in a party, and the hand-over button stays on one line."]}
 ]},
 {v:"1.1.437", date:"2026-12-02", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวหนังสือไม่กระตุก","หน้าต่างตั้งค่าและหน้าต่างที่สร้างใหม่ตอนกด แสดงตัวหนังสือขนาดจริงตั้งแต่แรก ไม่ทับกัน"], en:["Steady text","Settings and windows rebuilt on a tap show text at its real size from the start, without overlaps."]},
  {t:"imp", c:{th:"เสียง",en:"Voice"}, th:["ไมค์และโทรเสถียรขึ้น","คำแรกไม่หาย เสียงไม่ขาดเป็นช่วง หน้าต่างสายเรียกเข้าแยก และมีเสียงเมื่อปฏิเสธ/สายไม่ว่าง/วางสาย"], en:["Steadier mic and calls","No clipped first word, smoother voice, a separate incoming-call popup, and tones for declined, busy and ended calls."]},
  {t:"fix", c:{th:"เกม",en:"Game"}, th:["แก้หลายจุด","NPC ไม่มีบทสนทนาไม่เปิดหน้าต่าง ปุ่มกระเป๋าเปิดเฉพาะกระเป๋า ปุ่มเควสต์เปิดภารกิจเสมอ ปุ่มแผนที่ไม่ซ้อน หน้าเลือกตัวละครใช้พื้นหลังเดิม"], en:["Several fixes","NPCs without dialogue open nothing, the bag opens alone, the quest button always opens quests, map buttons fixed, original character-select background."]}
 ]},
 {v:"1.1.436", date:"2026-12-02", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ปุ่มและป้ายเล็กกลับมาครบ","ไอคอนปุ่ม M, ป้าย \"ระบบ\" ในแชท, บันทึกล่าสุด และปุ่มจัดการกลับมาแสดงปกติ ตัวหนังสือไม่ชิดขอบ"], en:["Small buttons and labels are back","The M button icon, the chat \"System\" badge, last save and the manage button show again, with text no longer touching the edges."]},
  {t:"imp", c:{th:"ปาร์ตี้",en:"Party"}, th:["ปุ่มเชิญปาร์ตี้ใหม่","ปุ่มเชิญเป็นปุ่มสี่เหลี่ยมตรงกลางใต้รายชื่อ ใหญ่ขึ้น กดง่าย"], en:["New party invite button","The invite button is now a larger centered box under the member list, easy to tap."]},
  {t:"imp", c:{th:"หน้าล็อกอิน",en:"Login"}, th:["ปุ่มมีกรอบ","ปุ่มกลับและปุ่มจัดการมีกรอบชัดเจน"], en:["Framed buttons","The back and manage buttons now have clear frames."]}
 ]},
 {v:"1.1.435", date:"2026-12-02", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวหนังสือไม่ทับกัน","ตัวหนังสือในหน้าต่างใช้ขนาดจริงตั้งแต่แรก ไม่กระตุกขยายและไม่ทับหัวข้อถัดไป"], en:["No overlapping text","Window text uses its real size from the start, so it no longer grows or overlaps the next heading."]},
  {t:"imp", c:{th:"กาชา",en:"Gacha"}, th:["ประกาศกาชาเห็นทุกคน","ทุกการหมุนกาชาเสี่ยงโชคประกาศให้ผู้เล่นทุกคนเห็น ทั้งป้ายด้านบนและแชท"], en:["Gacha announced to everyone","Every lucky gacha pull is announced to all players on the top banner and in chat."]}
 ]},
 {v:"1.1.434", date:"2026-12-02", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ตรวจตัวหนังสือกระตุก","เพิ่มตัวตรวจขนาดตัวหนังสือตอนเปิดหน้าต่าง เพื่อแก้อาการตัวหนังสือเล็กแล้วกระตุกขยาย"], en:["Text jump check","Added a check of text sizes when windows open, to fix text that grows a moment after opening."]}
 ]},
 {v:"1.1.433", date:"2026-12-02", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวหนังสืออยู่กลางปุ่ม","ตัวหนังสือในปุ่มและหน้าต่างไม่ชิดขอบล่างแล้ว ปรับตามฟอนต์ของแต่ละเครื่อง"], en:["Text centred in buttons","Button and window text no longer sits on the bottom edge; it adjusts to each phone font."]}
 ]},
 {v:"1.1.432", date:"2026-12-02", items:[
  {t:"fix", c:{th:"แชท",en:"Chat"}, th:["ปุ่มหัวแชทไม่ซ้อน","ปุ่ม Aa ตั้งค่า และปิด ในหน้าต่างแชทเหลือกรอบมนชั้นเดียว"], en:["Clean chat header buttons","The Aa, settings and close buttons in the chat window have a single rounded frame."]}
 ]},
 {v:"1.1.431", date:"2026-12-02", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["ตัวหนังสือไม่กระตุก","เปิดหน้าต่างแล้วตัวหนังสือขนาดถูกตั้งแต่แรก ไม่เล็กแล้วกระตุกขยายใหญ่"], en:["No text size jump","Window text has its final size from the first frame instead of growing a moment later."]}
 ]},
 {v:"1.1.430", date:"2026-12-02", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ตัวละครขึ้นครบทันที","เข้าเกมและเข้าแมพแล้วเห็นผู้เล่นรอบตัวครบตั้งแต่จอแรก ไม่ค่อยๆ โผล่ทีละคน"], en:["Everyone appears at once","After entering the game or a map, players nearby are all there from the first frame instead of popping in."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["แชทและหน้าต่างใหม่","หน้าต่างแชทมีป้ายช่องสีกรอบมน ข้อความผู้เล่นอยู่บนการ์ด และขอบบนหน้าต่างทุกบานนุ่มนวลขึ้น"], en:["New chat and window look","The chat window has rounded colour channel badges and cards for player messages, and window tops are softer."]}
 ]},
 {v:"1.1.429", date:"2026-12-02", items:[
  {t:"fix", c:{th:"ปรับเรท",en:"Re-roll"}, th:["หน้าต่างปรับเรทตรงกับ PC","แจ้งเป็นสีเขียวว่าไอเท็มจะไม่หาย เรียงออปชันที่มีจริง และโชว์ค่าหน้าที่พิเศษ เช่น อัตราการฟื้นฟู HP เหมือน PC"], en:["Re-roll window matches PC","A green note says the item will not be lost, existing options are listed first, and special totals such as HP recovery rate show like on PC."]}
 ]},
 {v:"1.1.428", date:"2026-12-02", items:[
  {t:"new", c:{th:"GM",en:"GM"}, th:["ประกาศ GM ด้วย &","GM พิมพ์ & ตามด้วยข้อความในแชท เพื่อประกาศถึงผู้เล่นทุกคนได้เหมือน PC"], en:["GM announcements with &","GMs can type & followed by a message in chat to announce to everyone, like on PC."]},
  {t:"imp", c:{th:"ปรับเรท",en:"Re-roll"}, th:["ปรับเรทไม่มีของหาย","ปรับเรทชุดและอาวุธไม่มีโอกาสไอเท็มหายแล้ว"], en:["Re-roll without loss","Re-rolling armor and weapons can no longer destroy the item."]}
 ]},
 {v:"1.1.427", date:"2026-12-01", items:[
  {t:"fix", c:{th:"ตีบวก",en:"Enhancing"}, th:["เสียงและผลตีบวกกลับมาครบ","มีเสียงตีติด ตีแตก และตีพลาดแบบ PC มีหน้าจอผลลัพธ์ และหน้าต่างตีบวกไม่ปิดเองหรือแจ้งว่าแร่หมดผิดอีก"], en:["Enhance sounds and results","PC success, break and fail sounds play, the result screen shows, and the enhance window no longer closes or says the gems ran out by mistake."]},
  {t:"imp", c:{th:"ตีบวก",en:"Enhancing"}, th:["ช่องสร้อยกันหาย","หน้าต่างตีบวกโชว์ไอคอนสร้อยกันหายเมื่อใส่อยู่ ถ้าไม่ใส่ช่องจะว่าง"], en:["Anti-loss necklace slot","The enhance window shows your anti-loss necklace icon when worn; the slot stays empty otherwise."]}
 ]},
 {v:"1.1.426", date:"2026-12-01", items:[
  {t:"imp", c:{th:"ตีบวก",en:"Enhancing"}, th:["ตีบวกต่อเนื่องได้","หน้าต่างตีบวกค้างไว้หลังตีบวก เลือกชิ้นเดิมให้ กดตีต่อได้ทันที และปิดเองพร้อมแจ้งเมื่อแร่หมด"], en:["Enhance again quickly","The enhance window stays open with the same item selected, and closes with a notice when the gems run out."]},
  {t:"imp", c:{th:"เสียง",en:"Sound"}, th:["เพลงไม่กลบเสียงเกม","ลดเสียงเพลงลง ให้ได้ยินเสียงเดิน เสียงเก็บของ และเสียงเอฟเฟคชัดขึ้น"], en:["Music no longer drowns the game","Music is quieter so footsteps, pickups and effects are easier to hear."]}
 ]},
 {v:"1.1.425", date:"2026-12-01", items:[
  {t:"fix", c:{th:"ตีบวก",en:"Enhancing"}, th:["ใช้แร่จากกล่อง CBT ได้","พลอยแดง น้ำยาขัดเงา และแร่ธาตุจากกล่อง CBT ซ้อนได้ 1000 ต่อกอง ใช้ตีบวกได้ตามปกติ และถ้ากองไหนเกินจำนวนจะแจ้งเหตุให้รู้ทันที"], en:["CBT box materials work","Red gems, polish and minerals from CBT boxes now stack to 1000 and can be used for enhancing; an oversized stack now says why it cannot be used."]},
  {t:"fix", c:{th:"เสียง",en:"Sound"}, th:["เสียงตีบวกดังชัด","เสียงตีติด ตีแตก และตีพลาดแบบ PC ดังทุกครั้ง ไม่ถูกเสียงรอบตัวกลบ"], en:["Enhance sounds play","PC success, break and fail sounds now always play and are no longer cut by surrounding sounds."]},
  {t:"fix", c:{th:"สัตว์เลี้ยง",en:"Pets"}, th:["แก้ผมติดสัตว์เลี้ยง","สัตว์เลี้ยงบางตัวไม่มีผมคนติดมาอีกแล้ว"], en:["Pet hair fix","Some pets no longer show a stray human hairstyle."]}
 ]},
 {v:"1.1.424", date:"2026-12-01", items:[
  {t:"fix", c:{th:"พาหนะ",en:"Vehicles"}, th:["พาหนะขึ้นครบ","แก้รถบางรุ่น (เช่น XMAX 300) ที่ขี่แล้วไม่เห็นรถ และหน้าต่างพาหนะว่างเปล่า"], en:["Vehicles show again","Fixed some bikes (e.g. XMAX 300) not showing when ridden and an empty vehicle window."]},
  {t:"fix", c:{th:"ร้านค้า",en:"Shop"}, th:["ร้านค้าเร็วขึ้น","เปิดร้านและเลือกสินค้าเร็วขึ้นมาก ป๊อปอัปซื้อสำเร็จไม่หายเอง และหมวดไอเท็มสำหรับทดสอบแสดงสินค้าครบ"], en:["Faster shop","The shop opens and selects items much faster, the purchase popup stays, and the tester items section lists its items."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ปุ่มขอบเดียว","ปุ่มในหน้าก่อนเข้าเกมเหลือขอบเดียว ไม่ซ้อนกัน"], en:["Single-border buttons","Buttons before entering the game have one clean border."]}
 ]},
 {v:"1.1.423", date:"2026-12-01", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["หน้าต่างพาหนะ/สัตว์เลี้ยงไม่กะพริบ","ตัวเลขและช่องเครื่องประดับไม่กะพริบอีก หน้าต่างอัปเดตเฉพาะตอนข้อมูลเปลี่ยนจริง"], en:["No more flicker in vehicle/pet windows","Slot numbers and accessories no longer flicker; the window only rebuilds when something it shows changes."]},
  {t:"new", c:{th:"หน้าจอ",en:"Interface"}, th:["หมุนและซูมโมเดล","ลากเพื่อหมุนโมเดลพาหนะ/สัตว์เลี้ยง และถ่าง 2 นิ้วเพื่อซูม"], en:["Turn and zoom models","Drag to turn the vehicle/pet model and pinch to zoom."]}
 ]},
 {v:"1.1.422", date:"2026-12-01", items:[
  {t:"new", c:{th:"ร้านค้า",en:"Shop"}, th:["หมวดไอเท็มสำหรับทดสอบ","ร้านไอเทมมีหมวดใหม่ \"ไอเท็มสำหรับทดสอบ\" สำหรับผู้ทดสอบเกม"], en:["Tester items section","The item shop has a new \"items for testing\" section for testers."]}
 ]},
 {v:"1.1.421", date:"2026-12-01", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ปุ่มดูสะอาดขึ้น","ปุ่มในหน้าล็อกอิน เลือกเซิร์ฟ และเลือกตัวละคร เหลือขอบเดียว ไม่ดูเหมือนปุ่มซ้อนกัน"], en:["Cleaner buttons","Buttons on the login, server and character screens have a single border instead of looking doubled."]}
 ]},
 {v:"1.1.420", date:"2026-12-01", items:[
  {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["อาวุธไม่ลอยออกจากตัว (รอบ 2)","ผู้เล่นที่ถืออาวุธจะสร้างโมเดลใหม่ตอนปรากฏแทนการใช้โมเดลที่เตรียมไว้ล่วงหน้า แก้ดาบ/อาวุธยาวที่ลอยยื่นออกข้างตัว"], en:["Floating weapons (round 2)","Players holding a weapon get a freshly built model when they appear instead of a prepared one, fixing swords and long weapons sticking out."]}
 ]},
 {v:"1.1.419", date:"2026-12-01", items:[
  {t:"fix", c:{th:"สกิล",en:"Skills"}, th:["เงื่อนไขใช้สกิลเหมือน PC","เช็ก SP (รวม SP ที่อาวุธต้องใช้), CP และ HP ก่อนร่ายสกิล ถ้าไม่พอจะแจ้งเตือนทันทีไม่เล่นท่าเปล่า และบัฟห้ามใช้สกิลจะบล็อกทันที"], en:["PC skill-use rules","SP (including the weapon's SP), CP and HP are checked before casting; if not enough you get the PC notice instead of an empty cast, and skill-prohibit effects block at once."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Interface"}, th:["แถบ EXP","แถบ EXP ไม่ขึ้น 0 / 0 อีก ใช้ค่าจากเซิร์ฟเมื่อจำเป็น"], en:["EXP bar","The EXP bar no longer shows 0 / 0; it uses the server's figure when needed."]},
  {t:"new", c:{th:"NPC",en:"NPC"}, th:["ตู้กาชาปองใหม่","ตู้กาชาปอง NPC ใหม่ 7 ตู้แสดงชื่อและโมเดลถูกต้อง"], en:["New gacha machines","7 new gacha machine NPCs show their names and models."]}
 ]},
 {v:"1.1.418", date:"2026-12-01", items:[
  {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["อาวุธไม่ลอยออกจากตัว","ผู้เล่นที่ยืนพักจะเก็บอาวุธไว้ที่หลังเสมอ แก้ธนูหรืออาวุธยาวที่ค้างอยู่ในมือแล้วลอยยื่นออกข้างตัว"], en:["Weapons no longer stick out","Players standing at rest always carry their weapon on the back; bows and long weapons no longer hang out beside them."]}
 ]},
 {v:"1.1.417", date:"2026-12-01", items:[
  {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["แสงตีบวกในหน้าเลือกตัวละคร","ตัวละครของเราแสดงแสงตีบวกในหน้าเลือกตัวละครเสมอ แม้ปิดแสงชุดของผู้เล่นอื่นไว้"], en:["Enhancement glow on character select","Your own characters always show their +grade glow on the select screen, even with other players' gear effects off."]}
 ]},
 {v:"1.1.416", date:"2026-12-01", items:[
  {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["สีตีบวกในหน้าเลือกตัวละคร","ชุดที่ตีบวกแสดงสีและแสงตีบวกในหน้าเลือกตัวละครเหมือนในเกม"], en:["Enhancement colour on character select","Enhanced outfits show their +grade colour and glow on the character select screen, as in game."]}
 ]},
 {v:"1.1.415", date:"2026-11-30", items:[
  {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["สีชุดในหน้าเลือกตัวละคร","ชุดที่ย้อมสีไว้แสดงสีเดียวกับในเกมตั้งแต่หน้าเลือกตัวละคร"], en:["Outfit colours on character select","Dyed outfits show the same colours on the character select screen as in game."]}
 ]},
 {v:"1.1.414", date:"2026-11-30", items:[
  {t:"fix", c:{th:"ตัวละคร",en:"Characters"}, th:["อาวุธไม่แยกชิ้น","อาวุธที่มีหลายชิ้น (เช่น เคียวด้ามยาว) ด้ามกับหัวจะต่อกันเสมอทั้งตอนสะพายหลังและตอนถือ และซ่อนอาวุธที่ลอยอยู่โดยไม่มีตัวคน"], en:["Weapons stay in one piece","Multi-part weapons (e.g. long scythes) keep shaft and head together on the back and in hand; weapons left floating without a body are hidden."]},
  {t:"new", c:{th:"หน้าจอ",en:"Interface"}, th:["คูลดาวน์ไอเท็มแบบ PC","ใช้บัตรวาร์ป กล่องข้าว ฯลฯ แล้วไอคอนจะมืดลงและค่อยๆ สว่างจากบนลงล่าง พอครบเวลาจะกะพริบ 2 ครั้ง (กระเป๋าและช่องลัด)"], en:["PC-style item cooldown","Used warp cards, lunch boxes etc. darken and light up again from the top; they blink twice when ready (bag and quick slots)."]},
  {t:"fix", c:{th:"Emperium",en:"Emperium"}, th:["ชื่อคลับขึ้นครบ","ข้อความทำลายคริสตัล Emperium แสดงชื่อคลับครบทุกตัวอักษร"], en:["Full club names","Emperium crystal messages show the whole club name."]}
 ]},
 {v:"1.1.413", date:"2026-11-30", items:[
  {t:"fix", c:{th:"การเดิน",en:"Movement"}, th:["ไม่โดนดึงตัวกลับตอนวิ่งเร็ว","ความเร็ววิ่งจากไอเท็มนับเฉพาะชิ้นที่ใส่ผ่านเงื่อนไข (เลเวล/อาชีพ/สถาบัน) ตรงกับเซิร์ฟเวอร์"], en:["No more pull-backs when running fast","Move speed from items counts only pieces that pass the wear check (level/class/school), the same as the server."]},
  {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["Emperium/Tyranny ลื่นขึ้นอีก","ตัวเลขดาเมจแสดงเฉพาะที่เกี่ยวกับเราและเป้าหมาย ป้ายชื่อคนไกลเกิน 25m อัปเดตน้อยลง ท่าสกิลของคนไกลขยับทุก 2-3 เฟรม"], en:["Smoother Emperium/Tyranny","Damage numbers show only for you and your target, name tags beyond 25 m update less often, far players' skill animations update every 2-3 frames."]},
  {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["ย้ายแมพและแถบเควสลื่นขึ้น","ไม่ล้างแคชทุกครั้งที่ย้ายแมพ (ล้างเฉพาะตอนแรมใกล้เต็ม) แถบเควสอัปเดตเฉพาะตัวเลขที่เปลี่ยน"], en:["Smoother map changes and quest tracker","The cache is cleared on map change only when memory is high; the quest tracker updates only changed numbers."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Interface"}, th:["ตารางอันดับสวยขึ้น","ตัวเลขเล็กลงไม่ทับกรอบ คอลัมน์ตรงกัน เครื่องหมาย / ไม่กะพริบ สีเขียว/แดง/เหลืองอ่านง่ายขึ้น"], en:["Nicer ranking table","Smaller numbers inside the frame, aligned columns, a steady slash and easier-to-read green/red/yellow."]}
 ]},
 {v:"1.1.412", date:"2026-11-29", items:[
  {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["Emperium/Tyranny ลื่นขึ้น","สกิลและเอฟเฟคของคนอื่นแสดงเฉพาะคนใกล้ ยิ่งเอฟเฟคเยอะยิ่งแสดงเฉพาะคนใกล้มาก ออร่าบัฟคนไกลไม่วาด คนไกลใช้โมเดลเบา (สกิลของเรา สกิลที่ใส่เรา และเป้าหมายยังแสดงเต็ม)"], en:["Smoother Emperium/Tyranny","Other players' skills and effects show only near you, the busier the closer; far buff auras are not drawn and far players use a lighter model (your own skills, skills on you and your target stay in full)."]}
 ]},
 {v:"1.1.411", date:"2026-11-29", items:[
  {t:"imp", c:{th:"ระบบ",en:"System"}, th:["เครื่องมือตรวจอาวุธลอย","/lookinfo แสดงกระดูกที่อาวุธเกาะ และ /crowdtest ปิดระบบคนเยอะทีละส่วนเพื่อหาต้นเหตุ"], en:["Floating weapon tools","/lookinfo shows the bones a weapon hangs on and /crowdtest switches crowd systems off one at a time."]}
 ]},
 {v:"1.1.410", date:"2026-11-29", items:[
  {t:"imp", c:{th:"ความลื่น",en:"Smoothness"}, th:["รบใหญ่ลื่นขึ้น","คนที่ตายแล้วกลับเข้ามาในจอใช้โมเดลเดิมซ้ำ ไม่ต้องสร้างและใส่ชุดใหม่ทุกครั้ง"], en:["Smoother big fights","Players coming back after dying reuse their model instead of being built and dressed again."]}
 ]},
 {v:"1.1.409", date:"2026-11-29", items:[
  {t:"fix", c:{th:"การเดิน",en:"Movement"}, th:["ไม่โดนดึงตัวกลับหลังวาร์ป","ย้ายไปแมพอื่น (วาร์ป/รีคอล) จะล้างบัฟ อาการ และผลของพื้นที่เดิมเหมือน PC ตัวละครจึงวิ่งเร็วเท่าที่เซิร์ฟคิด"], en:["No pull-back after a warp","Moving to another map clears your buffs, ailments and area effects like PC, so you run at the speed the server expects."]}
 ]},
 {v:"1.1.408", date:"2026-11-29", items:[
  {t:"fix", c:{th:"กิจกรรม",en:"Events"}, th:["อันดับ Emperium ขึ้นแล้ว","ตารางผลตอนจบ Emperium และอันดับ 10 คนแรกรอบก่อนแสดงครบ"], en:["Emperium rankings show","The Emperium result board at the end and the last round's top 10 now fill in."]}
 ]},
 {v:"1.1.407", date:"2026-11-29", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ป้ายฉายากิลด์","ฉายากิลด์อยู่ชิดไอคอนกิลด์และยกขึ้นเล็กน้อย ไอคอนกิลด์ใหญ่เท่าตราสถาบัน"], en:["Guild title line","The guild title sits right after the guild mark, a little higher, and the guild mark is as large as the school mark."]},
  {t:"fix", c:{th:"กิจกรรม",en:"Events"}, th:["Emperium แยกฝ่ายตามกิลด์","ช่วงรบ คนต่างกิลด์ตีกันได้และชื่อเป็นสีแดง กิลด์เดียวกันตีกันไม่ได้ ชื่อจุดวาร์ปตรงกับ PC"], en:["Emperium sides by guild","During the battle other guilds can be attacked and show red names, your own guild cannot be attacked, and warp names match PC."]}
 ]},
 {v:"1.1.406", date:"2026-11-29", items:[
  {t:"fix", c:{th:"แผนที่",en:"Maps"}, th:["แมพ Emperium ครบ","มีจุดวาร์ปและเอฟเฟควาร์ปครบ 10 จุด มีมินิแมพของแมพ Emperium และการ์ด Emperium Wars ในหน้าสงครามใช้รูปมินิแมพนี้"], en:["Emperium map complete","All 10 warp gates and their effects are in place, the Emperium map now has its minimap, and the Emperium Wars card on the war page shows it."]}
 ]},
 {v:"1.1.405", date:"2026-11-28", items:[
  {t:"imp", c:{th:"กิจกรรม",en:"Events"}, th:["Emperium เหมือน PC","หินไม่มีหลอดเลือดแดงแล้ว เหลือไอคอนหิน ตีหินที่กิลด์ตัวเองยึดไม่ได้ ข้อความประกาศ ผู้ชนะ และป้าย Emperium ด้านบนตรงกับ PC"], en:["Emperium matches PC","The crystal shows only its crystal icon, your own guild's crystal cannot be attacked, and the notices, winner messages and Emperium card match PC."]}
 ]},
 {v:"1.1.404", date:"2026-11-28", items:[
  {t:"new", c:{th:"กิจกรรม",en:"Events"}, th:["หลอดเลือดหิน Emperium","เลือกเป้าหมายเป็นหิน Emperium แล้วจะเห็นไอคอนหินเหนือหัว สีทองไล่ขึ้นตามดาเมจที่หินโดน พร้อมตรากิลด์ที่ยึดอยู่ เหมือนเวอร์ชัน PC"], en:["Emperium crystal gauge","Targeting the Emperium crystal shows a crystal icon above it that fills with gold as it takes damage, with the holding guild's mark, as on PC."]}
 ]},
 {v:"1.1.403", date:"2026-11-28", items:[
  {t:"new", c:{th:"กิจกรรม",en:"Events"}, th:["แมพ Emperium","เพิ่มแมพสนามรบ Emperium (แมพ 191) ในมือถือ เข้าร่วมกิจกรรม Emperium ได้แล้ว"], en:["Emperium map","Added the Emperium battlefield (map 191) so mobile players can join the Emperium event."]}
 ]},
 {v:"1.1.402", date:"2026-11-28", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ป้ายกิจกรรมมีเอฟเฟค","แสงวิ่งผ่าน แสงเรืองรอบขอบ แถบแสงขอบล่าง และไอคอนเรืองแสงตามสีของแต่ละกิจกรรม"], en:["Animated event cards","A light sweep, a breathing edge glow, a glowing bottom bar and a glowing icon in each event's colour."]}
 ]},
 {v:"1.1.401", date:"2026-11-28", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ป้ายกิจกรรมแบบใหม่","ป้าย Tyranny, Club War, Emperium และปุ่มย่อ ใช้กรอบขอบทองพื้นดำแบบเดียวกับป้ายประกาศเซิร์ฟ"], en:["New event cards","The Tyranny, Club War and Emperium cards and their fold button use the gold-rimmed dark style of the server announcement card."]}
 ]},
 {v:"1.1.400", date:"2026-11-28", items:[
  {t:"fix", c:{th:"AUTO",en:"AUTO"}, th:["AUTO วิ่งไปตีมอนเหมือนเดิม","เข้าแมพแล้วตัวละครอยู่โหมดวิ่งเสมอ AUTO จึงวิ่งไปหามอนในวง ไม่เดินช้า"], en:["AUTO runs to monsters again","Characters always enter a map running, so AUTO runs to monsters in its circle instead of walking."]}
 ]},
 {v:"1.1.399", date:"2026-11-28", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ปุ่มเข้าชุดกัน","ปุ่มออโต้ปั้มยาและปุ่มย่อแชทเป็นพื้นกระจกขอบทองแบบเดียวกับปุ่มขี่พาหนะและปุ่ม F1"], en:["Matching buttons","The auto-potion and chat buttons now use the same gold-rimmed glass style as the ride and F1 buttons."]}
 ]},
 {v:"1.1.398", date:"2026-11-28", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["หน้าเลือกตัวละครเรียบร้อยขึ้น","ชื่อเซิร์ฟอยู่ในกรอบบรรทัดเดียว และป้ายเลเวลในการ์ดตัวละครเห็นครบ"], en:["Tidier character select","The server name fits its pill on one line and the level badge on character cards shows in full."]}
 ]},
 {v:"1.1.397", date:"2026-11-28", items:[
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["แก้กระตุกในตลาดคนเยอะ","ตอนคนจำนวนมากเปลี่ยนท่าพร้อมกัน เกมไม่ค้างแวบทุก 1-2 วินาทีแล้ว"], en:["No more stalls in crowded markets","Many players switching poses at once no longer freezes the game every second or two."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ตัวหนังสืออ่านง่ายขึ้น","ขยายตัวหนังสือที่เล็กเกินในหน้าตั้งค่า เติมเงิน กิลด์ กาชา และ HUD"], en:["Easier to read text","Small text in settings, top-up, guild, gacha and the HUD is larger."]},
  {t:"imp", c:{th:"ภาษา",en:"Language"}, th:["แปลครบขึ้น","แปลเพิ่ม 104 ข้อความในทั้ง 8 ภาษา เช่น หน้าช่วยเหลือ บัญชี อุปกรณ์ กาชา และถังขยะ"], en:["More complete translations","104 more texts translated in all 8 languages, including help, account, device, gacha and the recycle bin."]}
 ]},
 {v:"1.1.396", date:"2026-11-27", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["พื้นหลังหน้าเลือกตัวละครใหม่","ภาพปราสาทยามค่ำคืนเต็มจอ ปราสาทอยู่กลางจอ"], en:["New character select background","A full-screen night castle picture with the castle in the middle."]}
 ]},
 {v:"1.1.395", date:"2026-11-27", items:[
  {t:"fix", c:{th:"PK",en:"PK"}, th:["ชื่อสีฟ้าเซฟไทม์ตรงกับเซิร์ฟ","ชื่อสีฟ้าหลังเข้าแมพ 10 วินาที นับตามเวลาที่เซิร์ฟแจ้ง ไม่ค้างสีฟ้านานเกินตอนคนเยอะ"], en:["Safe-time cyan names match the server","The 10-second cyan name after entering a map now follows the server's clock and no longer stays cyan too long in crowds."]}
 ]},
 {v:"1.1.394", date:"2026-11-27", items:[
  {t:"fix", c:{th:"แชท",en:"Chat"}, th:["แชทตรงกับ PC มากขึ้น","ซ่อนช่องใน ⚙ มีผลเฉพาะแท็บทั้งหมด ประกาศ GM ขึ้นในแท็บระบบ แชทพื้นที่เสีย 50,000 เหมือน PC กระซิบหาตัวเองไม่ได้ และแจ้งเตือนเมื่อพิมพ์เร็วเกิน 3 ข้อความใน 5 วินาที"], en:["Chat closer to the PC client","Hiding a channel in ⚙ affects only the All tab, GM notices appear under System, regional chat costs 50,000 like PC, no whispers to yourself, and a warning when sending more than 3 messages in 5 seconds."]}
 ]},
 {v:"1.1.393", date:"2026-11-27", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ธงอยู่ระหว่างตราสถาบันกับชื่อ","ลำดับป้ายชื่อเป็น ตราสถาบัน - ธงชาติ - ชื่อ ธงสูงเท่าตราสถาบัน บอทก็มีธงด้วย"], en:["Flag between school mark and name","Name plates read school mark - flag - name, the flag as tall as the mark; bots show flags too."]}
 ]},
 {v:"1.1.392", date:"2026-11-27", items:[
  {t:"new", c:{th:"หน้าจอ",en:"Screen"}, th:["ธงประเทศหน้าชื่อ","ธงหน้าชื่อผู้เล่นตามภาษาที่แต่ละคนเลือกในแอป"], en:["Country flag by names","A flag in front of each player's name, from the language that player picked in the app."]}
 ]},
 {v:"1.1.391", date:"2026-11-26", items:[
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["แก้อาการค้างแวบในตลาด","คนไกลที่เปลี่ยนท่าใหม่ไม่ทำให้เกมค้างแล้ว และคนที่เพิ่งเดินเข้าจอจะสร้างตัวทีละขั้น ไม่ค้างทีเดียว"], en:["Fewer hitches in the market","Far players switching to a new pose no longer freeze the game, and players walking into view are built one step at a time."]}
 ]},
 {v:"1.1.390", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลดอาการกระตุกตอนคนโผล่เยอะ","ป้ายชื่อทยอยขึ้นแทนการค้างทีเดียวตอนเข้าตลาดหรือที่คนเยอะ ป้ายร้านค้าในตลาดไม่คำนวณซ้ำตอนกล้องนิ่ง"], en:["Fewer hitches when crowds appear","Name plates appear over a few frames instead of freezing when entering a crowded market, and shop signs do no work while the camera stands still."]}
 ]},
 {v:"1.1.389", date:"2026-11-26", items:[
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["มุมกล้องใกล้ขึ้น ป้ายชื่ออ่านง่ายขึ้น","ซูมออกได้สุด 12 เมตร ไอคอน MMR ใหญ่และคมขึ้น พื้นหลังป้ายชื่อเข้มขึ้น"], en:["Closer camera, clearer names","Zoom out to 12 m at most, a larger and sharper MMR icon, and darker name plates."]}
 ]},
 {v:"1.1.388", date:"2026-11-26", items:[
  {t:"new", c:{th:"กราฟิก",en:"Graphics"}, th:["ชุดกราฟิก \"แบบ PC\"","ภาพเรียบแบบแรน PC: ไม่มีเงาคนอื่น ไม่มีแสงเรือง/โพสต์ แสดงเต็มตัว 50 คนใกล้สุด FPS สูงสุดตามจอ"], en:["\"PC style\" graphics preset","A plain picture like the PC client: no other players' shadows, no glow or post effects, the nearest 50 players in full, the screen's top frame rate."]}
 ]},
 {v:"1.1.387", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["คนไกลวาดด้วยการ์ดจอ","มือถือ RAM 8 GB ขึ้นไป: คนที่อยู่ไกลในที่คนเยอะให้การ์ดจอขยับท่าเอง CPU เบาลง ภาพเหมือนเดิม"], en:["Far players drawn by the GPU","Phones with 8 GB+ RAM: far players in crowds are animated by the graphics chip, lighter on the CPU with the same look."]}
 ]},
 {v:"1.1.386", date:"2026-11-26", items:[
  {t:"new", c:{th:"กระเป๋า",en:"Bag"}, th:["ถังขยะรีไซเคิล","บัตรถังขยะมีปุ่มใช้แล้ว เปิดหน้าต่าง 5 ช่องแบบ PC เลือกไอเทมที่ทิ้งได้แล้วยืนยันลบ"], en:["Recycle bin","The trash card now has a use button and opens the PC-style 5-slot window: pick trashable items and confirm."]},
  {t:"fix", c:{th:"การเดิน",en:"Movement"}, th:["วิ่งเร็วแล้วไม่โดนดึงกลับ","ความเร็วที่แอปคุมไม่แกว่งแล้ว และระยะคลาดเล็กน้อยค่อยๆ เลื่อนเข้าแทนการกระตุก"], en:["No pull-back at high speed","The app keeps a steady speed and small corrections slide in instead of jumping."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นตอนคนเยอะ","ไม่ลบรอยหยักซ้ำซ้อน และป้ายชื่อ/ป้ายร้านคำนวณตำแหน่งเร็วขึ้น ภาพเหมือนเดิม"], en:["Smoother in crowds","No double anti-aliasing, and name tags and shop signs are placed faster, same picture."]}
 ]},
 {v:"1.1.385", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นตอนคนเยอะ","คนที่เดินออกแล้วกลับเข้ามาโผล่ทันที รวมโมเดลคนไกลเร็วขึ้น และเอฟเฟกต์/ป้ายชื่อที่ซ่อนอยู่ใช้เครื่องน้อยลง"], en:["Smoother in crowds","Players walking back into view appear at once, far players merge faster, and hidden effects and name tags cost less."]},
  {t:"new", c:{th:"กราฟิก",en:"Graphics"}, th:["ปิดแสงเรืองตอนคนเยอะ","ตัวเลือกใหม่: เมื่อมีคน 150+ ปิดแสงเรืองและปรับสีชั่วคราวเพื่อให้ลื่นขึ้น (ค่าเริ่มต้นปิด)"], en:["Glow off in crowds","New option: with 150+ players around, glow and colour grading pause for a smoother game (off by default)."]}
 ]},
 {v:"1.1.384", date:"2026-11-26", items:[
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ไม่กระตุกตอนคนเดิน/วิ่งเยอะ","ระบบท่าทางคนไกลไม่สร้างข้อมูลทุกคนใหม่ทุกครั้งที่มีคนเข้าออกระยะ และจำการจับคู่ท่าไว้ใช้ซ้ำ"], en:["No stutter when crowds walk or run","Far players' pose system no longer rebuilds everyone when someone comes or goes, and reuses each clip's bone match."]}
 ]},
 {v:"1.1.383", date:"2026-11-26", items:[
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ไม่กระตุกตอนคนเดินเยอะ","งานจัดการฝูงชนแบ่งทำทีละส่วนทุกเฟรม แทนการทำทั้งหมดในเฟรมเดียว"], en:["No stutter when crowds walk","Crowd upkeep is spread over frames instead of landing in a single one."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นในตลาด","คนและป้ายชื่อที่อยู่ไกลในที่คนเยอะอัปเดตทุก 2 เฟรม โดยยังเดินถึงที่ตรงเวลา"], en:["Smoother in the market","Far players and their name tags in crowds update every other frame and still arrive on time."]}
 ]},
 {v:"1.1.382", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ภาพนิ่งกว่าบนจอ 120Hz","ถ้าเครื่องวิ่ง 120 FPS ไม่ไหว จะสลับจอเป็น 80Hz และวิ่ง 80 นิ่งทุกเฟรม แทนการสลับ 120/60 แล้วลอง 120 ใหม่เป็นระยะ"], en:["Steadier picture on 120 Hz screens","When a phone cannot hold 120 FPS it switches the screen to 80 Hz and runs an even 80 instead of jumping between 120 and 60, trying 120 again now and then."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["ไม่กระตุกตอนเปิดหน้าต่าง","การเตรียมตัวอักษรทำเฉพาะตอนหน้าโหลดแมพ"], en:["No stutter when opening windows","Letters are prepared only behind the map loading screen."]}
 ]},
 {v:"1.1.381", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["FPS สูงขึ้นบนจอ 90/120Hz","เครื่องกลาง-แรงใช้ FPS สูงสุดตามจอเป็นค่าเริ่มต้น และตอนเครื่องอุ่นจะสลับจอไปโหมดที่รองรับ (เช่น 80Hz) แทนการตกไป 60"], en:["Higher FPS on 90/120 Hz screens","Mid and strong phones default to the screen's top frame rate, and when warm the screen moves to a rate it supports (such as 80 Hz) instead of dropping to 60."]},
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ระบบลดภาระไม่ค้าง","ลดภาระอัตโนมัติและการจำกัด FPS กลับมาปกติเมื่อเครื่องไม่ร้อน และไม่ลดความละเอียดเองตอนหน้าโหลดแมพ"], en:["Load guard no longer sticks","Automatic load reduction and the FPS limit step back once the phone is not hot, and the loading screen no longer lowers resolution."]},
  {t:"fix", c:{th:"เข้าเกม",en:"Joining"}, th:["ไม่กระตุกหลังเข้าแมพ","โมเดลและท่าทางมอนเตรียมไว้ระหว่างหน้าโหลด"], en:["No stutter after entering a map","Monster models and animations are prepared during the loading screen."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["ข้อความไม่ทำให้กระตุก","ตัวอักษรไทยเตรียมไว้ล่วงหน้า และการล้างหน่วยความจำหนักทำไม่เกินนาทีละครั้ง"], en:["Text no longer causes stutters","Thai letters are prepared in advance, and heavy memory cleanup runs at most once a minute."]},
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["เงาในที่คนเยอะ","เงาจริงถึง 24 เมตร คนที่ไกลกว่านั้นได้เงาวงกลม ทุกคนยังมีเงา"], en:["Shadows in crowds","Real shadows reach 24 m and players further away get round shadows, so everyone keeps a shadow."]}
 ]},
 {v:"1.1.380", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["เงาวงกลมสำหรับคนไกล","คนที่อยู่นอก 40 คนใกล้สุดมีเงากลมนุ่มใต้เท้า วาดรวมครั้งเดียว ไม่กินเครื่อง"], en:["Round shadows for far players","Players outside the nearest 40 get a soft round shadow under their feet, drawn all at once at almost no cost."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["แมพเบาลง","ชิ้นส่วนแมพที่ใช้ลายเดียวกันวาดรวมกัน และของชิ้นเล็กที่อยู่หลังหมอกไม่ถูกวาด ภาพเหมือนเดิม"], en:["Lighter maps","Map pieces with the same texture are drawn together, and small objects hidden by the fog are skipped, with the same picture."]}
 ]},
 {v:"1.1.379", date:"2026-11-26", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นมากตอนคนเยอะ","วาดเงาเฉพาะ 40 คนที่ใกล้ที่สุด และรวมโมเดลคนไกลได้มากขึ้น FPS สูงขึ้นในเมืองและตอนตีบอส"], en:["Much smoother in crowds","Shadows are drawn for the 40 nearest players only and more far players are merged, for higher FPS in towns and boss fights."]},
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["วาดตัวละครเร็วขึ้น ภาพคมเหมือนเดิม","มือถือ RAM 8 GB ขึ้นไปรวมลายชุดของคนไกลเป็นแผ่นเดียว ลดงานวาดลงครึ่งหนึ่ง"], en:["Faster character drawing, same sharpness","Phones with 8 GB+ RAM combine far players' outfit textures into one, halving the draw work."]},
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ท่าทางคนไกลไม่เริ่มใหม่ทุกเฟรม","แก้ท่ายืนของบางคนที่ถูกเริ่มใหม่ซ้ำๆ ทำให้เปลือง CPU"], en:["Far poses no longer restart every frame","Fixed idle animations that kept restarting and wasted CPU."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["ปุ่มกดง่ายขึ้น","ปุ่มปิดของกาชา เติมเงิน และคลังเก็บของใหญ่ขึ้น ป้ายใต้ปุ่มฟลัด·เต้นและไมค์ไม่โดนแถบด้านล่างบัง"], en:["Easier buttons","Larger close buttons on gacha, top-up and storage, and the flood/dance and mic labels are no longer cut off by the bottom bar."]}
 ]},
 {v:"1.1.378", date:"2026-11-26", items:[
  {t:"fix", c:{th:"เข้าเกม",en:"Joining"}, th:["เห็นตัวละครทันทีหลังเข้าเกม","หน้าโหลดรอจนคนและมอนรอบตัวพร้อม พอเข้าแมพหรือวาร์ปจึงเห็นทุกคนเลย ไม่ค่อยๆ โผล่"], en:["Characters visible right away","The loading screen waits until nearby players and monsters are ready, so maps and warps no longer start empty."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["คนโผล่ไม่สะดุด","ท่าทางพื้นฐานของทุกคลาสเตรียมไว้ตอนโหลด และเครื่องสเปกต่ำสร้างคนที่เพิ่งโผล่ทีละจังหวะ ไม่ค้าง"], en:["No hitch when players appear","Base animations of every class are prepared while loading, and low-end phones build arriving players gradually."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นในตลาด","ป้ายร้านค้าใช้ CPU น้อยลง และท่าทางคนไกลคำนวณเร็วขึ้นด้วย Burst"], en:["Smoother in the market","Shop signs use less CPU and far players' poses are computed faster with Burst."]}
 ]},
 {v:"1.1.377", date:"2026-11-25", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["มือถือสเปกต่ำลื่นขึ้น","เครื่องสเปกต่ำเริ่มลดจำนวนคนที่วาดทันทีที่ FPS ตก และอัปเดตคนที่ซ่อนอยู่น้อยลง"], en:["Smoother on low-end phones","Low-end phones start limiting drawn players as soon as FPS drops, and hidden players update less often."]},
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["ตั้งค่าเบาสำหรับเครื่องสเปกต่ำ","เครื่องสเปกต่ำใช้ชุดเบา 30 FPS นิ่ง ปิดแสงชุดและเงาคนอื่น เห็นสกิลเฉพาะของเรา (ปรับขึ้นเองได้ในตั้งค่า)"], en:["Light settings for low-end phones","Low-end phones use a light set at a steady 30 FPS, other players' outfit effects and shadows off, own skills only (can be raised in Options)."]},
  {t:"imp", c:{th:"เซิร์ฟเวอร์",en:"Server"}, th:["เซิร์ฟตอบสนองไวขึ้น","เซิร์ฟประมวลผลเร็วขึ้นราว 2 เท่าตอนคนเยอะ ตีและใช้สกิลแล้วเห็นผลไวขึ้น"], en:["Faster server response","The server works about twice as fast in crowds, so hits and skills land sooner."]}
 ]},
 {v:"1.1.376", date:"2026-11-25", items:[
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ท่าทางคนรอบตัวไม่กระตุก","ตอนมีคนเดินเข้ามาใกล้หรือถูกเลือกเป็นเป้า คนรอบข้างไม่สลับท่าเพี้ยนอีก"], en:["No pose glitches in crowds","Nearby players no longer jump to a wrong pose when someone walks up or is targeted."]},
  {t:"fix", c:{th:"ตลาด",en:"Market"}, th:["ชื่อร้านค้าปลอดภัย","ชื่อร้านค้าส่วนตัวแสดงตามตัวอักษร ใช้โค้ดตกแต่งบังจอคนอื่นไม่ได้"], en:["Safe stall titles","Private shop titles show as plain text and can no longer cover other players' screens."]},
  {t:"fix", c:{th:"กิลด์",en:"Guild"}, th:["คำขอเข้ากิลด์ปลอดภัยขึ้น","รับ/ปฏิเสธนับเฉพาะจากหัวกิลด์ที่ขอไป และไม่เด้งป็อปอัปซ้ำเมื่อขอซ้ำ"], en:["Safer guild requests","Accept/decline only counts from the master you asked, and repeated requests no longer spam popups."]},
  {t:"fix", c:{th:"บอส",en:"Boss"}, th:["บอสไม่ขึ้นผิดแมพ","หน้าต่างติดตามบอสโหมดตามบอสแสดงบอสตรงแมพเสมอ"], en:["Bosses on the right map","The boss tracker's by-boss view always lists bosses under the right map."]},
  {t:"fix", c:{th:"เกม",en:"Game"}, th:["เกมเสถียรขึ้น","กระเป๋าไม่หายจากจอเมื่อข้อมูลมาไม่ครบ ประกาศสงครามไม่หาย และไม่เข้าเกมซ้ำสองรอบ"], en:["More stable","Bag items no longer vanish on partial data, war notices are kept, and no double join."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["ปุ่ม Back ฉลาดขึ้น","ไม่ไปปิดหน้าต่างข้างใต้ตอนหน้าตายหรือขาดการเชื่อมต่อ และใช้ได้ทุกภาษา"], en:["Smarter Back button","No longer closes hidden windows under the death or disconnect screen, and works in every language."]}
 ]},
 {v:"1.1.375", date:"2026-11-25", items:[
  {t:"imp", c:{th:"ความลื่น",en:"Performance"}, th:["ลื่นขึ้นตอนคนเยอะ","คำนวณท่าทางตัวละครรอบตัวด้วยหลายคอร์ และลดงานของผู้เล่นที่ยืนอยู่ไกล"], en:["Smoother in crowds","Nearby characters' poses are computed on several cores, and far idle players cost less."]},
  {t:"imp", c:{th:"กาชา",en:"Gacha"}, th:["กล่องกาชาโฉมใหม่","คาดทองเงาสะท้อนแสง และลายไม้วอลนัทสมจริงขึ้น"], en:["New gacha chest look","Polished reflective gold bands and realistic walnut wood."]},
  {t:"fix", c:{th:"เกม",en:"Game"}, th:["แอปเด้งปิดเอง","แก้สาเหตุแอปปิดตัวเองเมื่อมีตัวละครรอบตัวมาก"], en:["App closing itself","Fixed the cause of the app closing itself around many characters."]},
  {t:"imp", c:{th:"เมนู",en:"Menu"}, th:["เอาป็อกเด้งออก","ปิดปุ่มและเมนูป็อกเด้ง"], en:["Pok Deng removed","The Pok Deng button and menu entry are gone."]}
 ]},
 {v:"1.1.374", date:"2026-11-25", items:[
  {t:"new", c:{th:"เติมเงิน",en:"Top-up"}, th:["ประวัติเติมเงิน","ดูยอดเติมรวม พ้อยที่ได้ สถานะแต่ละรายการ และยอดโปรสะสม 1K/3K/4K/6K"], en:["Top-up history","Lifetime total, points received, each payment's status and the 1K/3K/4K/6K promo progress."]},
  {t:"fix", c:{th:"เกม",en:"Game"}, th:["แอปเด้งปิดเอง","แก้แอปปิดตัวเองระหว่างเล่นใน 1.1.373"], en:["App closing itself","Fixed the app closing itself in game on 1.1.373."]}
 ]},
 {v:"1.1.373", date:"2026-11-25", items:[
  {t:"new", c:{th:"กาชา",en:"Gacha"}, th:["กาชาเข็มขัดวิญญาณมังกร","ตู้ใหม่ในหมวดเข็มขัด แทนตู้ต่างหูเดิม"], en:["Dragon Spirit belt gacha","A new belt gacha replaces the old earring gachas."]},
  {t:"imp", c:{th:"ตลาด",en:"Market"}, th:["แลกเกลือ 7 สูตร","NPC แลกเกลือมีสูตรแลกกล่องเพิ่ม และย้ายมายืนที่ใหม่"], en:["Scale exchange: 7 recipes","The scale exchange NPC has more box recipes and a new spot."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ท่าทางคนไกลใช้หลายแกน CPU","ในที่คนเยอะ ท่ายืน/เดินของคนที่อยู่ไกลคำนวณพร้อมกันหลายแกน ลื่นขึ้น"], en:["Multi-core poses for far players","In crowds, far players' stand/walk poses are worked out on several CPU cores."]},
  {t:"fix", c:{th:"กาชา",en:"Gacha"}, th:["เอาตู้ที่ปิดออก","ตู้อาวุธอัคคีพิพากษาและตู้ต่างหูเอาออกจากหน้าต่างกาชา"], en:["Removed gachas","The Akkhi weapon gacha and the earring gachas are gone from the gacha window."]}
 ]},
 {v:"1.1.372", date:"2026-11-25", items:[
  {t:"new", c:{th:"กราฟิก",en:"Graphics"}, th:["กราฟิกสำเร็จรูป \"ลื่นสุด\"","เห็นทุกคนเต็มตัว ปิดเงา แสงเรือง ผลหลังภาพ และแสงชุดของคนอื่น (ของเรายังแสดง) ไม่จำกัด FPS"], en:["\"Smoothest\" preset","Everyone drawn in full; shadows, glow, post effects and other players' outfit effects off (yours stay); no FPS cap."]},
  {t:"new", c:{th:"กราฟิก",en:"Graphics"}, th:["สวิตช์แสงชุดของผู้เล่นอื่น","ปิดแสงชุด อาวุธ และออร่าของคนอื่นได้ ของเรายังแสดง"], en:["Other players' outfit effects switch","Turn off other players' outfit, weapon and aura effects; yours stay."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["แสงชุดตีบวกเบาลง","แสงกระพริบของชุดตีบวกคำนวณบนการ์ดจอ ลดภาระ CPU ตอนคนเยอะ"], en:["Lighter grade glow","The enhancement glow pulse runs on the GPU, easing the CPU in crowds."]}
 ]},
 {v:"1.1.371", date:"2026-11-25", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ผู้เล่นอื่นโผล่เร็วขึ้น","ตอนเข้าเกมหรือเข้าที่คนเยอะ ตัวละครคนอื่นปรากฏเร็วขึ้นหลายเท่า คนในจอมาก่อน"], en:["Other players appear faster","After joining or in crowds other players show up several times faster, on-screen ones first."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ไม่สร้างตัวที่ไม่แสดง","คนไกลที่เกินจำนวนผู้เล่นที่แสดง จะสร้างเมื่อมีที่ว่างหรือเข้ามาใกล้"], en:["No hidden builds","Far players beyond the shown limit are built only when there is room or they come closer."]}
 ]},
 {v:"1.1.370", date:"2026-11-25", items:[
  {t:"fix", c:{th:"เข้าเกม",en:"Joining"}, th:["ลองเข้าเกมใหม่อัตโนมัติ","ถ้าตัวละครยังค้างออนไลน์จากรอบก่อน แอปจะลองเข้าเกมให้อีกครั้งเอง"], en:["Automatic retry","If your character was still online from a previous session, the app tries again by itself."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["ข้อความภาษาไทยล้วน","ข้อความเข้าเกม/ล็อกอินไม่สำเร็จไม่มีภาษาอังกฤษต่อท้ายแล้ว"], en:["Thai-only messages","Join and sign-in failure messages no longer carry English text."]}
 ]},
 {v:"1.1.369", date:"2026-11-25", items:[
  {t:"new", c:{th:"กิลด์",en:"Guild"}, th:["ป็อปอัปคำขอเข้ากิลด์","หัวกิลด์ได้ป็อปอัปทันทีทุกแมพ กดรับเข้ากิลด์หรือปฏิเสธได้เลย ผู้สมัครได้คำตอบทันที"], en:["Guild request popup","Guild masters get a popup on any map to accept or decline; applicants hear back at once."]},
  {t:"imp", c:{th:"กิลด์",en:"Guild"}, th:["เข้ากิลด์อัตโนมัติ","ถ้ารับแล้วแต่อยู่คนละที่ จะเชิญอัตโนมัติเมื่อเจอกันในแชนแนลเดียวกัน และผู้สมัครไม่ต้องกดยืนยันซ้ำ"], en:["Automatic join","If accepted while apart, the invite goes out automatically when you meet on the same channel, with no second confirm."]}
 ]},
 {v:"1.1.368", date:"2026-11-25", items:[
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นในที่คนเยอะ","เอฟเฟคชุดและท่าทางของคนที่อยู่ไกลอัปเดตน้อยลง คนขี่พาหนะใช้เครื่องน้อยลงมาก"], en:["Smoother in crowds","Outfit effects and poses of far players update less often; riders cost far less."]},
  {t:"fix", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["กระตุกเป็นจังหวะในตลาด","ไม่สะดุดตอนผู้เล่นจำนวนมากเปลี่ยนท่ายืนหรือโผล่กลับมาพร้อมกัน"], en:["Regular stutter in the market","No hitch when many players change stance or come back into view together."]},
  {t:"fix", c:{th:"ไอเท็มช็อป",en:"Item shop"}, th:["ตะกร้าล้างหลังซื้อ","ซื้อจากตะกร้าแล้วตะกร้าว่างทุกครั้ง"], en:["Cart empties after buying","Buying from the cart always empties it."]},
  {t:"fix", c:{th:"ไอเท็มช็อป",en:"Item shop"}, th:["หน้าต่างยืนยันไม่หาย","หน้าต่างยืนยัน ตะกร้า และของขวัญไม่ถูกหน้าร้านทับ"], en:["Confirm window stays","The confirm, cart and gift windows are no longer covered by the shop."]}
 ]},
 {v:"1.1.367", date:"2026-11-25", items:[
  {t:"new", c:{th:"พาหนะ",en:"Vehicles"}, th:["พาหนะใหม่ 2 คัน","Kawasaki Z800 และสิงโต Cabal ขี่ได้แล้ว พร้อมแอนิเมชันและเอฟเฟคไฟ/ล้อ"], en:["Two more vehicles","The Kawasaki Z800 and the Cabal lion can be ridden, with their animations and light/wheel effects."]},
  {t:"new", c:{th:"GM",en:"GM"}, th:["ป้าย [GM]","GM มีป้าย [GM] สีเขียวหน้าชื่อ และเห็นชื่อตัวเองเป็นสีเขียวเหมือน PC"], en:["[GM] tag","GMs carry a green [GM] tag before their name and see their own name in green, as on PC."]},
  {t:"fix", c:{th:"กิลด์",en:"Guild"}, th:["จำนวนสมาชิกสูงสุด","หน้าต่างกิลด์แสดงสมาชิกสูงสุด 24 คนตรงกับเซิร์ฟเวอร์"], en:["Member limit","The guild window shows the real limit of 24 members."]},
  {t:"fix", c:{th:"หน้าต่าง",en:"Windows"}, th:["โมเดลไม่กระพริบ","หน้าต่างสัตว์เลี้ยงและพาหนะไม่กระพริบอีก"], en:["No more blinking models","The pet and vehicle windows no longer blink."]},
  {t:"fix", c:{th:"พาหนะ",en:"Vehicles"}, th:["เท็กซ์เจอร์ Ninja 2017","เติมเท็กซ์เจอร์ตัวถังที่ขาด"], en:["Ninja 2017 texture","Added a missing body texture."]}
 ]},
 {v:"1.1.366", date:"2026-11-24", items:[
  {t:"new", c:{th:"เซิร์ฟเวอร์",en:"Server"}, th:["เปิดเซิร์ฟทดสอบรอบใหม่","ล้างข้อมูลทั้งหมด ทุกคนเริ่มใหม่พร้อมกัน อันดับโลกและกิลด์เริ่มจากศูนย์"], en:["Fresh test server","All data was reset: everyone starts together, and the world ranking and guilds start from zero."]},
  {t:"imp", c:{th:"ตัวละคร",en:"Character"}, th:["เลเวลสูงสุด 195","เลเวลสูงสุดกลับมาเป็น 195"], en:["Level cap 195","The level cap is back to 195."]},
  {t:"imp", c:{th:"บัญชี",en:"Account"}, th:["ปุ่มเว็บไซต์","ปุ่มในหน้าบัญชีเปิดหน้าเว็บหลักของเกม"], en:["Website button","The button on the Account page opens the game's website."]}
 ]},
 {v:"1.1.365", date:"2026-11-24", items:[
  {t:"new", c:{th:"บัญชี",en:"Account"}, th:["หน้าบัญชีใหม่","โปรไฟล์ตัวละคร เซิร์ฟเวอร์/แชนแนลจริง ความปลอดภัยบัญชี ช่วยเหลือ และข้อมูลมือถือพร้อมสเปกแนะนำ"], en:["New Account page","Character profile, real server/channel, account security, help, and your phone's details with recommended specs."]},
  {t:"new", c:{th:"บัตร",en:"Cards"}, th:["ทรงผมครบตาม PC","บัตรเปลี่ยนทรงผมเลือกได้ทุกแบบเหมือน PC (9–25 แบบตามอาชีพ)"], en:["Every hair style from PC","The hair style card offers every style the PC has (9–25 by class)."]},
  {t:"imp", c:{th:"ไอเท็มช็อป",en:"Item shop"}, th:["ตะกร้าเลื่อนดูได้","ตะกร้าแสดง 5 แถว ที่เหลือเลื่อนดูและเอาออกได้ปกติ"], en:["Scrolling cart","The cart shows 5 rows; the rest scroll and can be removed as usual."]},
  {t:"imp", c:{th:"บัตร",en:"Cards"}, th:["หน้าต่างบัตรคิลฟีด","กรอบพอดีป้าย หน้าต่างกระชับ 6 แบบเรียงลงตัว"], en:["Kill feed card window","Frames hug the banners and the six styles fit neatly."]},
  {t:"imp", c:{th:"สัตว์เลี้ยง",en:"Pets"}, th:["เลือกสกิลและบัตรสกิลคู่","มีไอคอนหน้าชื่อ ปุ่มจัดใหม่ และบอกสกิลที่ใช้อยู่"], en:["Pet skill and dual-skill pickers","Icons before names, tidier buttons, and the skill in use is marked."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["วงกลมเหลืองในหน้าต่าง","เอาวงกลมสีเหลืองออกจากหน้าต่างบัตรและหน้าต่างแจ้งผล"], en:["Yellow circles","Removed the yellow circles from card and result windows."]}
 ]},
 {v:"1.1.364", date:"2026-11-24", items:[
  {t:"new", c:{th:"บัญชี",en:"Account"}, th:["เข้าเกมด้วยบัญชี Google","กดปุ่ม Google ครั้งแรก เกมสร้างไอดีให้อัตโนมัติ ครั้งต่อไปกดปุ่มเดิมก็เข้าบัญชีเดิม เปลี่ยนเครื่องก็ไม่หาย"], en:["Sign in with Google","The first tap on Google creates your game ID; the same button returns to it every time, even on a new phone."]},
  {t:"new", c:{th:"บัญชี",en:"Account"}, th:["ตั้งไอดี / เชื่อม Google ในหน้าตั้งค่า","บัญชีที่เข้าด้วย Google ตั้งไอดีและรหัสผ่านไว้ใช้ทาง PC ได้ ไอดีเดิมก็เชื่อมกับ Google ได้ที่ ตั้งค่า > บัญชี"], en:["Set ID / link Google in Settings","Google accounts can set their own ID and password for the PC client; existing IDs can link Google in Settings > Account."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["เครื่องสเปกต่ำในที่คนเยอะ","เมื่อระบบลดภาระทำงานหนัก จะแสดงเต็มตัวเฉพาะผู้เล่นใกล้ๆ ชั่วคราว (ต่ำสุด 20 คน) คนที่ไกลเห็นแค่ชื่อ"], en:["Low-end phones in crowds","When the load guard works hard, only nearby players are drawn in full for a while (at least 20); farther players show their name."]}
 ]},
 {v:"1.1.363", date:"2026-11-24", items:[
  {t:"new", c:{th:"หน้าจอ",en:"Screen"}, th:["ขนาด UI 60–150%","แถบเลื่อนทีละ 10% ใน ตั้งค่า > อินเตอร์เฟซ"], en:["UI size 60–150%","A slider in 10% steps in Settings > Interface."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["หน้าต่างพอดีจอทุกขนาด","เมนู กระเป๋า ตัวละคร สกิล ตั้งค่า และหน้าต่าง NPC ใช้ขนาดที่พอดีจอเสมอ ปุ่มบนจอขยายได้โดยไม่ทับแถบภารกิจ"], en:["Windows fit at every size","Menu, bag, character, skills, settings and NPC windows always fit the screen; on-screen buttons grow without covering the quest list."]},
  {t:"imp", c:{th:"การควบคุม",en:"Controls"}, th:["พื้นที่จอยสติ๊กเล็กลง","พื้นที่แตะเพื่อเดินไม่ล้นมากลางจอและไม่ชนแถบภารกิจ"], en:["Smaller joystick area","The touch area for walking no longer reaches the middle of the screen or the quest list."]},
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["ตัวละครคมขึ้น","เท็กซ์เจอร์ตัวละครและชุดคมขึ้นบนเครื่องแรง"], en:["Sharper characters","Sharper character and outfit textures on strong phones."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["ข้อความถูกตัด","ข้อความเงื่อนไขในหน้าสกิล และปุ่ม รายละเอียด ในแถบภารกิจแสดงครบ"], en:["Cut-off text","The skill requirements text and the quest list Details button show in full."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["คู่มือผู้เล่นใหม่","กรอบไฮไลต์ชี้ปุ่มตรงตำแหน่งทุกขนาด UI"], en:["New-player guide","The highlight frame points at the right button at every UI size."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["หน้าต่างสกิลบนจอ 16:9","หน้าต่างช่องลัดสกิลไม่ล้นขอบขวาบนจอ 16:9"], en:["Skill window on 16:9","The skill slot window no longer runs off the right edge on 16:9 screens."]}
 ]},
 {v:"1.1.362", date:"2026-11-23", items:[
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["ภาพคมในที่คนเยอะ","เครื่องแรงลดความละเอียดได้ไม่ต่ำกว่า 80% และไม่ปิดการลบขอบหยักกับแสงฟุ้ง"], en:["Sharp picture in crowds","Strong phones never drop below 80% resolution and keep anti-aliasing and bloom."]}
 ]},
 {v:"1.1.361", items:[
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["ไอคอนหน้าต่างเป้าหมาย","ไอคอนในแถบเป้าหมายกลับมาขนาดปกติ"], en:["Target window icons","Icons in the target bar are back to their normal size."]}
 ]},
 {v:"1.1.360", items:[
  {t:"new", c:{th:"การควบคุม",en:"Controls"}, th:["จอยตามนิ้ว","แตะตรงไหนในพื้นที่ด้านซ้าย จอยสติ๊กจะขึ้นใต้นิ้วทันที"], en:["Floating joystick","Touch anywhere in the left area and the joystick appears under your finger."]},
  {t:"imp", c:{th:"หน้าจอ",en:"Screen"}, th:["แถบเป้าหมาย","ขยับลงมา กว้างขึ้น ตัวหนังสือครบ ไอคอนสี่เหลี่ยมเต็มรูป"], en:["Target bar","Moved lower and wider, with full labels and square icons."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["กระตุกน้อยลงหลังอัปเดต","ข้อมูลเตรียมกราฟิกถูกเก็บข้ามเวอร์ชัน และเอฟเฟกต์ที่ใช้บ่อยถูกเตรียมไว้ตอนโหลด"], en:["Fewer hitches after updates","Graphics warm-up data now carries over between versions and common effects are prepared while loading."]},
  {t:"fix", c:{th:"ดวล",en:"Duel"}, th:["หน้าตายหลังดวล","จบการดวลแล้วไม่ขึ้นหน้าต่างตายผิดๆ"], en:["Death panel after a duel","The death panel no longer appears wrongly when a duel ends."]}
 ]},
 {v:"1.1.359", items:[
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["แมพสว่างขึ้น","ทุกแมพสว่างขึ้นอีกระดับ"], en:["Brighter maps","Every map is a step brighter."]}
 ]},
 {v:"1.1.358", items:[
  {t:"new", c:{th:"ดวล",en:"Duel"}, th:["ท่าทางจบการดวล","ผู้ชนะชูมือ ผู้แพ้ก้มหัว แบบเดียวกับ PC"], en:["Duel end poses","The winner raises a hand and the loser bows, as on PC."]}
 ]},
 {v:"1.1.357", items:[
  {t:"imp", c:{th:"คลัง",en:"Locker"}, th:["ช่องคลังเท่ากระเป๋า","ช่องคลังขนาดเท่ากระเป๋า 5 แถวต่อหน้า มีปุ่มเปลี่ยนหน้า"], en:["Locker cells like the bag","Locker cells match the bag, 5 rows per page with page buttons."]},
  {t:"imp", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลื่นขึ้นในที่คนเยอะ","ลดงานต่อเฟรมของชุดและเอฟเฟกต์ตัวละคร ป้ายชื่อ และป้ายร้านค้า"], en:["Smoother in crowds","Less work per frame for outfits, character effects, name tags and shop signs."]},
  {t:"new", c:{th:"ประสิทธิภาพ",en:"Performance"}, th:["ลดภาระระดับ 3","เมื่อ FPS ต่ำมากต่อเนื่อง เกมลดภาระเพิ่มอีกขั้นอัตโนมัติ"], en:["Load guard step 3","When FPS stays very low, the game steps down one more level by itself."]}
 ]},
 {v:"1.1.356", items:[
  {t:"new", c:{th:"กระเป๋า & คลัง",en:"Bag & Locker"}, th:["ลากวางระหว่างกระเป๋ากับคลัง","จิ้มค้างแล้วลากไอเทมไปวางที่ช่องที่ต้องการ"], en:["Drag between bag and locker","Press and drag an item to the cell you want."]},
  {t:"new", c:{th:"กระเป๋า & คลัง",en:"Bag & Locker"}, th:["ลากใส่ช่องสวมใส่","ลากของจากกระเป๋าไปช่องสวมใส่ หรือลากของที่ใส่อยู่กลับเข้ากระเป๋า"], en:["Drag to equipment","Drag from the bag onto equipment slots, or a worn item back to the bag."]},
  {t:"new", c:{th:"กระเป๋า & คลัง",en:"Bag & Locker"}, th:["ย้ายในคลัง","ย้ายของในคลังและข้ามแท็บคลังได้"], en:["Move inside the locker","Move items within the locker and across locker tabs."]},
  {t:"new", c:{th:"ตีบวก",en:"Forge"}, th:["ลากของเข้าช่องตีบวก","ลากไอเทมใส่หน้าต่างตีบวกได้เลย"], en:["Drag into the Forge","Drag an item straight into the Forge window."]},
  {t:"imp", c:{th:"สงคราม",en:"War"}, th:["หน้าต่างสงครามและป้ายประกาศ","หัวหน้าต่างสงครามจัดใหม่ ป้ายประกาศกิจกรรมเปลี่ยนเป็นแบบการ์ด"], en:["War window and banners","The war window header is redone and event banners use the card style."]}
 ]},
 {v:"1.1.355", items:[
  {t:"fix", c:{th:"เอฟเฟกต์",en:"Effects"}, th:["เอฟเฟกต์ไฟ","เอฟเฟกต์ธาตุไฟใช้ภาพที่ถูกต้องเหมือน PC"], en:["Fire effects","Fire element effects use the correct textures, as on PC."]}
 ]},
 {v:"1.1.354", items:[
  {t:"fix", c:{th:"ไอเทม",en:"Items"}, th:["บัตรปรับเรทและบัตรคลัง","กดใช้แล้วหน้าต่างเปิดขึ้นตามปกติ"], en:["Rate card and locker card","Using them opens their windows as expected."]}
 ]},
 {v:"1.1.353", items:[
  {t:"imp", c:{th:"เอฟเฟกต์",en:"Effects"}, th:["เอฟเฟกต์โจมตีระยะประชิด","เอฟเฟกต์ตอนโจมตีเกิดที่จุดฟันของผู้โจมตี"], en:["Melee hit effects","Hit effects appear at the attacker's strike point."]},
  {t:"imp", c:{th:"ออโต้",en:"AUTO"}, th:["ปุ่มบันทึกในตั้งค่าออโต้","ปุ่มเริ่ม/หยุดเปลี่ยนเป็นปุ่มบันทึก"], en:["Save button in AUTO settings","The start/stop button is now a Save button."]},
  {t:"fix", c:{th:"หน้าจอ",en:"Screen"}, th:["หมุนจอ","หมุนโทรศัพท์แล้ว UI ด้านขวาชิดขอบจอทั้งสองฝั่ง"], en:["Rotating the phone","After rotating, the right-hand UI sits flush with the edge on either side."]},
  {t:"imp", c:{th:"กราฟิก",en:"Graphics"}, th:["แมพสว่างขึ้น","ทุกแมพสว่างขึ้นเล็กน้อย"], en:["Brighter maps","Every map is slightly brighter."]}
 ]},
 {v:"1.1.352", items:[
  {t:"new", c:{th:"ไอเทม",en:"Items"}, th:["หน้าต่างบัตรปรับเรท","ใช้บัตรปรับเรทเปิดหน้าต่างปรับค่าไอเทมได้จากกระเป๋า"], en:["Rate card window","The rate card opens the item remodel window from the bag."]}
 ]}
];
