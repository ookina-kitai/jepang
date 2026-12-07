const TT={v:'Kata kerja',n:'Kata benda',i:'Sifat-い',k:'Sifat-な'},LB={v:['ます形','て形','ない形','た形','可能形 (potensial)','意向形 (ajakan)','ば形 (jika)','たい形 (ingin)','受身形 (pasif)','使役形 (kausatif)','命令形 (perintah)']};
LB.i=['negatif','lampau','lampau negatif','て形','adverbia','ば形 (jika)'];LB.k=['negatif','lampau','lampau negatif','て形','adverbia','sebelum benda','jika (なら)'];
const raw={
v:`行く|いく|pergi|1
来る|くる|datang|3
する||melakukan|3
食べる|たべる|makan|2
見る|みる|melihat|2
飲む|のむ|minum|1
読む|よむ|membaca|1
ある||ada (benda)|1
書く|かく|menulis|1
聞く|きく|mendengar, bertanya|1
話す|はなす|berbicara|1
買う|かう|membeli|1
会う|あう|bertemu|1
待つ|まつ|menunggu|1
帰る|かえる|pulang|1
働く|はたらく|bekerja|1
遊ぶ|あそぶ|bermain|1
泳ぐ|およぐ|berenang|1
死ぬ|しぬ|mati|1
寝る|ねる|tidur|2
起きる|おきる|bangun|2
教える|おしえる|mengajar, memberi tahu|2
覚える|おぼえる|menghafal|2
忘れる|わすれる|lupa|2
始める|はじめる|memulai|2
終わる|おわる|selesai|1
使う|つかう|menggunakan|1
作る|つくる|membuat|1
歩く|あるく|berjalan|1
走る|はしる|berlari|1
開ける|あける|membuka|2
休む|やすむ|istirahat, libur|1
出る|でる|keluar|2
入る|はいる|masuk|1
知る|しる|mengetahui|1
思う|おもう|mengira, berpikir|1
勉強する|べんきょうする|belajar|3
手伝う|てつだう|membantu|1
頼む|たのむ|meminta, memesan|1
着く|つく|tiba|1
遅れる|おくれる|terlambat|2
持つ|もつ|membawa, memiliki|1
言う|いう|mengatakan|1
見せる|みせる|memperlihatkan|2
貸す|かす|meminjamkan|1
探す|さがす|mencari|1
払う|はらう|membayar|1
決める|きめる|memutuskan|2
考える|かんがえる|berpikir|2
歌う|うたう|menyanyi|1
売る|うる|menjual|1
置く|おく|meletakkan|1
押す|おす|menekan|1
呼ぶ|よぶ|memanggil|1
座る|すわる|duduk|1
立つ|たつ|berdiri|1
着る|きる|memakai (pakaian)|2
増える|ふえる|bertambah|2
入れる|いれる|memasukkan|2
切る|きる|memotong|1
泊まる|とまる|menginap|1
調べる|しらべる|memeriksa, mencari tahu|2
出発する|しゅっぱつする|berangkat|3
準備する|じゅんびする|mempersiapkan|3
困る|こまる|kesulitan|1
逃げる|にげる|melarikan diri|2
捨てる|すてる|membuang|2
続ける|つづける|melanjutkan|2
暮らす|くらす|hidup, tinggal|1
助ける|たすける|menolong|2
結婚する|けっこんする|menikah|3
卒業する|そつぎょうする|lulus|3
生まれる|うまれる|lahir|2
撮る|とる|mengambil foto|1
曲がる|まがる|berbelok|1
渡る|わたる|menyeberang|1
送る|おくる|mengantar, mengirim|1
急ぐ|いそぐ|bergegas|1
降る|ふる|turun (hujan)|1
通う|かよう|pergi (sekolah, kerja)|1
慣れる|なれる|terbiasa|2
疲れる|つかれる|lelah|2
習う|ならう|mempelajari|1
出かける|でかける|pergi keluar|2
始まる|はじまる|dimulai|1
止まる|とまる|berhenti|1
連絡する|れんらくする|menghubungi|3
登る|のぼる|mendaki, naik|1
違う|ちがう|berbeda|1
説明する|せつめいする|menjelaskan|3
参加する|さんかする|ikut serta|3
焼く|やく|memanggang, membakar|1
動く|うごく|bergerak|1
戻る|もどる|kembali|1
伝える|つたえる|menyampaikan|2
洗う|あらう|mencuci|1
選ぶ|えらぶ|memilih|1
混む|こむ|ramai, padat|1
取る|とる|mengambil|1
出す|だす|mengeluarkan|1
消す|けす|mematikan, menghapus|1
開く|あく|terbuka|1
閉まる|しまる|tertutup|1
届く|とどく|sampai|1
見つかる|みつかる|ditemukan|1
運転する|うんてんする|mengemudi|3
貯金する|ちょきんする|menabung|3
落ち着く|おちつく|tenang|1
失敗する|しっぱいする|gagal|3
合格する|ごうかくする|lulus ujian|3
帰国する|きこくする|pulang ke negara asal|3
予約する|よやくする|memesan|3
避難する|ひなんする|mengungsi|3
増やす|ふやす|menambah, memperbanyak|1
減る|へる|berkurang|1
変わる|かわる|berubah|1
変える|かえる|mengubah|2
続く|つづく|berlanjut|1
集める|あつめる|mengumpulkan|2
集まる|あつまる|berkumpul|1
決まる|きまる|diputuskan, ditetapkan|1
受ける|うける|menerima, mengikuti (ujian)|2
受け取る|うけとる|menerima (barang)|1
断る|ことわる|menolak|1
約束する|やくそくする|berjanji|3
計画する|けいかくする|merencanakan|3
申し込む|もうしこむ|mendaftar|1
確認する|かくにんする|memastikan|3
注意する|ちゅういする|berhati-hati, memperingatkan|3
相談する|そうだんする|berkonsultasi|3
紹介する|しょうかいする|memperkenalkan|3
案内する|あんないする|memandu|3
利用する|りようする|memanfaatkan, menggunakan|3
協力する|きょうりょくする|bekerja sama|3
修理する|しゅうりする|memperbaiki (mesin)|3
慌てる|あわてる|panik, tergesa-gesa|2
治る|なおる|sembuh|1
直す|なおす|membetulkan, memperbaiki|1
育てる|そだてる|membesarkan, merawat|2
迎える|むかえる|menyambut, menjemput|2
運ぶ|はこぶ|mengangkut, membawa|1
勝つ|かつ|menang|1
負ける|まける|kalah|2
出席する|しゅっせきする|hadir|3
遅刻する|ちこくする|terlambat (masuk)|3
借りる|かりる|meminjam|2
乗る|のる|naik (kendaraan)|1
降りる|おりる|turun (dari kendaraan)|2
見送る|みおくる|mengantar kepergian|1`,
n:`仕事|しごと|pekerjaan
会社|かいしゃ|perusahaan
学校|がっこう|sekolah
学生|がくせい|siswa, mahasiswa
先生|せんせい|guru
友だち|ともだち|teman
家族|かぞく|keluarga
趣味|しゅみ|hobi
料理|りょうり|masakan
音楽|おんがく|musik
映画|えいが|film
写真|しゃしん|foto
天気|てんき|cuaca
季節|きせつ|musim
駅|えき|stasiun
町|まち|kota
道|みち|jalan
病院|びょういん|rumah sakit
薬|くすり|obat
熱|ねつ|demam
お金|おかね|uang
時間|じかん|waktu
電車|でんしゃ|kereta
店|みせ|toko, restoran
日本語|にほんご|bahasa Jepang
質問|しつもん|pertanyaan
練習|れんしゅう|latihan
辞書|じしょ|kamus
お土産|おみやげ|oleh-oleh
誕生日|たんじょうび|hari ulang tahun
食事|しょくじ|makan, hidangan
飲み物|のみもの|minuman
野菜|やさい|sayur
体|からだ|badan
頭|あたま|kepala
予約|よやく|reservasi
銀行|ぎんこう|bank
郵便局|ゆうびんきょく|kantor pos
信号|しんごう|lampu lalu lintas
橋|はし|jembatan
家|いえ|rumah
旅行|りょこう|perjalanan, wisata
会議|かいぎ|rapat
病気|びょうき|penyakit, sakit
主任|しゅにん|kepala, ketua
手続き|てつづき|prosedur
生活|せいかつ|kehidupan
出身|しゅっしん|asal, berasal dari
自然|しぜん|alam
川|かわ|sungai
島|しま|pulau
森|もり|hutan
観光客|かんこうきゃく|wisatawan
髪|かみ|rambut
帽子|ぼうし|topi
恋人|こいびと|kekasih
世界|せかい|dunia
理由|りゆう|alasan
値段|ねだん|harga
景色|けしき|pemandangan
台風|たいふう|topan
地震|じしん|gempa bumi
将来|しょうらい|masa depan
夢|ゆめ|mimpi
経験|けいけん|pengalaman
問題|もんだい|masalah
財布|さいふ|dompet
図書館|としょかん|perpustakaan
電気|でんき|listrik, lampu
野球|やきゅう|bisbol
父|ちち|ayah (sendiri)
母|はは|ibu (sendiri)
兄|あに|kakak laki-laki (sendiri)
姉|あね|kakak perempuan (sendiri)
弟|おとうと|adik laki-laki (sendiri)
妹|いもうと|adik perempuan (sendiri)
夫|おっと|suami (sendiri)
妻|つま|istri (sendiri)
両親|りょうしん|orang tua
顔|かお|wajah
目|め|mata
耳|みみ|telinga
鼻|はな|hidung
口|くち|mulut
歯|は|gigi
首|くび|leher
肩|かた|bahu
腰|こし|pinggang
お腹|おなか|perut
医者|いしゃ|dokter
症状|しょうじょう|gejala penyakit
春|はる|musim semi
夏|なつ|musim panas
秋|あき|musim gugur
冬|ふゆ|musim dingin
雨|あめ|hujan
雪|ゆき|salju
花|はな|bunga
果物|くだもの|buah-buahan
肉|にく|daging
魚|さかな|ikan
卵|たまご|telur
海|うみ|laut
山|やま|gunung
犬|いぬ|anjing
猫|ねこ|kucing
大学|だいがく|universitas
漢字|かんじ|kanji
文法|ぶんぽう|tata bahasa
発音|はつおん|pelafalan
会話|かいわ|percakapan
教科書|きょうかしょ|buku pelajaran
工場|こうじょう|pabrik
自転車|じてんしゃ|sepeda
地図|ちず|peta
切符|きっぷ|tiket
温泉|おんせん|pemandian air panas
環境|かんきょう|lingkungan
規則|きそく|peraturan
習慣|しゅうかん|kebiasaan
目的|もくてき|tujuan
原因|げんいん|penyebab
結果|けっか|hasil
方法|ほうほう|cara, metode
状況|じょうきょう|keadaan, situasi
場合|ばあい|kasus, keadaan
内容|ないよう|isi
情報|じょうほう|informasi
意見|いけん|pendapat
予定|よてい|rencana, jadwal
約束|やくそく|janji
準備|じゅんび|persiapan
連絡|れんらく|kabar, kontak
返事|へんじ|jawaban, balasan
注意|ちゅうい|perhatian, peringatan
相談|そうだん|konsultasi
説明|せつめい|penjelasan
紹介|しょうかい|perkenalan
都合|つごう|kondisi, kesempatan waktu
機会|きかい|kesempatan
関係|かんけい|hubungan
社会|しゃかい|masyarakat
経済|けいざい|ekonomi
文化|ぶんか|budaya
歴史|れきし|sejarah
科学|かがく|sains
技術|ぎじゅつ|teknologi, keterampilan
工事|こうじ|pekerjaan konstruksi
事故|じこ|kecelakaan
責任|せきにん|tanggung jawab
残業|ざんぎょう|lembur
給料|きゅうりょう|gaji
契約|けいやく|kontrak
資料|しりょう|dokumen, bahan
締め切り|しめきり|tenggat
試験|しけん|ujian
成績|せいせき|nilai, prestasi`,
i:`暑い|あつい|panas (cuaca)
寒い|さむい|dingin
美味しい|おいしい|enak
いい||bagus
楽しい|たのしい|menyenangkan
忙しい|いそがしい|sibuk
安い|やすい|murah
高い|たかい|mahal, tinggi
遠い|とおい|jauh
多い|おおい|banyak
少ない|すくない|sedikit
長い|ながい|panjang
短い|みじかい|pendek
強い|つよい|kuat
新しい|あたらしい|baru
難しい|むずかしい|sulit
面白い|おもしろい|menarik
痛い|いたい|sakit
眠い|ねむい|mengantuk
辛い|からい|pedas
甘い|あまい|manis
暖かい|あたたかい|hangat
涼しい|すずしい|sejuk
可愛い|かわいい|lucu, manis
冷たい|つめたい|dingin (benda)
若い|わかい|muda
白い|しろい|putih
黒い|くろい|hitam
優しい|やさしい|ramah, lembut
厳しい|きびしい|tegas, ketat
怖い|こわい|seram, menakutkan
明るい|あかるい|terang, ceria
赤い|あかい|merah
青い|あおい|biru
軽い|かるい|ringan
重い|おもい|berat
危ない|あぶない|berbahaya
広い|ひろい|luas
寂しい|さびしい|sepi, kesepian
嬉しい|うれしい|senang
欲しい|ほしい|ingin (punya)
美しい|うつくしい|indah
苦い|にがい|pahit
薄い|うすい|hambar, tipis
濃い|こい|kental, pekat
固い|かたい|keras
臭い|くさい|bau tidak sedap
詳しい|くわしい|rinci, paham betul
悪い|わるい|buruk
古い|ふるい|lama
暗い|くらい|gelap
酸っぱい|すっぱい|asam
浅い|あさい|dangkal
深い|ふかい|dalam
狭い|せまい|sempit
太い|ふとい|tebal, gemuk
細い|ほそい|ramping, halus
汚い|きたない|kotor
正しい|ただしい|benar
激しい|はげしい|sengit, keras
珍しい|めずらしい|langka, jarang
恥ずかしい|はずかしい|malu
懐かしい|なつかしい|rindu masa lalu
柔らかい|やわらかい|lembut, empuk
親しい|したしい|akrab
面倒くさい|めんどうくさい|merepotkan`,
k:`元気|げんき|sehat, bersemangat
好き|すき|suka
きれい||indah, bersih
便利|べんり|praktis
静か|しずか|tenang, sepi
上手|じょうず|pandai
有名|ゆうめい|terkenal
親切|しんせつ|ramah, baik hati
大変|たいへん|sulit, berat
大切|たいせつ|penting
簡単|かんたん|mudah
賑やか|にぎやか|ramai
苦手|にがて|kurang mahir, tidak suka
得意|とくい|mahir
不便|ふべん|tidak praktis
大丈夫|だいじょうぶ|tidak apa-apa
必要|ひつよう|perlu
無理|むり|tidak mungkin
幸せ|しあわせ|bahagia
真面目|まじめ|rajin, serius
心配|しんぱい|khawatir
残念|ざんねん|mengecewakan, sayang
派手|はで|mencolok
複雑|ふくざつ|rumit
安全|あんぜん|aman
特別|とくべつ|istimewa
地味|じみ|tidak mencolok
豊か|ゆたか|melimpah, kaya
新鮮|しんせん|segar
満足|まんぞく|puas
不思議|ふしぎ|aneh, ajaib
嫌|いや|tidak suka, enggan
暇|ひま|senggang
下手|へた|tidak pandai
自由|じゆう|bebas
健康|けんこう|sehat (badan)
正直|しょうじき|jujur
素直|すなお|patuh, tulus
丁寧|ていねい|sopan, teliti
熱心|ねっしん|tekun, bersemangat
十分|じゅうぶん|cukup
確か|たしか|pasti, jelas
大事|だいじ|penting
重要|じゅうよう|penting sekali
不安|ふあん|cemas
平和|へいわ|damai
平気|へいき|tenang, tidak apa-apa
気軽|きがる|santai, ringan
退屈|たいくつ|bosan
急|きゅう|mendadak`};
const W=[],N={};
for(const t in raw){const L=raw[t].trim().split('\n');N[t]=L.length;L.forEach((r,j)=>{const[a,b,c,g]=r.split('|');W.push({id:t+j,t,j,jp:a,kn:b||a,m:c,g:+g||0})})}
const R={う:'い|わ|って|った|え|お',つ:'ち|た|って|った|て|と',る:'り|ら|って|った|れ|ろ',む:'み|ま|んで|んだ|め|も',ぶ:'び|ば|んで|んだ|べ|ぼ',ぬ:'に|な|んで|んだ|ね|の',く:'き|か|いて|いた|け|こ',ぐ:'ぎ|が|いで|いだ|げ|ご',す:'し|さ|して|した|せ|そ'};
function F(w,k){
 const s=k?w.kn:w.jp,h=s.slice(0,-1);
 if(w.t=='i'){const b=s=='いい'?'よ':h;return['くない','かった','くなかった','くて','く','ければ'].map(x=>b+x)}
 if(w.t=='k')return['じゃない','だった','じゃなかった','で','に','な','なら'].map(x=>s+x);
 if(w.g==3){if(s.endsWith('する')){const b=s.slice(0,-2);return['します','して','しない','した','できる','しよう','すれば','したい','される','させる','しろ'].map(x=>b+x)}
  return k?['きます','きて','こない','きた','こられる','こよう','くれば','きたい','こられる','こさせる','こい']:['来ます','来て','来ない','来た','来られる','来よう','来れば','来たい','来られる','来させる','来い']}
 if(w.g==2)return['ます','て','ない','た','られる','よう','れば','たい','られる','させる','ろ'].map(x=>h+x);
 let[i,a,u,d,E,o]=R[s.slice(-1)].split('|');
 if(/(行く|^いく)$/.test(s)){u='って';d='った'}
 const r=[h+i+'ます',h+u,h+a+'ない',h+d,h+E+'る',h+o+'う',h+E+'ば',h+i+'たい',h+a+'れる',h+a+'せる',h+E];if(s=='ある')r[2]='ない';return r
}
function hint(w,f){const s=w.jp;
 if(w.t=='v'){if(w.g==3)return'Grup 3 tidak beraturan: する jadi し〜, 来る jadi き〜 atau こ〜';
  if(w.g==2)return'Grup 2: buang る, tambah '+['ます','て','ない','た','られる','よう','れば','たい','られる','させる','ろ'][f];
  if(s=='ある'&&f==2)return'Pengecualian: ある jadi ない';
  if(s=='行く'&&(f==1||f==3))return'Pengecualian: 行く jadi 行って / 行った';
  const[i,a,u,d,E,o]=R[s.slice(-1)].split('|');return'Grup 1: '+s.slice(-1)+' jadi '+[i+'ます',u,a+'ない',d,E+'る',o+'う',E+'ば',i+'たい',a+'れる',a+'せる',E][f]}
 if(w.t=='i')return s=='いい'?'Pengecualian: いい jadi よ〜':'Buang い, tambah '+['くない','かった','くなかった','くて','く','ければ'][f];
 return'Tambah '+['じゃない','だった','じゃなかった','で','に','な','なら'][f]+' setelah sifat-な'}
const K='kotoba6',IV=[0,.25,1,2,4];let S,Q=null,rs=0,ms='',V='',LS={t:'',r:1,m:1,o:{}};
try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!S||!S.c)S={s:Date.now(),k:0,c:{}};
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const $=document.getElementById('app'),sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const D0=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()};
const PD=()=>S.pd||6;
const day=()=>Math.min(PD(),Math.round((D0(Date.now())-D0(S.s))/864e5)+1);
const bx=w=>S.c[w.id]?S.c[w.id][0]:-1;
const unseen=()=>W.filter(w=>!S.c[w.id]).length;
function dl(){const k=D0(Date.now());if(!S.d||S.d.k!=k){S.d={k,u:unseen(),n:W.length};sv()}else if(S.d.n!=W.length){S.d.u+=W.length-(S.d.n||212);S.d.n=W.length;sv()}return S.d}
const tgt=()=>Math.ceil(dl().u/Math.max(1,PD()+1-day()));
const intro=()=>Math.max(0,dl().u-unseen());
const dueL=t=>W.filter(w=>S.c[w.id]&&S.c[w.id][1]<=Date.now()&&(!t||w.t==t));
const weakL=()=>W.filter(w=>S.c[w.id]&&(S.c[w.id][2]||0)>=2&&bx(w)<3).sort((a,b)=>S.c[b.id][2]-S.c[a.id][2]);
function tc(){const k=D0(Date.now());if(!S.st)S.st={d:0,n:0};if(S.st.d!=k){S.st.n=Math.round((k-S.st.d)/864e5)==1?S.st.n+1:1;S.st.d=k;sv()}}
const sk=()=>S.st&&Math.round((D0(Date.now())-S.st.d)/864e5)<2?S.st.n:0;
const newL=t=>W.filter(w=>!S.c[w.id]&&(!t||w.t==t));
const pl=()=>{const s=W.filter(w=>S.c[w.id]);return s.length>=12?s:W};
function cs(t,x){if(x==2)return sh(weakL().slice(0,25));const rv=sh(dueL(t)).sort((a,b)=>bx(a)-bx(b)),nw=sh(newL(t));return x?nw.slice(0,10):rv.concat(nw.slice(0,t?10:Math.max(0,tgt()-intro()))).slice(0,25)}
const mast=t=>W.filter(w=>(!t||w.t==t)&&bx(w)>=3).length;
const nb=(w,q)=>{const b=Math.max(bx(w),0);return q?q>1?Math.min(4,b+1):Math.max(b,1):0};
const lbl=b=>IV[b]?IV[b]<1?IV[b]*24+' jam':IV[b]+' hari':'sekarang';
function gr(w,q){const b=nb(w,q),c=S.c[w.id];S.c[w.id]=[b,Date.now()+IV[b]*864e5,(c&&c[2]||0)+(q?0:1)];sv()}
const tag=w=>TT[w.t]+(w.t=='v'?', grup '+w.g:'');
const cells=s=>`<span class="jp" lang="ja" style="--n:${[...s].length}">${[...s].map(c=>`<b>${c}</b>`).join('')}</span>`;
const hd=()=>`<div class="top"><button class="x" data-a="home" aria-label="Tutup sesi">✕</button><div class="pg"><i style="width:${Q.i/Q.l.length*100}%"></i></div><small>${Math.min(Q.i+1,Q.l.length)}/${Q.l.length}</small>${Q.m=='x'||Q.m=='f'?'<small id="tm" aria-hidden="true"></small>':''}</div>${Q.m=='f'&&Q.l[Q.i]?`<p class="mu" style="margin:-4px 0 12px">${SEC[Q.l[Q.i].sec]}</p>`:''}`;
const map=()=>`<div class="map" role="img" aria-label="Peta hafalan: ${mast()} dari ${W.length} kata hafal">${W.map(w=>`<i class="${bx(w)>=3?'h':bx(w)>=0?'l':'o'}"></i>`).join('')}</div><div class="lg"><span><i class="o"></i>Belum</span><span><i class="l"></i>Dipelajari</span><span><i class="h"></i>Hafal</span></div>`;
const ref=()=>`<details class="box"><summary>Rumus perubahan kata</summary><div class="tw"><table lang="ja"><tr><th>Grup 1</th><th>ます</th><th>て</th><th>ない</th><th>た</th><th>可能</th><th>意向</th><th>ば</th></tr>${Object.entries(R).map(([e,v])=>{const[i,a,u,d,E,o]=v.split('|');return`<tr><td>${e}</td><td>${i}ます</td><td>${u}</td><td>${a}ない</td><td>${d}</td><td>${E}る</td><td>${o}う</td><td>${E}ば</td></tr>`}).join('')}</table></div><p class="mu">Khusus: 行く jadi 行って / 行った, ある jadi ない. Grup 2: buang る, lalu tambah ます / て / ない / た / られる (potensial) / よう (ajakan) / れば (jika) / たい (ingin). Grup 3: する jadi し〜, 来る jadi き〜 atau こ〜. Sifat-い: buang い, lalu tambah くない / かった / くて (いい jadi よ〜). Sifat-な: tambah じゃない / だった / で. Pasif: Grup 1 う→あ+れる, Grup 2 +られる. Kausatif: Grup 1 う→あ+せる, Grup 2 +させる. Perintah: Grup 1 う→え, Grup 2 +ろ.</p></details>`;
function home(){
 const d=day(),T=tgt(),Iv=Math.min(intro(),T),rv=dueL().length,rem=Math.max(0,T-intro()),n=Math.min(25,rv+rem),wk=weakL().length,mm=ms;ms='';
 return`<h1>Kotoba Sprint</h1><p class="sub">Hafalkan ${W.length} kata (Irodori 初級1 dan N3) dalam ${PD()} hari.</p>${mm?`<div class="box fb" role="status">${mm}</div>`:''}
<section class="box plan">${PD()==6?`<div class="st" role="img" aria-label="Hari ${d} dari 6">${'一二三四五六'.split('').map((c,i)=>`<span class="${i+1<d?'ed':i+1==d?'on':''}">${c}</span>`).join('')}</div>`:''}<b>Hari ${d} dari ${PD()}</b><p class="mu">${T?`Target hari ini: ${T} kata baru, ${Iv} selesai. ${rv} kartu menunggu diulang.`:`Semua kata sudah dipelajari. ${rv} kartu menunggu diulang.`}</p><div class="bar"><i style="width:${T?Iv/T*100:100}%"></i></div><p class="mu" style="margin-top:8px">${sk()?'Beruntun '+sk()+' hari belajar':'Belajar hari ini untuk memulai rangkaian hari'}</p><button class="cta" data-a="study"${n?'':' disabled'}>${n?'Mulai sesi, '+n+' kartu':'Target hari ini tercapai'}</button>${!n&&unseen()?`<button class="lk" data-a="study" data-f="1">Pelajari 10 kata baru lagi</button>`:''}<p class="mu" style="margin-top:14px">Lama rencana</p><div class="ch" style="margin-top:6px">${[6,10,14,21].map(n=>`<button class="box${PD()==n?' on':''}" data-a="pd" data-n="${n}" aria-pressed="${PD()==n}">${n} hari</button>`).join('')}</div></section>${wk?`<button class="box tile" data-a="study" data-f="2" style="width:100%;margin-top:10px"><b>Kata lemah: ${wk} kata</b><small>kata yang sering lupa, latih sekarang</small></button>`:''}
<h2>Peta hafalan</h2>${map()}
<h2>Latihan</h2><div class="g2"><button class="box tile" data-a="quiz"><b>Kuis arti</b><small>10 soal pilihan ganda</small></button><button class="box tile" data-a="conj"><b>Perubahan kata</b><small>semua bentuk, campur</small></button><button class="box tile" data-a="read"><b>Baca kanji</b><small>pilih cara baca</small></button><button class="box tile" data-a="kanji"><b>Arti kanji</b><small>satu huruf kanji</small></button><button class="box tile" data-a="part"><b>Partikel</b><small>isi bagian kosong</small></button><button class="box tile" data-a="sent"><b>Isi kalimat</b><small>pilih kata yang tepat</small></button><button class="box tile" data-a="build"><b>Susun kalimat</b><small>urutkan potongan kata</small></button><button class="box tile" data-a="clause"><b>Anak kalimat</b><small>gabungkan dua kalimat</small></button><button class="box tile" data-a="ungkap"><b>Ungkapan</b><small>pilih ucapan yang pas</small></button><button class="box tile" data-a="listen"><b>Baca dan simak</b><small>teks pendek ala JFT</small></button></div><button class="box tile" data-a="exam" style="width:100%;margin-top:10px"><b>Ujian akhir</b><small>20 soal campuran, 10 menit</small></button><button class="box tile" data-a="jft" style="width:100%;margin-top:10px"><b>Simulasi JFT</b><small>26 soal, 4 bagian, 22 menit, skor 0 sampai 250</small></button><button class="box tile" data-a="list" style="width:100%;margin-top:10px"><b>Daftar kata</b><small>tutup bacaan dan arti</small></button>
<h2>Bentuk kata kerja</h2><div class="ch">${LB.v.map((l,i)=>`<button class="box" data-a="conj" data-f="${i}" lang="ja">${l.split(' ')[0]}</button>`).join('')}</div>
<h2>Belajar per kategori</h2>${Object.keys(TT).map(t=>`<button class="box cat" data-a="study" data-t="${t}"><span class="r"><b>${TT[t]}</b><small>${mast(t)} hafal dari ${N[t]}</small></span><span class="bar"><i style="width:${mast(t)/N[t]*100}%"></i></span></button>`).join('')}
<h2>Contekan</h2>${ref()}
<button class="lk mu" data-a="reset">${rs?'Ketuk lagi untuk menghapus semua progres':'Reset progres'}</button>`}
function cardV(){
 const w=Q.l[Q.i],fm=w.t!='n'?F(w):0,kf=fm?F(w,1):0,f=Q.f;
 const back=f?`${w.kn!=w.jp?`<span class="kn" lang="ja">${w.kn}</span>`:''}<span class="mm">${w.m}</span>${kz(w)}${fm?`<span class="fs" lang="ja">${vf(w).map(i=>{const x=fm[i];return`<span><small>${LB[w.t][i]}</small>${x}${kf[i]!=x?`<small>${kf[i]}</small>`:''}</span>`}).join('')}</span>`:''}`:`<span class="mu">Ketuk kartu untuk melihat arti</span>`;
 return hd()+`<div class="cw"><button class="box fl" data-a="flip" aria-label="Balik kartu"><span class="tg">${tag(w)}</span>${cells(w.jp)}${back}</button><button class="sp" data-a="say" aria-label="Dengarkan pengucapan">🔊</button></div>`+(f?`<div class="ans">${[0,1,2].map(q=>`<button class="a${q}" data-a="g" data-q="${q}">${['Lupa','Ragu','Ingat'][q]}<small>${lbl(nb(w,q))}</small></button>`).join('')}</div>`:'')}
function quizV(){
 const q=Q.l[Q.i],w=q.w,a=Q.sel!=null,j=q.j,L=j?F(w):0,K2=j?F(w,1):0;if(q.p)return parV(q,a);if(q.kj)return kjV(q,a);if(q.sn)return snV(q,a);if(q.b)return bV(q,a);if(q.ac)return acV(q,a);if(q.d)return dV(q,a);if(q.ex)return exV(q,a);
 const head=j?`<span class="tg">${tag(w)}</span>${cells(w.jp)}<p>${w.kn!=w.jp?w.kn+', ':''}${w.m}</p><span class="lb">Ubah ke ${LB[w.t][q.f]}</span>`:q.r?`<span class="tg">${tag(w)}</span><p class="mm" style="color:var(--tx)">${w.m}</p><p>Pilih kata Jepangnya</p>`:`<span class="tg">${tag(w)}</span>${cells(w.jp)}<p>${q.k?'Pilih cara bacanya':'Pilih artinya'}</p>`;
 const ops=q.o.map((x,i)=>{const ok=j?x==q.f:x==w,c=a?ok?' ok':Q.sel==i?' no':'':'';
  const t=j?L[x]+(K2[x]!=L[x]?`<small>${K2[x]}</small>`:''):q.k?x.kn:q.r?x.jp+(x.kn!=x.jp?`<small>${x.kn}</small>`:''):x.m;
  return`<button class="box op${c}" data-a="pick" data-k="${i}"${j||q.r||q.k?' lang="ja"':''}>${t}</button>`}).join('');
 const fb=a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> ${j?`${L[q.f]}${K2[q.f]!=L[q.f]?'（'+K2[q.f]+'）':''}. ${hint(w,q.f)}.`:`${w.jp}${w.kn!=w.jp?'（'+w.kn+'）':''} berarti ${w.m}, ${tag(w).toLowerCase()}.`}</div><button class="cta" data-a="next">${Q.i+1<Q.l.length?'Lanjut':'Lihat hasil'}</button>`:'';
 return hd()+`<div class="box q">${head}</div>${ops}${fb}`}
function fin(){const T=Q.m=='x'||Q.m=='f'?Q.l.filter(x=>!x.rp).length:Q.n,p=T?Math.round(Q.ok/T*100):0,c=Q.m=='c';
 return`<div class="box fin">${Q.m=='f'?jr(T):''}<h1>${p}%</h1><p>${Q.ok} dari ${T} ${c?'kartu kamu ingat':'jawaban benar'}.</p>${c?`<p class="mu">Target kata baru hari ini: ${Math.min(intro(),tgt())} dari ${tgt()}.</p>`:''}<p class="mu">${p>=80?'Hasil kuat. Lanjutkan ke sesi berikutnya.':'Ulangi sesi untuk menguatkan hafalan.'}</p></div><button class="cta" data-a="again">Ulangi sesi</button><button class="box ghost" data-a="home">Kembali ke beranda</button>${Q.m=='f'?jw():''}`}
const vf=w=>w.t=='n'?[]:w.t=='v'?w.jp=='ある'?[0,1,2,3,6]:[...Array(11).keys()]:w.t=='i'?[0,1,2,3,4,5]:[0,1,2,3,4,5,6];
function cq(w,ff){const L=F(w),vs=vf(w),f=vs.includes(ff)?ff:vs[Math.floor(Math.random()*vs.length)],ds=sh(vs.filter(x=>L[x]!=L[f])).filter((x,i,a)=>a.findIndex(y=>L[y]==L[x])==i).slice(0,3);return{w,j:1,f,o:sh([f,...ds])}}
const PT=`友だち＿バドミントンをします。|と|で,を,に|bersama siapa melakukan sesuatu
市の体育館＿します。|で|に,を,と|tempat berlangsungnya kegiatan
音楽＿聞くのが好きです。|を|が,に,で|objek langsung kata kerja 聞く
暑いの＿大好きです。|が|を,に,で|objek rasa suka (好き) memakai が
日本＿来て、1年になります。|に|を,で,が|tujuan kedatangan (来る)
この道＿まっすぐ行って、右に曲がってください。|を|に,で,が|jalur yang dilewati
6時半＿駅の改札で会いましょう。|に|で,を,が|titik waktu tertentu
友だち＿誕生日にプレゼントをもらいました。|に|を,で,と|pemberi pada もらう (dari siapa)
これは、兄＿くれたお守りです。|が|を,に,と|subjek di anak kalimat (siapa yang memberi)
ここ＿ちょっと遠いけど、バスがあります。|から|を,に,で|titik awal (dari mana)
雨＿降っています。|が|を,に,で|subjek fenomena alam
のど＿痛いんです。|が|を,に,で|subjek keluhan tubuh
薬＿飲んで、よく寝てください。|を|が,に,で|objek kata kerja 飲む
プロレスを見＿行きませんか？|に|を,で,と|tujuan pergi (V-stem + に行く)
事故＿電車が止まりました。|で|を,に,と|penyebab atau alasan
アニメ＿日本語を勉強しました。|で|を,に,と|cara atau sarana
日本語は文字＿難しいです。|が|を,に,で|bagian yang dijelaskan (N1は N2が)
バス停＿どこですか？|は|を,に,で|penanda topik
毎週、夕方＿バドミントンをして、みんなでご飯を食べます。|まで|を,と,で|batas waktu (sampai)
日本語＿勉強が大変です。|の|を,に,で|menghubungkan dua kata benda
趣味は映画です。私＿です。|も|が,を,で|juga
私＿日本語の先生です。|は|を,に,で|penanda topik (tema kalimat)
毎日、電車＿会社に行きます。|で|を,に,と|alat transportasi memakai で
土曜日＿友だちと映画を見ました。|に|で,を,が|titik waktu hari dalam seminggu memakai に
この本は日本語＿書いてあります。|で|を,と,が|bahasa atau alat yang dipakai memakai で
私は大学＿勉強しています。|で|を,と,の|tempat berlangsungnya kegiatan
ここ＿駅まで10分です。|から|を,に,で|titik awal (dari sini)
パン＿牛乳を買いました。|と|が,に,で|menggabungkan dua benda (roti dan susu)
友だち＿手紙を書きました。|に|を,で,から|penerima tindakan (menulis kepada teman)`.trim().split('\n');
const pq=r=>{const[s,a,d,e]=r.split('|');return{p:1,s,a,e,o:sh([a,...d.split(',')])}};
const rd=w=>{const c=W.filter(x=>x.kn!=x.jp&&x.kn!=w.kn),n=sh(c.filter(x=>Math.abs(x.kn.length-w.kn.length)<2)).concat(sh(c)).filter((x,i,a)=>a.findIndex(y=>y.kn==x.kn)==i).slice(0,3);return{w,k:1,o:sh([w,...n])}};
const KJ={};`行:pergi;来:datang;食:makan;見:melihat;飲:minum;読:membaca;書:menulis;聞:mendengar;話:berbicara;買:membeli;会:bertemu;待:menunggu;帰:pulang;働:bekerja;遊:bermain;泳:berenang;死:mati;寝:tidur;起:bangun;教:mengajar;覚:mengingat;忘:lupa;始:memulai;終:selesai;使:menggunakan;作:membuat;歩:berjalan;走:berlari;開:membuka;休:istirahat;出:keluar;入:masuk;知:tahu;思:mengira;勉:giat;強:kuat;手:tangan;伝:menyampaikan;頼:meminta;着:tiba, memakai;遅:terlambat;持:membawa;言:berkata;貸:meminjamkan;探:mencari;払:membayar;決:memutuskan;考:memikirkan;歌:bernyanyi;売:menjual;置:meletakkan;押:menekan;呼:memanggil;座:duduk;立:berdiri;増:bertambah;切:memotong;泊:menginap;調:memeriksa;発:berangkat;準:persiapan;備:bersiap;困:kesulitan;逃:melarikan diri;捨:membuang;続:melanjutkan;暮:hidup;助:menolong;結:mengikat;婚:pernikahan;卒:lulus;業:usaha;撮:memotret;曲:berbelok;渡:menyeberang;送:mengantar;急:bergegas;降:turun;仕:melayani;事:urusan;社:perusahaan;学:belajar;校:sekolah;生:hidup, lahir;先:lebih dulu;友:teman;家:rumah;族:kerabat;趣:minat;味:rasa;料:bahan;理:aturan;音:bunyi;楽:musik, senang;映:memutar;画:gambar;写:menyalin;真:sejati;天:langit;気:semangat;季:musim;節:ruas, musim;駅:stasiun;町:kota;道:jalan;病:sakit;院:lembaga;薬:obat;熱:panas, demam;金:uang;時:waktu;間:antara;電:listrik;車:kendaraan;店:toko;日:hari;本:buku, asal;語:bahasa;質:mutu;問:bertanya;練:melatih;習:berlatih;辞:kata;土:tanah;産:hasil;誕:kelahiran;物:benda;野:ladang;菜:sayur;体:badan;頭:kepala;予:sebelumnya;約:janji;銀:perak;郵:pos;便:praktis;利:manfaat;局:kantor;信:percaya;号:nomor;橋:jembatan;旅:perjalanan;議:rapat;主:utama;任:tugas;活:hidup;身:tubuh;自:diri;然:alam;川:sungai;島:pulau;森:hutan;観:memandang;光:cahaya;客:tamu;髪:rambut;帽:topi;子:anak;恋:cinta;人:orang;世:dunia;界:batas;由:sebab;値:harga;段:tingkat;景:pemandangan;色:warna;台:landasan;風:angin;地:bumi;震:getaran;将:akan;夢:mimpi;経:melewati;験:pengalaman;題:judul;財:harta;布:kain;図:gambar, peta;館:gedung;球:bola;暑:panas (cuaca);寒:dingin (cuaca);忙:sibuk;安:murah, aman;高:tinggi, mahal;遠:jauh;多:banyak;少:sedikit;長:panjang;短:pendek;新:baru;難:sulit;痛:sakit;眠:kantuk;辛:pedas;甘:manis;暖:hangat;冷:dingin (benda);若:muda;白:putih;黒:hitam;美:indah;涼:sejuk;可:boleh;愛:cinta;面:wajah;優:lembut;厳:tegas;怖:takut;明:terang;赤:merah;青:biru;軽:ringan;重:berat;危:bahaya;広:luas;賑:ramai;元:asal;好:suka;静:tenang;上:atas;有:ada;名:nama;親:orang tua;大:besar;変:berubah, aneh;簡:sederhana;単:tunggal;苦:pahit, sulit;得:untung;意:maksud;不:tidak;丈:panjang;夫:suami;必:pasti;要:perlu;無:tiada;幸:bahagia;目:mata;心:hati;配:mengatur;残:sisa;念:pikiran;派:aliran;複:ganda;雑:campur;全:seluruh;通:melintas;慣:terbiasa;疲:lelah;止:berhenti;連:menghubungkan;絡:mengaitkan;登:mendaki;違:berbeda;説:menjelaskan;参:ikut serta;加:menambah;焼:membakar;動:bergerak;戻:kembali;洗:mencuci;選:memilih;混:bercampur;取:mengambil;消:memadamkan;閉:menutup;届:sampai;運:membawa, nasib;転:berputar;貯:menabung;落:jatuh;失:kehilangan;敗:kalah;合:cocok;格:standar;国:negara;避:menghindar;父:ayah;母:ibu;兄:kakak laki-laki;姉:kakak perempuan;弟:adik laki-laki;妹:adik perempuan;妻:istri;両:kedua;顔:muka;耳:telinga;鼻:hidung;口:mulut;歯:gigi;首:leher;肩:bahu;腰:pinggang;腹:perut;医:kedokteran;者:orang;症:gejala;状:keadaan;春:musim semi;夏:musim panas;秋:musim gugur;冬:musim dingin;雨:hujan;雪:salju;花:bunga;果:buah;肉:daging;魚:ikan;卵:telur;海:laut;山:gunung;犬:anjing;猫:kucing;漢:Tiongkok;字:huruf;文:kalimat;法:cara, hukum;科:mata pelajaran;工:kerajinan;場:tempat;符:tanda;温:suam;泉:mata air;環:lingkaran;境:batas;寂:sepi;嬉:gembira;欲:ingin;薄:tipis;濃:pekat;固:keras;臭:bau;詳:rinci;悪:buruk;古:lama;暗:gelap;酸:asam;特:khusus;別:lain;豊:kaya;鮮:segar;満:penuh;足:kaki, cukup;嫌:tidak suka;暇:waktu luang;下:bawah;健:sehat;康:tenteram;減:berkurang;集:mengumpulkan;受:menerima;断:menolak;束:ikatan;計:mengukur;申:menyatakan;込:memasukkan;確:pasti;認:mengakui;注:menuangkan, perhatian;談:berbincang;紹:memperkenalkan;介:perantara;案:rencana;内:dalam;用:memakai;協:bekerja sama;力:tenaga;修:memperbaiki;慌:panik;治:sembuh;直:lurus, membetulkan;育:membesarkan;迎:menyambut;勝:menang;負:kalah;席:tempat duduk;刻:mengukir, waktu;借:meminjam;乗:naik;規:aturan;則:kaidah;的:sasaran;原:asal;因:sebab;方:cara, arah;況:keadaan;容:isi;情:perasaan;報:kabar;定:menetapkan;返:mengembalikan;相:saling;都:kota besar;機:kesempatan, mesin;関:berkaitan;係:hubungan;済:selesai;化:berubah;歴:riwayat;史:sejarah;技:keterampilan;術:cara, seni;故:sebab, lama;責:tanggung jawab;給:memberi;契:berjanji;資:bahan;締:mengikat;試:mencoba;成:menjadi;績:prestasi;浅:dangkal;深:dalam;狭:sempit;太:tebal, besar;細:halus, kurus;汚:kotor;正:benar;激:sengit;珍:langka;恥:malu;懐:rindu;柔:lembut;倒:roboh;素:dasar;丁:teliti;寧:sopan;十:sepuluh;分:bagian, paham;平:rata, tenang;和:damai;退:mundur;屈:membungkuk`.split(';').forEach(s=>KJ[s[0]]=s.slice(2));
const kz=w=>{const k=[...new Set([...w.jp].filter(c=>KJ[c]))];return k.length?`<span class="kz">${k.map(c=>`<span><b lang="ja">${c}</b> ${KJ[c]}</span>`).join('')}</span>`:''};
function kjV(q,a){const x=W.find(w=>w.jp.includes(q.c));
 return hd()+`<div class="box q"><span class="tg">Kanji</span>${cells(q.c)}<p>Pilih artinya</p></div>${q.o.map((o,i)=>`<button class="box op${a?o==q.a?' ok':Q.sel==i?' no':'':''}" data-a="pick" data-k="${i}">${o}</button>`).join('')}${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> ${q.c} berarti ${q.a}. Contoh: ${x.jp}（${x.kn}）, ${x.m}.</div><button class="cta" data-a="next">${Q.i+1<Q.l.length?'Lanjut':'Lihat hasil'}</button>`:''}`}
const CL=`毎朝、6時に＿＿、朝ご飯を食べます。|起きて|洗って,泳いで,死んで|Setiap pagi saya bangun jam 6, lalu sarapan.
橋を＿＿、すぐ右に曲がってください。|渡って|待って,歌って,洗って|Seberangi jembatan, lalu langsung belok kanan.
財布を忘れたので、家に＿＿。|帰ります|始めます,泳ぎます,歌います|Karena dompet tertinggal, saya pulang ke rumah.
熱があるので、薬を＿＿、寝てください。|飲んで|売って,歌って,洗って|Karena demam, minum obat lalu tidurlah.
この漢字の読み方を＿＿ください。|教えて|急いで,降って,泳いで|Tolong ajari saya cara membaca kanji ini.
電車が事故で＿＿、会社に遅れました。|止まって|止めて,開けて,出して|Kereta berhenti karena kecelakaan, jadi saya terlambat ke kantor.
私は毎日、日本語を＿＿います。|勉強して|買って,売って,洗って|Saya belajar bahasa Jepang setiap hari.
昨日は雨が＿＿。|降りました|歌いました,走りました,洗いました|Kemarin hujan turun.
夏は＿＿です。|暑い|寒い,痛い,眠い|Musim panas itu panas.
冬は＿＿、雪が降ります。|寒くて|暑くて,甘くて,辛くて|Musim dingin itu dingin dan salju turun.
このカレーは＿＿ありません。|辛く|辛い,辛くて,辛かった|Kari ini tidak pedas.
ここは静か＿＿、住みやすいです。|で|に,な,く|Tempat ini tenang dan nyaman ditinggali.
昨日、友だちと映画を＿＿。|見ました|歌いました,洗いました,届きました|Kemarin saya menonton film bersama teman.
ホテルを＿＿ください。|予約して|泳いで,消して,降って|Tolong pesan hotelnya.
国から家族が＿＿。|来ます|洗います,開けます,貸します|Keluarga datang dari negara asal.
図書館で日本語を＿＿。|勉強します|泳ぎます,洗います,降ります|Saya belajar bahasa Jepang di perpustakaan.
頭が痛いので、＿＿に行きます。|病院|川,森,雪|Karena kepala sakit, saya pergi ke rumah sakit.
のどが痛いので、＿＿を飲みます。|薬|肉,魚,犬|Karena tenggorokan sakit, saya minum obat.
切符を買うとき、＿＿を使います。|お金|山,海,雪|Saat membeli tiket, saya memakai uang.
＿＿で電車を待ちます。|駅|病院,川,森|Saya menunggu kereta di stasiun.
日本の＿＿は、春、夏、秋、冬があります。|季節|辞書,財布,夢|Jepang punya empat musim: semi, panas, gugur, dingin.
毎日、会社まで電車で＿＿。|通います|泳ぎます,洗います,降ります|Setiap hari saya pulang pergi ke kantor naik kereta.
日本の生活にもう＿＿ましたか。|慣れ|洗い,泳ぎ,歌い|Apakah Anda sudah terbiasa dengan kehidupan di Jepang?
仕事が忙しくて、とても＿＿。|疲れました|歌いました,開けました,泳ぎました|Pekerjaan sibuk, jadi saya sangat lelah.
雨が降っているので、家で＿＿。|休みます|泳ぎます,登ります,出かけます|Karena hujan turun, saya beristirahat di rumah.
毎週日曜日は、家族と＿＿。|出かけます|消します,閉まります,届きます|Setiap hari Minggu saya pergi keluar bersama keluarga.
電気を＿＿、寝てください。|消して|開けて,洗って,選んで|Matikan lampu, lalu tidurlah.
この店はいつも＿＿います。|混んで|洗って,歌って,泳いで|Toko ini selalu ramai.
これは私が作った料理です。どうぞ＿＿ください。|食べて|降って,泳いで,歌って|Ini masakan buatan saya. Silakan dimakan.
ドアが＿＿ので、入れません。|閉まっている|開けている,洗っている,選んでいる|Karena pintunya tertutup, saya tidak bisa masuk.
会議が3時に＿＿。|始まります|始めます,消します,選びます|Rapat dimulai jam 3.`.trim().split('\n');
const sq=r=>{const[s,a,d,e]=r.split('|');return{sn:1,s,a,e,o:sh([a,...d.split(',')])}};
function snV(q,a){const f=q.s.replace(/＿+/,a?`<u class="bl w ok">${q.a}</u>`:'<u class="bl w"></u>');
 return hd()+`<div class="box q"><span class="tg">Isi kalimat</span><p class="mm par" lang="ja">${f}</p><p>Pilih kata yang tepat</p></div>${q.o.map((x,i)=>`<button class="box op${a?x==q.a?' ok':Q.sel==i?' no':'':''}" data-a="pick" data-k="${i}" lang="ja">${x}</button>`).join('')}${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> ${q.s.replace(/＿+/,'<b>'+q.a+'</b>')} ${q.e}</div><button class="cta" data-a="next">${Q.i+1<Q.l.length?'Lanjut':'Lihat hasil'}</button>`:''}`}
const SB=`私は/毎日/日本語を/勉強しています。|Saya belajar bahasa Jepang setiap hari.
趣味は/映画を/見ることです。|Hobi saya menonton film.
冬は/とても/寒くなります。|Musim dingin menjadi sangat dingin.
明日は/晴れるでしょう。|Besok mungkin cerah.
この町は/にぎやかで/便利です。|Kota ini ramai dan praktis.
この道を/まっすぐ行って/右に/曲がってください。|Lurus di jalan ini lalu belok kanan.
事故で/電車が/止まりました。|Kereta berhenti karena kecelakaan.
野球を/したことが/ありますか。|Pernahkah Anda bermain bisbol?
肉と野菜は/私が/買って行きます。|Daging dan sayur saya yang membeli dan membawanya.
熱が/あって/のどが/痛いんです。|Saya demam dan tenggorokan sakit.
夜は/早く/寝るように/しています。|Saya berusaha tidur lebih awal pada malam hari.
アニメで/日本語を/勉強しました。|Saya belajar bahasa Jepang lewat anime.
薬を/飲んで/よく/寝てください。|Minumlah obat lalu tidur yang cukup.
日本語は/文字が/難しいです。|Dalam bahasa Jepang, hurufnya sulit.
これは/兄が/くれた/お守りです。|Ini azimat pemberian kakak laki-laki saya.
明日の午後/早退しても/いいでしょうか。|Bolehkah besok siang saya pulang lebih awal?
週に/一回/日本語を/勉強しています。|Saya belajar bahasa Jepang seminggu sekali.
日本語の/勉強は/楽しいです。|Belajar bahasa Jepang menyenangkan.
私の/趣味は/写真を/撮ることです。|Hobi saya mengambil foto.
昨日は/すごい/雨でした。|Kemarin hujannya deras sekali.
駅の/近くに/銀行が/あります。|Ada bank di dekat stasiun.
友だちに/誕生日の/プレゼントを/あげました。|Saya memberi teman hadiah ulang tahun.
食事の/前に/手を/洗います。|Saya mencuci tangan sebelum makan.
毎朝/ジョギングを/するように/しています。|Saya berusaha jogging setiap pagi.`.trim().split('\n'),AC=`これは薬です。|この薬はせきを抑えます。|これは、せきを抑える薬です。|これは、せきを抑えます薬です。,これは、せきが抑える薬です。,これは、せきを抑えた薬です。|Kalimat penjelas ditaruh di depan kata benda dengan bentuk biasa (kamus) untuk fungsi yang berlaku umum.
これは飾りです。|私はこの飾りをネパールから持って来ました。|これは、ネパールから持って来た飾りです。|これは、ネパールから持って来ました飾りです。,これは、ネパールから持って来る飾りです。,これは、ネパールを持って来た飾りです。|Tindakan yang sudah terjadi memakai bentuk タ biasa di depan kata benda.
これはお守りです。|兄がこのお守りをくれました。|これは、兄がくれたお守りです。|これは、兄がくれましたお守りです。,これは、兄にくれたお守りです。,これは、兄はくれたお守りです。|Subjek di dalam anak kalimat memakai が, dan verbanya bentuk タ biasa.
これはマグカップです。|友だちがこのマグカップをくれました。|これは、友だちがくれたマグカップです。|これは、友だちがくれますマグカップです。,これは、友だちをくれたマグカップです。,これは、友だちがくれるマグカップです。|Pemberi ditandai が, dan hadiah yang sudah diterima memakai bentuk タ.
薬です。|この薬は熱を下げます。|熱を下げる薬です。|熱を下げます薬です。,熱が下げる薬です。,熱を下げた薬です。|Objek 熱 memakai を, dan verbanya bentuk kamus.
これは調味料です。|この調味料はタイ料理に使います。|これは、タイ料理に使う調味料です。|これは、タイ料理に使います調味料です。,これは、タイ料理を使う調味料です。,これは、タイ料理に使った調味料です。|Fungsi yang berlaku umum memakai bentuk kamus, dan に menandai tujuan pemakaian.
これは本です。|私は昨日この本を買いました。|これは、私が昨日買った本です。|これは、私が昨日買いました本です。,これは、私が昨日買う本です。,これは、私は昨日買った本です。|Subjek di dalam anak kalimat memakai が, dan kejadian kemarin memakai bentuk タ.
これは映画です。|昨日この映画を見ました。|これは、昨日見た映画です。|これは、昨日見ました映画です。,これは、昨日見る映画です。,これは、昨日を見た映画です。|Waktu lampau memakai bentuk タ biasa sebelum kata benda.
これは薬です。|医者がこの薬を出しました。|これは、医者が出した薬です。|これは、医者が出します薬です。,これは、医者を出した薬です。,これは、医者が出す薬でした。|Subjek di dalam anak kalimat memakai が, dan tindakan yang sudah terjadi memakai bentuk タ.
あれは店です。|友だちがあの店で働いています。|あれは、友だちが働いている店です。|あれは、友だちが働いています店です。,あれは、友だちを働いている店です。,あれは、友だちが働いて店です。|Kegiatan yang sedang berlangsung memakai bentuk ている biasa sebelum kata benda.
これは写真です。|私はこの写真を京都で撮りました。|これは、私が京都で撮った写真です。|これは、私が京都で撮ります写真です。,これは、私が京都を撮った写真です。,これは、私は京都で撮った写真です。|Tindakan lampau memakai bentuk タ, dan subjek di anak kalimat memakai が.
友だちです。|その友だちは英語を教えます。|英語を教える友だちです。|英語を教えます友だちです。,英語が教える友だちです。,英語を教えた友だちです。|Kegiatan yang berlaku umum memakai bentuk kamus sebelum kata benda.`.trim().split('\n'),RD=`明日は台風が来ます。電車は止まります。会社は午後1時から始まります。|Besok kantor mulai jam berapa?|午後1時|午前10時,午後3時,休み|Besok topan datang dan kereta berhenti. Kantor mulai jam 1 siang.
燃えるごみは月曜日と木曜日です。びんは水曜日です。|Hari apa botol dibuang?|水曜日|月曜日,木曜日,金曜日|Sampah yang bisa dibakar hari Senin dan Kamis. Botol hari Rabu.
日本語教室は毎週火曜日の夜7時から8時半までです。費用はただです。|Berapa biaya kelas bahasa Jepang?|ただ|500円,800円,1000円|Kelas bahasa Jepang setiap Selasa malam jam 7 sampai 8.30. Biayanya gratis.
昨日の夜から、熱があります。のども痛いです。|Sejak kapan demamnya?|昨日の夜から|今朝から,おとといから,1週間前から|Sejak tadi malam demam, tenggorokan juga sakit.
明日は1日、雨です。風も強くなります。暖かい服で出かけてください。|Apa saran untuk besok?|暖かい服を着る|うすい服を着る,外に出ない,プールに行く|Besok hujan seharian dan angin menguat. Pakailah baju hangat.
ごめんなさい。電車が止まって、30分遅れます。先に始めてください。|Apa yang diminta penulis pesan?|先に始める|待つ,帰る,電話する|Maaf. Kereta berhenti, saya terlambat 30 menit. Mulailah lebih dulu.
日本語教室のお知らせ。毎週水曜日の夜7時から8時半です。場所は本町公民館です。持ち物は教科書とノートです。|Apa yang harus dibawa ke kelas?|教科書とノート|お金とペン,辞書とお弁当,何もいらない|Kelas bahasa Jepang tiap Rabu malam jam 7 sampai 8.30 di balai Honmachi. Bawa buku pelajaran dan buku tulis.
お休みのお知らせ。来週の月曜日は、お店を休みます。火曜日から、いつもどおり開けます。|Kapan toko buka kembali?|火曜日|月曜日,水曜日,日曜日|Toko tutup Senin depan dan buka seperti biasa mulai Selasa.
ガス点検のお知らせ。明日の午前中、ガス会社の人が来ます。家にいてください。|Apa yang harus dilakukan besok pagi?|家にいる|会社に行く,買い物に行く,旅行に行く|Besok pagi petugas gas datang. Tolong tetap di rumah.
フリーマーケットのお知らせ。5月10日の日曜日、公園で行います。雨のときは、体育館でやります。|Jika hujan, di mana acara diadakan?|体育館|公園,駅,学校|Flea market hari Minggu 10 Mei di taman. Jika hujan, di gedung olahraga.
明日の天気です。朝は晴れです。午後は雨になるでしょう。かさを持って出かけてください。|Apa yang perlu dibawa besok?|かさ|ぼうし,サングラス,スキー板|Besok pagi cerah, siang hujan. Bawalah payung.
お願いです。ここでたばこを吸わないでください。吸いたい人は、外に出てください。|Apa larangan di tempat ini?|たばこを吸うこと|写真を撮ること,飲み物を飲むこと,電話をすること|Mohon jangan merokok di sini. Yang ingin merokok silakan keluar.`.trim().split('\n');
const bq=r=>{const[c,e]=r.split('|'),ch=c.split('/');return{b:1,ch,e,o:sh(ch),cur:[]}};
const aq=r=>{const[s,t,a,d,e]=r.split('|');return{ac:1,s,t,a,e,o:sh([a,...d.split(',')])}};
const dq=r=>{const[x,qs,a,d,e]=r.split('|');return{d:1,x,qs,a,e,o:sh([a,...d.split(',')])}};
const ob=(q,a)=>q.o.map((x,i)=>`<button class="box op${a?x==q.a?' ok':Q.sel==i?' no':'':''}" data-a="pick" data-k="${i}" lang="ja">${x}</button>`).join('');
const nx=a=>a?`<button class="cta" data-a="next">${Q.i+1<Q.l.length?'Lanjut':'Lihat hasil'}</button>`:'';
function bV(q,a){const u=q.cur.map(i=>q.o[i]),done=u.length==q.o.length;
 return hd()+`<div class="box q"><span class="tg">Susun kalimat</span><p class="mm">${q.e}</p><p>Ketuk potongan kata sesuai urutan</p></div><div class="sl" aria-live="polite">${q.cur.map(i=>`<button class="chip" data-a="un" data-i="${i}" lang="ja"${a?' disabled':''}>${q.o[i]}</button>`).join('')||'<span class="mu">Jawabanmu muncul di sini</span>'}</div><div class="pool">${q.o.map((x,i)=>q.cur.includes(i)?`<span class="chip off" lang="ja">${x}</span>`:`<button class="chip" data-a="tk" data-i="${i}" lang="ja"${a?' disabled':''}>${x}</button>`).join('')}</div>${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> <span lang="ja">${q.ch.join('')}</span> ${q.e} Urutan lain bisa benar, ini urutan standar buku.</div>${nx(1)}`:done?`<button class="cta" data-a="ck">Periksa</button>`:''}`}
function acV(q,a){return hd()+`<div class="box q"><span class="tg">Anak kalimat</span><p class="mm par" lang="ja" style="font-size:20px">${q.s}<br>${q.t}</p><p>Gabungkan menjadi satu kalimat</p></div>${ob(q,a)}${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> ${q.e}</div>${nx(1)}`:''}`}
function dV(q,a){const s=a||Q.show||q.rd;return hd()+`<div class="box q"><span class="tg">Baca dan simak</span>${s?`<p class="mm par" lang="ja" style="font-size:20px">${q.x}</p>`:'<p class="mu">Teks disembunyikan. Putar suaranya atau lihat teks.</p>'}<p><button class="chip" data-a="sp" aria-label="Putar suara">🔊 Putar</button>${s?'':' <button class="chip" data-a="sh">Lihat teks</button>'}</p><p style="color:var(--tx);font-weight:600;margin-top:10px">${q.qs}</p></div>${ob(q,a)}${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> ${q.e}</div>${nx(1)}`:''}`}
const EX=`Anda bertemu teman yang lama tidak berjumpa. Apa yang Anda ucapkan?|お久しぶりです|いただきます,おじゃまします,お大事に|Salam saat bertemu orang yang lama tidak dijumpai.
Anda masuk ke rumah teman. Apa yang diucapkan saat masuk?|おじゃまします|ごちそうさまでした,いってきます,お大事に|Diucapkan ketika memasuki rumah orang lain.
Anda selesai makan di rumah teman. Apa yang diucapkan?|ごちそうさまでした|いただきます,おじゃまします,ごめんください|Diucapkan setelah makan, sebagai terima kasih atas hidangan.
Rekan kerja Anda sedang sakit. Apa yang Anda katakan?|お大事に|おめでとうございます,お久しぶりです,いただきます|Ungkapan simpati kepada orang yang sedang sakit.
Teman Anda baru menikah. Apa yang Anda katakan?|ご結婚おめでとうございます|お大事に,お世話になりました,ごちそうさまでした|Ucapan selamat atas pernikahan.
Anda terlambat ke kantor. Apa yang Anda katakan kepada rekan kerja?|遅くなって、申し訳ありません|お久しぶりです,ごちそうさまでした,お大事に|Permintaan maaf karena datang terlambat.
Anda tidak mengerti arti sebuah kata. Apa yang Anda tanyakan?|「ぼご」は、どういう意味ですか|「ぼご」は、どこですか,「ぼご」は、いくらですか,「ぼご」は、だれですか|Pola 〜は、どういう意味ですか untuk menanyakan arti kata.
Anda ingin ke toilet saat bekerja. Apa yang Anda katakan?|トイレに行って来てもいいですか|トイレに行きましょうか,トイレを借りましたか,トイレは遠いですか|Meminta izin dengan pola V-てもいいですか.
Anda tiba di depan pintu rumah teman. Apa yang Anda ucapkan?|ごめんください|ようこそ,いらっしゃいませ,ごちそうさま|Diucapkan tamu saat tiba di depan rumah.
Anda ingin bertanya cara menuju kantor pos. Apa yang Anda katakan?|郵便局はどう行ったらいいですか|郵便局はいくらですか,郵便局は何時ですか,郵便局はだれですか|Pola どう行ったらいいですか menanyakan cara pergi.
Anda menerima hadiah dari teman. Apa yang Anda ucapkan?|ありがとうございます。大切にします|お大事に,おじゃまします,お久しぶりです|Berterima kasih dan berjanji menjaga hadiah.
Teman Anda akan pulang ke negara asal. Apa salam perpisahan Anda?|お元気で|いただきます,ごめんください,ごちそうさまでした|Salam kepada orang yang tidak akan ditemui dalam waktu lama.
Teman Anda bercerita bahwa dia lulus ujian JLPT. Apa yang Anda katakan?|合格おめでとうございます|お久しぶりです,お大事に,おじゃまします|Ucapan selamat atas kelulusan ujian.
Anda ingin meminjam kamus teman. Apa yang Anda katakan?|辞書を貸してもらえませんか|辞書を貸しましょうか,辞書を買いましたか,辞書は高いですか|Permintaan sopan dengan pola V-てもらえませんか.
Atasan menanyakan pekerjaan Anda yang hampir selesai. Apa jawaban Anda?|あと10分ぐらいで終わりそうです|もう終わりました,まだ始めていません,わかりません|Menyatakan perkiraan dengan pola V-そうです.
Anda ingin bertanya apakah makanan itu halal. Apa yang Anda katakan?|このラーメン、ハラルですか|このラーメン、いくらですか,このラーメン、辛いですか,このラーメン、どこですか|Menanyakan status halal suatu makanan.`.trim().split('\n'),LN=`「明日は何時にどこですか？」「6時半に駅の改札でいい？」「はい、6時半に駅ですね。」|Mereka bertemu jam berapa?|6時半|6時,7時,7時半|Besok jam berapa dan di mana? Jam 6.30 di gerbang tiket stasiun, boleh? Ya, jam 6.30 di stasiun.
「この料理、卵を使っていますか？」「いいえ、使っていません。」|Apakah masakan itu memakai telur?|卵を使っていない|卵を使っている,エビを使っている,わからない|Apakah masakan ini memakai telur? Tidak, tidak memakai.
「もしもし、ミゲルです。今、バスの中です。道が混んでいて、少し遅くなりそうです。」「わかりました。」|Mengapa Miguel akan terlambat?|道が混んでいるから|電車が止まったから,ねぼうしたから,病院に行くから|Miguel ada di dalam bus dan jalan macet, jadi agak terlambat.
「今日はどうしましたか？」「昨日から熱があって、のどが痛いんです。」|Apa keluhan pasien?|熱とのどの痛み|お腹の痛み,足のけが,目のかゆみ|Dokter bertanya, pasien demam sejak kemarin dan tenggorokan sakit.
「コピー機の使い方を教えてもらえませんか？」「いいですよ。ここに原稿をセットして、スタートボタンを押してください。」|Apa yang dilakukan setelah menaruh dokumen?|スタートボタンを押す|紙を捨てる,電気を消す,倉庫に行く|Taruh dokumen di sini, lalu tekan tombol mulai.
「郵便局はどう行ったらいいですか？」「この道をまっすぐ行って、2つ目の信号を左に曲がってください。」|Belok kiri di lampu lalu lintas yang ke berapa?|2つ目|1つ目,3つ目,4つ目|Lurus di jalan ini, lalu belok kiri di lampu lalu lintas kedua.
「日本語教室に参加したいんですが、いつありますか？」「水曜日の夜7時から8時半です。」|Kelas diadakan hari apa?|水曜日|月曜日,金曜日,土曜日|Ingin ikut kelas bahasa Jepang, kapan ada? Rabu malam jam 7 sampai 8.30.
「このピザ、エビが入っていますか？」「入っていますよ。」「じゃあ、私はだめです。エビのアレルギーですから。」|Mengapa orang itu tidak bisa makan pizza?|エビのアレルギーだから|卵が嫌いだから,辛いから,おなかがいっぱいだから|Pizza ini berisi udang? Ya. Kalau begitu saya tidak bisa, karena alergi udang.
「すみません、明日の午後、早退してもいいでしょうか。役所に行かなければならないんです。」「いいですよ。」|Mengapa orang itu pulang lebih awal?|役所に行くから|熱があるから,友だちが来るから,旅行に行くから|Bolehkah besok siang saya pulang lebih awal? Saya harus ke balai kota. Boleh.
「週に何回ありますか？」「私のクラスは週に1回です。火曜日の夜です。」|Berapa kali seminggu kelasnya?|1回|2回,3回,毎日|Berapa kali seminggu? Kelas saya seminggu sekali, Selasa malam.
「最近、よく眠れなくて、体がだるいんです。」「ぬるいお風呂にゆっくり入るといいですよ。」|Apa saran yang diberikan?|ぬるいお風呂に入る|薬を飲む,お腹を温める,散歩する|Akhir-akhir ini sulit tidur dan badan lemas. Sebaiknya berendam air hangat pelan-pelan.
「これ、お土産です。ベトナムのコーヒーです。」「ありがとう。今度、使ってみるね。」|Apa oleh-oleh yang diberikan?|ベトナムのコーヒー|タイの調味料,フィリピンのお菓子,ネパールの飾り|Ini oleh-oleh, kopi Vietnam. Terima kasih, lain kali akan saya coba.`.trim().split('\n');
const eq=r=>{const[s,a,d,e]=r.split('|');return{ex:1,s,a,e,o:sh([a,...d.split(',')])}};
const SEC=['Bagian 1: aksara dan kosakata','Bagian 2: percakapan dan ungkapan','Bagian 3: menyimak','Bagian 4: membaca'];
const jr=T=>{const z=Q.sc||[[0,0],[0,0],[0,0],[0,0]],s=Math.round(Q.ok/T*250);return`<p class="mu">Skor perkiraan</p><h1>${s} dari 250</h1><p>${s>=200?'Di atas ambang lulus level A2 (200).':'Belum mencapai ambang lulus level A2 (200).'}</p><table style="margin:12px 0;font-size:15px">${SEC.map((n,i)=>`<tr><td style="text-align:left">${n}</td><td>${z[i][0]} dari ${Q.l.filter(x=>x.sec==i).length}</td></tr>`).join('')}</table>`};
const ans=q=>q.w?`${q.w.jp}（${q.w.kn}）${q.w.m}`:q.qs?`${q.qs} ${q.a}`:q.s.includes('＿')?q.s.replace(/＿+/,'['+q.a+']'):`${q.s} ${q.a}`;
const jw=()=>Q.wr&&Q.wr.length?`<h2>Yang perlu diulang</h2>${Q.wr.map(q=>`<div class="box fb" lang="ja">${ans(q)}</div>`).join('')}`:'';
function exV(q,a){return hd()+`<div class="box q"><span class="tg">Ungkapan</span><p class="mm" style="font-size:20px">${q.s}</p><p>Pilih ungkapan yang tepat</p></div>${ob(q,a)}${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> <span lang="ja">${q.a}</span>: ${q.e}</div>${nx(1)}`:''}`}
function parV(q,a){
 return hd()+`<div class="box q"><span class="tg">Partikel</span><p class="mm par" lang="ja">${q.s.replace('＿',a?`<u class="bl ok">${q.a}</u>`:'<u class="bl"></u>')}</p><p>Pilih partikel yang tepat</p></div><div class="g2">${q.o.map((x,i)=>`<button class="box op${a?x==q.a?' ok':Q.sel==i?' no':'':''}" data-a="pick" data-k="${i}" lang="ja">${x}</button>`).join('')}</div>${a?`<div class="box fb" role="status"><b>${Q.last?'Benar.':'Belum tepat.'}</b> ${q.a}: ${q.e}</div><button class="cta" data-a="next">${Q.i+1<Q.l.length?'Lanjut':'Lihat hasil'}</button>`:''}`}
function list(){const L=W.filter(w=>!LS.t||w.t==LS.t);
 return`<div class="top"><button class="x" data-a="home" aria-label="Kembali ke beranda">✕</button><h1 style="font-size:20px">Daftar kata</h1></div><div class="ch">${['',...Object.keys(TT)].map(t=>`<button class="box${LS.t==t?' on':''}" data-a="lt" data-t="${t}" aria-pressed="${LS.t==t}">${t?TT[t]:'Semua'}</button>`).join('')}</div><div class="ch" style="margin:10px 0 14px"><button class="box${LS.r?' on':''}" data-a="lr" aria-pressed="${!!LS.r}">Tutup bacaan</button><button class="box${LS.m?' on':''}" data-a="lm" aria-pressed="${!!LS.m}">Tutup arti</button></div>${L.map(w=>{const s=LS.o[w.id];return`<button class="box li" data-a="lo" data-i="${w.id}"><span class="lj" lang="ja">${w.jp}</span><span class="kn" lang="ja">${LS.r&&!s?'・・・':w.kn}</span><span>${LS.m&&!s?'・・・':w.m}</span></button>`}).join('')}`}
function mk(m,ff){const p=pl(),qz=w=>({w,r:Math.random()<.5,o:sh([w,...sh(W.filter(x=>x.t==w.t&&x!=w)).slice(0,3)])});
 if(m=='q')return sh(p).slice(0,10).map(qz);
 if(m=='r')return sh(p.filter(w=>w.kn!=w.jp)).slice(0,10).map(rd);
 if(m=='p')return sh(PT).slice(0,10).map(pq);
 if(m=='l')return sh(CL).slice(0,10).map(sq);
 if(m=='b')return sh(SB).slice(0,8).map(bq);
 if(m=='a')return sh(AC).slice(0,8).map(aq);
 if(m=='d')return sh([...RD,...LN]).slice(0,6).map(dq);
 if(m=='e')return sh(EX).slice(0,8).map(eq);
 if(m=='f')return[...sh(p.filter(w=>w.kn!=w.jp)).slice(0,4).map(w=>({...rd(w),sec:0})),...sh(CL).slice(0,4).map(x=>({...sq(x),sec:0})),...sh(EX).slice(0,3).map(x=>({...eq(x),sec:1})),...sh(PT).slice(0,3).map(x=>({...pq(x),sec:1})),...sh(LN).slice(0,6).map(x=>({...dq(x),sec:2})),...sh(RD).slice(0,6).map(x=>({...dq(x),sec:3,rd:1}))];
 if(m=='k'){const f1=s=>s.split(/[ ,(]/)[0],g=[...new Set(Object.values(KJ))];return sh([...new Set(p.flatMap(w=>[...w.jp]).filter(c=>KJ[c]))]).slice(0,10).map(c=>({kj:1,c,a:KJ[c],o:sh([KJ[c],...sh(g.filter(x=>f1(x)!=f1(KJ[c]))).slice(0,3)])}))}
 if(m=='j')return sh(p.filter(w=>w.t!='n'&&(ff==null||w.t=='v'&&vf(w).includes(ff)))).slice(0,10).map(w=>cq(w,ff));
 const ps=sh(PT),pc=sh(CL);return sh(p).slice(0,20).map((w,i)=>i%5==0?pq(ps[i/5]):i%5==2?sq(pc[(i-2)/5]):i%5==3&&w.t!='n'?cq(w):w.kn!=w.jp?rd(w):qz(w))}
function start(m,t,ff){const l=m=='c'?cs(t,ff):mk(m,ff);
 if(l.length)Q={m,t,ff,l,i:0,f:0,ok:0,n:0,sel:null,t0:Date.now()};else{Q=null;ms='Tidak ada kartu yang perlu dipelajari sekarang. Coba kuis atau latihan lain.'}}
function go(a,d){
 if(a=='home'){Q=null;V=''}
 else if(a=='study'||a=='quiz'||a=='conj'||a=='exam'||a=='read'||a=='part'||a=='kanji'||a=='sent'||a=='build'||a=='clause'||a=='listen'||a=='ungkap'||a=='jft')start({study:'c',quiz:'q',conj:'j',exam:'x',read:'r',part:'p',kanji:'k',sent:'l',build:'b',clause:'a',listen:'d',ungkap:'e',jft:'f'}[a],d.t,d.f==null?null:+d.f);
 else if(a=='again')start(Q.m,Q.t,Q.ff);
 else if(a=='skip'){S.k++;sv()}
 else if(a=='reset'){if(rs){S={s:Date.now(),k:0,c:{}};sv();rs=0}else rs=1}
 else if(a=='flip')Q.f=Q.f?0:1;
 else if(a=='g'){tc();const w=Q.l[Q.i],q=+d.q;gr(w,q);Q.n++;if(q==2)Q.ok++;if(q==0)Q.l.push(w);Q.i++;Q.f=0}
 else if(a=='pick'&&Q.sel==null){tc();const q=Q.l[Q.i];Q.sel=+d.k;Q.last=q.a?q.o[Q.sel]==q.a:q.j?q.o[Q.sel]==q.f:q.o[Q.sel]==q.w;if(!q.rp){Q.n++;if(Q.last)Q.ok++;if(q.w&&!q.j)gr(q.w,Q.last?2:0);if(Q.m=='f'){const z=Q.sc=Q.sc||[[0,0],[0,0],[0,0],[0,0]];z[q.sec][1]++;if(Q.last)z[q.sec][0]++;else(Q.wr=Q.wr||[]).push(q);Q.i++;Q.sel=null;Q.show=0}else if(!Q.last)Q.l.push({...q,o:sh(q.o),rp:1})}}
 else if(a=='next'){Q.i++;Q.sel=null;Q.show=0}
 else if(a=='tk'&&Q.sel==null)Q.l[Q.i].cur.push(+d.i);
 else if(a=='un'&&Q.sel==null)Q.l[Q.i].cur=Q.l[Q.i].cur.filter(x=>x!=d.i);
 else if(a=='ck'&&Q.sel==null){tc();const q=Q.l[Q.i];Q.sel=0;Q.last=q.cur.map(i=>q.o[i]).join('')==q.ch.join('');if(!q.rp){Q.n++;if(Q.last)Q.ok++;else Q.l.push({...q,o:sh(q.o),cur:[],rp:1})}}
 else if(a=='sh')Q.show=1
 else if(a=='pd'){S.pd=+d.n;sv()}
 else if(a=='list')V='ls';
 else if(a=='lt')LS.t=d.t;
 else if(a=='lr')LS.r^=1;
 else if(a=='lm')LS.m^=1;
 else if(a=='lo')LS.o[d.i]=!LS.o[d.i]}
const vk=()=>!Q?(V=='ls'?'l':'h'):Q.i>=Q.l.length?'f':Q.m+Q.i;
function render(){$.innerHTML=!Q?(V=='ls'?list():home()):Q.i>=Q.l.length?fin():Q.m=='c'?cardV():quizV();tick()}
function say(){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(Q.l[Q.i].d?Q.l[Q.i].x:Q.l[Q.i].kn);u.lang='ja-JP';u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
function tick(){const e=document.getElementById('tm');if(!e||!Q||Q.m!='x'&&Q.m!='f')return;const r=Math.max(0,(Q.m=='f'?1320:600)-Math.floor((Date.now()-Q.t0)/1000));e.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');if(!r&&Q.i<Q.l.length){Q.i=Q.l.length;render()}}
setInterval(tick,1000);
$.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a=='say'||a=='sp'){say();return}const k=vk();if(a!='reset')rs=0;go(a,b.dataset);render();if(vk()!=k){scrollTo(0,0);$.focus({preventScroll:true})}};
render();

// Pasang service worker agar situs bisa dipakai offline (butuh HTTPS atau localhost)
if('serviceWorker' in navigator)addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
