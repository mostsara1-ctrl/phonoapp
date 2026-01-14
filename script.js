window.game = {
    lvl: '', idx: 0, slotIdx: 0,
    data: {
        split: [
            {w:"أَسَدٌ", a:["أَ","سَـ","دٌ"]}, {w:"جَمَلٌ", a:["جَـ","مَـ","لٌ"]}, {w:"قَلَمٌ", a:["قَـ","لَـ","مٌ"]}, {w:"عَلَمٌ", a:["عَـ","لَـ","مٌ"]}, {w:"وَلَدٌ", a:["وَ","لَـ","دٌ"]},
            {w:"بِنْتٌ", a:["بِنْـ","تٌ"]}, {w:"بَيْتٌ", a:["بَيْـ","تٌ"]}, {w:"تِينٌ", a:["تِيـ","نٌ"]}, {w:"بَلَحٌ", a:["بَـ","لَـ","حٌ"]}, {w:"عِنَبٌ", a:["عِـ","نَـ","بٌ"]},
            {w:"نَحْلٌ", a:["نَحْـ","لٌ"]}, {w:"نَجْمٌ", a:["نَجْـ","مٌ"]}, {w:"ثَلْجٌ", a:["ثَلْـ","جٌ"]}, {w:"خُبْزٌ", a:["خُبْـ","زٌ"]}, {w:"لَبَنٌ", a:["لَـ","بَـ","نٌ"]},
            {w:"عَسَلٌ", a:["عَـ","سَـ","لٌ"]}, {w:"مَطَرٌ", a:["مَـ","طَـ","رٌ"]}, {w:"هَرَمٌ", a:["هَـ","رَ","مٌ"]}, {w:"كَرَمٌ", a:["كَـ","رَ","مٌ"]}, {w:"فَرَسٌ", a:["فَـ","رَ","سٌ"]},
            {w:"أَرْنَبٌ", a:["أَرْ","نَـ","بٌ"]}, {w:"ثَعْلَبٌ", a:["ثَعْـ","لَـ","بٌ"]}, {w:"مَلْعَبٌ", a:["مَلْـ","عَـ","بٌ"]}, {w:"مَكْتَبٌ", a:["مكْـ","تَـ","بٌ"]}, {w:"دَفْتَرٌ", a:["دَفْـ","تَـ","رٌ"]},
            {w:"أَلْوَانٌ", a:["أَلْـ","وَا","نٌ"]}, {w:"تِمْسَاحٌ", a:["تِمْـ","سَا","حٌ"]}, {w:"هُدْهُدٌ", a:["هُدْ","هُـ","دٌ"]}, {w:"فِنْجَانٌ", a:["فِنْـ","جَا","نٌ"]}, {w:"مِفْتَاحٌ", a:["مِفْـ","تَا","حٌ"]},
            {w:"مِمْحَاةٌ", a:["مِمْـ","حَا","ةٌ"]}, {w:"زَهْرَةٌ", a:["زَهْـ","رَ","ةٌ"]}, {w:"شَجَرَةٌ", a:["شَـ","جَـ","رَ","ةٌ"]}, {w:"زَرَافَةٌ", a:["زَ","رَا","فَـ","ةٌ"]}, {w:"كِتَابٌ", a:["كِـ","تَا","بٌ"]},
            {w:"غَزَالٌ", a:["غَـ","زَا","لٌ"]}, {w:"حِمَارٌ", a:["حِـ","مَا","رٌ"]}, {w:"عُصْفُورٌ", a:["عُصْـ","فُو","رٌ"]}, {w:"مِذْيَاعٌ", a:["مِذْ","يَا","عٌ"]}, {w:"بُسْتَانٌ", a:["بُسْـ","تَا","نٌ"]},
            {w:"أُخْطُبُوطٌ", a:["أُخْـ","طُـ","بُو","طٌ"]}, {w:"بُرْتُقَالٌ", a:["بُرْ","تُـ","قَا","لٌ"]}, {w:"تِلْفَازٌ", a:["تِلْـ","فَا","زٌ"]}, {w:"مِنْدِيلٌ", a:["مِنْـ","دِيـ","لٌ"]}, {w:"مِصْبَاحٌ", a:["مِصْـ","بَا","حٌ"]},
            {w:"منْشَارٌ", a:["مِنْـ","شَا","رٌ"]}, {w:"حَاسُوبٌ", a:["حَا","سُو","بٌ"]}, {w:"فُسْتَانٌ", a:["فُسْـ","تَا","نٌ"]}, {w:"مِسْطَرَةٌ", a:["مِسْـ","طَـ","رَ","ةٌ"]}, {w:"مِعْطَفٌ", a:["مِعْـ","طَـ","فٌ"]}
        ],
        similar: [{w1:"قَلَم", w2:"قَسَمَ", m:true}, {w1:"بَاب", w2:"تَاج", m:false}],
        rhyme: [
            {w1:"عَلَمٌ", w2:"قَلَمٌ", m:true}, {w1:"فَرَسٌ", w2:"عِنَبٌ", m:false}, {w1:"أَسَدٌ", w2:"بَلَدٌ", m:true}, {w1:"غَزَالٌ", w2:"مَلِكٌ", m:false},
            {w1:"سَعِيدٌ", w2:"حَدِيدٌ", m:true}, {w1:"ثَوْبٌ", w2:"مَاءٌ", m:false}, {w1:"مَطَرٌ", w2:"سَفَرٌ", m:true}, {w1:"دَارٌ", w2:"نُورٌ", m:false},
            {w1:"حِمَارٌ", w2:"قِطَارٌ", m:true}, {w1:"شَمْسٌ", w2:"بَدْرٌ", m:false}, {w1:"نَحِيفٌ", w2:"رَغِيفٌ", m:true}, {w1:"نَجْمٌ", w2:"عَدَسٌ", m:false},
            {w1:"كِبَارٌ", w2:"مَطَارٌ", m:true}, {w1:"أَرْضٌ", w2:"وَرْدٌ", m:false}, {w1:"زُهُورٌ", w2:"طُيُورٌ", m:true}, {w1:"كِتَابٌ", w2:"بَابٌ", m:true},
            {w1:"مَوْزٌ", w2:"بَحْرٌ", m:false}, {w1:"لِسَانٌ", w2:"حِصَانٌ", m:true}, {w1:"بُسْتَانٌ", w2:"لَيْمُونٌ", m:false}, {w1:"عُصْفُورٌ", w2:"دُسْتُورٌ", m:true},
            {w1:"كَبِيرٌ", w2:"عَصِيرٌ", m:true}, {w1:"تِينٌ", w2:"خُبْزٌ", m:false}, {w1:"مَوْزٌ", w2:"لَوْزٌ", m:true}, {w1:"شَجَرٌ", w2:"قَمَرٌ", m:true},
            {w1:"مِنْدِيلٌ", w2:"إِكْلِيلٌ", m:true}, {w1:"نُجُومٌ", w2:"غُيُومٌ", m:true}, {w1:"أَزْهَارٌ", w2:"أَمْطَارٌ", m:true}, {w1:"سَرِيعٌ", w2:"مَنِيعٌ", m:true},
            {w1:"مِحْرَاثٌ", w2:"مِيرَاثٌ", m:true}, {w1:"مَلْعَبٌ", w2:"مَكْتَبٌ", m:true}
        ],
        manipulation: [
            {w:"عَمَل", n:"جَـ", c:["جَمَل"]}, {w:"نَعَم", n:"دَ", c:["دَعَم"]}, {w:"سَعيد", n:"بَـ", c:["بَعيد"]},
            {w:"شَريف", n:"خَـ", c:["خَريف", "عريف"]}, {w:"يَعـود", n:"تَـ", c:["تَعـود"]}, {w:"يَسار", n:"مَـ", c:["مَسار"]},
            {w:"حَريق", n:"فَـ", c:["بَريق", "طَريق", "فَريق"]}, {w:"لُصوص", n:"نُـ", c:["نُصوص"]}, {w:"حِجار", n:"شِـ", c:["شِجار"]},
            {w:"مَنام", n:"سَـ", c:["سَنام"]}, {w:"مُعالج", n:"نُـ", c:["نُعالج", "يُعالج"]}, {w:"شَرَف", n:"حَـ", c:["حَرَف", "صَرَف", "تَرَف", "طَرَف"]},
            {w:"جِمال", n:"رِ", c:["رِمال"]}, {w:"مَهام", n:"سِـ", c:["سِهام", "رِهام"]}, {w:"سَماء", n:"دِ", c:["دِماء"]},
            {w:"حِساء", n:"مَـ", c:["مَساء", "نِساء"]}, {w:"حُسام", n:"وِ", c:["وِسام"]}, {w:"مَطار", n:"قِـ", c:["قِطار"]},
            {w:"جُنون", n:"فُـ", c:["فُنون"]}, {w:"قُصور", n:"عُـ", c:["عُصور"]}, {w:"رَجاء", n:"هـِ", c:["هـِجاء"]}
        ]
    },

    start(type) {
        this.lvl = type; this.idx = 0;
        document.getElementById('menu-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');
        this.render();
    },

    exit() {
        document.getElementById('menu-screen').classList.remove('hidden');
        document.getElementById('game-screen').classList.add('hidden');
        window.speechSynthesis.cancel();
    },

    render() {
        const target = document.getElementById('game-render');
        const list = this.data[this.lvl];
        const item = list[this.idx];
        document.getElementById('status-bar').innerText = `${this.idx + 1} / ${list.length}`;
        target.innerHTML = '';
        this.slotIdx = 0;

        if (this.lvl === 'split') {
            target.innerHTML = `
                <div class="text-center">
                    <div class="text-6xl font-black mb-10 text-blue-900">${item.w}</div>
                    <div class="flex justify-center gap-3 mb-10" dir="rtl">
                        ${[0,1,2,3,4].map(i => `<div id="s-${i}" class="drop-slot ${i===0?'active-slot':''}" onclick="window.game.setSlot(${i})"></div>`).join('')}
                    </div>
                    <div class="bg-gray-100 p-6 rounded-[2.5rem] flex flex-wrap justify-center mb-10">
                        ${"أبتثجحخدذرزسشصضطظعغفقكلمنهوييةا".split('').map(l => `<button onclick="window.game.addL('${l}')" class="letter-tile">${l}</button>`).join('')}
                        ${['َ','ُ','ِ','ْ'].map(m => `<button onclick="window.game.addL('${m}')" class="letter-tile bg-orange-500">${m}</button>`).join('')}
                    </div>
                    <div class="flex justify-center gap-4">
                        <button onclick="window.game.reset()" class="btn-control bg-gray-400 text-white">إعادة 🔄</button>
                        <button onclick="window.game.checkSplit()" class="btn-control bg-green-500 text-white">تأكيد ✅</button>
                    </div>
                </div>`;
        } else if (this.lvl === 'manipulation') {
            target.innerHTML = `
                <div class="text-center">
                    <div class="bg-pink-50 p-10 rounded-[3rem] border-2 border-pink-200 mb-10">
                        <div class="text-3xl mb-4 text-gray-600">الكلمة: <span class="text-pink-600 text-5xl font-black underline">${item.w}</span></div>
                        <div class="text-2xl text-gray-700 font-bold">احذف المقطع الأول واستبدله بـ <span class="bg-green-100 text-green-700 px-4 py-1 rounded-lg font-black">"${item.n}"</span></div>
                    </div>
                    <input type="text" id="m-in" class="border-b-8 border-pink-400 text-5xl text-center w-full max-w-sm mb-12 outline-none p-4 bg-transparent font-black text-pink-700" placeholder="الكلمة الجديدة؟">
                    <div class="flex justify-center gap-4">
                        <button onclick="window.game.reset()" class="btn-control bg-gray-400 text-white">إعادة 🔄</button>
                        <button onclick="window.game.checkMani()" class="btn-control bg-pink-600 text-white">تحقق 🚀</button>
                    </div>
                </div>`;
            setTimeout(() => document.getElementById('m-in').focus(), 300);
        } else {
            target.innerHTML = `
                <div class="text-center py-10">
                    <div class="flex justify-center gap-10 mb-16">
                        <button onclick="window.game.speak('${item.w1}')" class="bg-blue-600 text-white p-12 rounded-[2.5rem] text-3xl font-bold shadow-lg">🔊 ${item.w1}</button>
                        <button onclick="window.game.speak('${item.w2}')" class="bg-purple-600 text-white p-12 rounded-[2.5rem] text-3xl font-bold shadow-lg">🔊 ${item.w2}</button>
                    </div>
                    <div class="text-2xl mb-8 font-bold text-gray-500">هل تتشابه الكلمتان في القافية / الصوت؟</div>
                    <div class="flex justify-center gap-10">
                        <button onclick="window.game.verify(true, ${item.m})" class="bg-green-500 text-white p-10 rounded-3xl text-5xl font-black w-48 shadow-xl">نعم ✅</button>
                        <button onclick="window.game.verify(false, ${item.m})" class="bg-red-500 text-white p-10 rounded-3xl text-5xl font-black w-48 shadow-xl">لا ❌</button>
                    </div>
                </div>`;
        }
    },

    setSlot(i) {
        this.slotIdx = i;
        document.querySelectorAll('.drop-slot').forEach(s => s.classList.remove('active-slot'));
        document.getElementById(`s-${i}`).classList.add('active-slot');
    },

    addL(l) {
        document.getElementById('s-tap').play();
        const slot = document.getElementById(`s-${this.slotIdx}`);
        if(slot) slot.innerText += l;
    },

    reset() {
        if(this.lvl === 'split') {
            document.querySelectorAll('.drop-slot').forEach(s => s.innerText = '');
            this.setSlot(0);
        } else if(this.lvl === 'manipulation') {
            document.getElementById('m-in').value = '';
            document.getElementById('m-in').focus();
        }
    },

    speak(t) { window.speechSynthesis.cancel(); const m = new SpeechSynthesisUtterance(t); m.lang='ar-SA'; window.speechSynthesis.speak(m); },
    verify(u, c) { (u === c) ? this.win() : this.fail(); },
    clean(t) { return t.replace(/[ـًٌٍَُِّْ ]/g, "").trim(); },

    checkSplit() {
        const ans = Array.from(document.querySelectorAll('.drop-slot')).map(s => this.clean(s.innerText)).filter(v => v !== "");
        const correct = this.data.split[this.idx].a.map(a => this.clean(a));
        (JSON.stringify(ans) === JSON.stringify(correct)) ? this.win() : this.fail();
    },

    checkMani() {
        const val = this.clean(document.getElementById('m-in').value);
        const possibilities = this.data.manipulation[this.idx].c.map(c => this.clean(c));
        (possibilities.includes(val)) ? this.win() : this.fail();
    },

    win() {
        document.getElementById('s-win').play();
        confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
        document.getElementById('emoji-feedback').innerText = "🤩";
        setTimeout(() => { 
            this.idx++; 
            if(this.idx >= this.data[this.lvl].length) { alert("أحسنت يا بطل! لقد أنهيت هذا المستوى!"); this.exit(); }
            else { this.render(); document.getElementById('emoji-feedback').innerText = ""; }
        }, 1500);
    },

    fail() {
        document.getElementById('s-fail').play();
        document.getElementById('emoji-feedback').innerText = "😟";
        setTimeout(() => document.getElementById('emoji-feedback').innerText = "", 1000);
    }
};