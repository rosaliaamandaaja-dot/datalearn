/* Gambar ERD (notasi Chen) dibuat dengan SVG, tanpa file gambar tambahan dan bisa dibuka offline */
const ERD=(()=>{
const T=(x,y,t,x2='')=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" ${x2}>${t}</text>`;
/* garis: [x1,y1,x2,y2] */
const L=a=>`<path class="g" d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}"/>`;
/* entitas: persegi panjang */
const E=(x,y,t)=>`<rect class="e" x="${x-72}" y="${y-27}" width="144" height="54" rx="4"/>${T(x,y,t,'class="b"')}`;
/* relasi: belah ketupat */
const R=(x,y,t)=>`<path class="r" d="M${x-70} ${y}L${x} ${y-42}L${x+70} ${y}L${x} ${y+42}Z"/>${T(x,y,t,'class="b"')}`;
/* atribut: elips. jenis: pk, multi (elips ganda), turunan (garis putus-putus) */
const A=(x,y,t,j='')=>{const rx=Math.max(42,t.length*4.6+14);return `<ellipse class="a${j=='turunan'?' putus':''}" cx="${x}" cy="${y}" rx="${rx}" ry="23"/>${j=='multi'?`<ellipse class="a" cx="${x}" cy="${y}" rx="${rx-5}" ry="18"/>`:''}${T(x,y,t,j=='pk'?'class="pk"':'')}`};
/* kardinalitas */
const C=(x,y,t)=>`<circle class="c" cx="${x}" cy="${y}" r="13"/>${T(x,y,t,'class="ct"')}`;
const svg=(w,h,label,isi,min)=>`<svg class="erd" viewBox="0 0 ${w} ${h}" style="min-width:${min||Math.round(w*.8)}px;max-width:${w}px" role="img" aria-label="${label}">${isi}</svg>`;
/* gambar lengkap: garis di bawah, bentuk di atasnya */
function buat(d){const pos={};d.e.forEach(([n,x,y])=>pos[n]=[x,y]);let g='',s='',c='';
d.r.forEach(([n,x,y,a,ca,b,cb])=>{pos[n]=[x,y];[[a,ca],[b,cb]].forEach(([en,k])=>{const[ex,ey]=pos[en];g+=L([x,y,ex,ey]);c+=C((x+ex)/2,(y+ey)/2,k)});s+=R(x,y,n)});
d.a.forEach(([of,t,x,y,j])=>{g+=L([...pos[of],x,y]);s+=A(x,y,t,j);pos[t]=pos[t]||[x,y]});
d.e.forEach(([n,x,y])=>s+=E(x,y,n));
return svg(d.w,d.h,d.label,g+s+c,d.min)}
const bingkai=(s,cap)=>`<figure class="gbr"><div class="geser">${s}</div><figcaption>${cap}</figcaption></figure>`;
return{buat,bingkai,svg,L,E,R,A,C,T}})();

const LEGENDA='<ul class="legenda"><li><i class="le"></i>Entitas</li><li><i class="lr"></i>Relasi</li><li><i class="la"></i>Atribut</li><li><i class="la lp">id</i>Kunci utama (PK)</li><li><i class="lc">1</i>Kardinalitas</li></ul>';

/* ===== Studi kasus (urutan sama dengan KASUS) ===== */
const ERD_KASUS=[
{w:780,h:340,label:"ERD Perpustakaan: Anggota meminjam Buku, banyak ke banyak",
e:[["Anggota",165,170],["Buku",615,170]],
r:[["meminjam",390,170,"Anggota","M","Buku","M"]],
a:[["Anggota","id_anggota",75,55,"pk"],["Anggota","nama",215,45],["Anggota","prodi",110,290],["meminjam","tgl_pinjam",320,290],["meminjam","tgl_kembali",460,290],["Buku","kode_buku",565,45,"pk"],["Buku","judul",710,70],["Buku","pengarang",670,290]],
baca:"Satu anggota bisa meminjam banyak buku, dan satu buku bisa dipinjam banyak anggota (M:M). <b>tgl_pinjam</b> dan <b>tgl_kembali</b> menempel pada relasi <b>meminjam</b>."},
{w:820,h:560,min:660,label:"ERD Toko Online: Pelanggan membuat Pesanan, Pesanan berisi Produk, Kategori memuat Produk",
e:[["Pelanggan",170,130],["Pesanan",610,130],["Produk",610,430],["Kategori",170,430]],
r:[["membuat",390,130,"Pelanggan","1","Pesanan","M"],["berisi",610,280,"Pesanan","M","Produk","M"],["memuat",390,430,"Kategori","1","Produk","M"]],
a:[["Pelanggan","id_pelanggan",90,35,"pk"],["Pelanggan","nama",235,35],["Pelanggan","alamat",75,225],["Pesanan","id_pesanan",530,35,"pk"],["Pesanan","tgl_pesan",700,35],["berisi","jumlah",755,280],["Produk","id_produk",490,525,"pk"],["Produk","nama",620,525],["Produk","harga",735,525],["Kategori","id_kategori",90,525,"pk"],["Kategori","nama",250,525]],
baca:"Satu pelanggan membuat banyak pesanan (1:M). Satu pesanan berisi banyak produk dan satu produk ada di banyak pesanan (M:M). Satu kategori memuat banyak produk (1:M)."},
{w:820,h:560,min:660,label:"ERD Sistem Akademik: Prodi memiliki Mahasiswa, Mahasiswa mengambil Mata Kuliah, Dosen mengajar Mata Kuliah",
e:[["Prodi",170,130],["Mahasiswa",610,130],["Mata Kuliah",610,430],["Dosen",170,430]],
r:[["memiliki",390,130,"Prodi","1","Mahasiswa","M"],["mengambil",610,280,"Mahasiswa","M","Mata Kuliah","M"],["mengajar",390,430,"Dosen","1","Mata Kuliah","M"]],
a:[["Prodi","kode_prodi",90,35,"pk"],["Prodi","nama_prodi",240,35],["Mahasiswa","nim",530,35,"pk"],["Mahasiswa","nama",660,35],["Mahasiswa","alamat",750,215],["mengambil","nilai",755,280],["Mata Kuliah","kode_mk",490,525,"pk"],["Mata Kuliah","nama_mk",620,525],["Mata Kuliah","sks",735,525],["Dosen","nidn",90,525,"pk"],["Dosen","nama",250,525]],
baca:"Satu prodi memiliki banyak mahasiswa (1:M). Satu dosen mengajar banyak mata kuliah (1:M). Mahasiswa dan mata kuliah berelasi M:M, dengan atribut <b>nilai</b> pada relasi <b>mengambil</b>."},
{w:780,h:340,label:"ERD Rumah Sakit: Pasien diperiksa Dokter, banyak ke banyak",
e:[["Pasien",165,170],["Dokter",615,170]],
r:[["diperiksa",390,170,"Pasien","M","Dokter","M"]],
a:[["Pasien","id_pasien",75,55,"pk"],["Pasien","nama",215,45],["Pasien","tgl_lahir",70,290],["Pasien","alamat",215,290],["diperiksa","tanggal",330,290],["diperiksa","diagnosis",450,290],["Dokter","id_dokter",565,45,"pk"],["Dokter","nama",700,55],["Dokter","spesialis",685,290]],
baca:"Satu pasien bisa diperiksa banyak dokter, dan satu dokter memeriksa banyak pasien (M:M). <b>tanggal</b> dan <b>diagnosis</b> menempel pada relasi <b>diperiksa</b>."},
{w:1000,h:340,min:760,label:"ERD Rental Mobil: Pelanggan melakukan Sewa, Mobil disewa dalam Sewa",
e:[["Pelanggan",100,170],["Sewa",480,170],["Mobil",880,170]],
r:[["melakukan",290,170,"Pelanggan","1","Sewa","M"],["disewa dalam",680,170,"Mobil","1","Sewa","M"]],
a:[["Pelanggan","id_pelanggan",70,55,"pk"],["Pelanggan","nama",205,55],["Pelanggan","no_hp",100,290],["Sewa","id_sewa",440,55,"pk"],["Sewa","tgl_sewa",440,290],["Sewa","tgl_kembali",585,290],["Mobil","id_mobil",800,55,"pk"],["Mobil","merek",930,55],["Mobil","plat",800,290],["Mobil","tarif_harian",925,290]],
baca:"Satu pelanggan melakukan banyak sewa (1:M). Satu mobil bisa muncul di banyak sewa (1:M). Setiap sewa hanya milik satu pelanggan dan satu mobil."}];

const gambarKasus=i=>{const d=ERD_KASUS[i];return ERD.bingkai(ERD.buat(d),d.baca)+LEGENDA};
KASUS[2].a="Prodi: kode_prodi (PK), nama_prodi. Mahasiswa: nim (PK), nama, alamat. Dosen: nidn (PK), nama. Mata Kuliah: kode_mk (PK), nama_mk, sks.";

/* ===== Gambar tambahan untuk materi Bab 2 ===== */
(()=>{const P=MATERI[1].poin,{buat,bingkai,svg,E,R,A}=ERD;
const ikon=(isi,w=150)=>`<svg class="erd ikon" viewBox="0 0 ${w} 62" aria-hidden="true">${isi}</svg>`;
const baris=[["Entitas","Persegi panjang","Objek yang datanya disimpan",E(75,31,"Mahasiswa")],["Atribut","Elips","Keterangan milik entitas",A(75,31,"nama")],["Atribut kunci","Elips, nama bergaris bawah","Pengenal unik",A(75,31,"nim","pk")],["Relasi","Belah ketupat","Hubungan antarentitas",`<g transform="translate(75 31) scale(.7) translate(-75 -31)">${R(75,31,"mengambil")}</g>`],["Atribut bernilai banyak","Elips ganda","Boleh lebih dari satu nilai",A(75,31,"no_telp","multi")],["Atribut turunan","Elips garis putus-putus","Dihitung dari atribut lain",A(75,31,"umur","turunan")]];
const contoh={w:780,h:220,label:"Contoh ERD: Mahasiswa mengambil Mata Kuliah",e:[["Mahasiswa",165,170],["Mata Kuliah",615,170]],r:[["mengambil",390,170,"Mahasiswa","M","Mata Kuliah","M"]],a:[["Mahasiswa","nim",95,50,"pk"],["Mahasiswa","nama",235,50],["mengambil","nilai",390,55],["Mata Kuliah","kode_mk",545,50,"pk"],["Mata Kuliah","nama_mk",690,50]]};
P[0].h=P[0].h.replace(/<table>[\s\S]*?<\/table>/,`<table><tr><th>Gambar</th><th>Komponen</th><th>Simbol (notasi Chen)</th><th>Untuk apa</th></tr>${baris.map(([k,s,u,g])=>`<tr><td>${ikon(g)}</td><td><b>${k}</b></td><td>${s}</td><td>${u}</td></tr>`).join('')}</table><h3>Contoh ERD utuh</h3>${bingkai(buat(contoh),"Dibaca: Mahasiswa mengambil Mata Kuliah. Garis menunjukkan entitas mana terhubung ke mana.")}${LEGENDA}`);
P[1].h+=bingkai(svg(500,90,"Contoh entitas",E(85,45,"Mahasiswa")+E(250,45,"Buku")+E(415,45,"Mata Kuliah"),320),"Setiap entitas digambar sebagai persegi panjang.");
P[2].h+=bingkai(buat({w:760,h:330,label:"Contoh jenis atribut pada entitas Mahasiswa",e:[["Mahasiswa",380,165]],r:[],a:[["Mahasiswa","nim",150,60,"pk"],["Mahasiswa","jenis_kelamin",380,40],["Mahasiswa","no_telp",610,60,"multi"],["Mahasiswa","tgl_lahir",120,200],["Mahasiswa","umur",230,290,"turunan"],["Mahasiswa","alamat",570,230],["alamat","jalan",500,300],["alamat","kota",660,300]]}),"nim = kunci, no_telp = bernilai banyak, umur = turunan, alamat = gabungan (jalan, kota).");
P[3].h+=bingkai(buat(contoh),"Relasi <b>mengambil</b> menghubungkan dua entitas dan punya atribut <b>nilai</b>.");
const kard=(a,r,b,ca,cb)=>buat({w:620,h:100,min:430,label:`${a} ${r} ${b}`,e:[[a,100,50],[b,520,50]],r:[[r,310,50,a,ca,b,cb]],a:[]});
P[4].h+='<h3>Gambarnya</h3>'+bingkai(kard("Dosen","menempati","Ruang Kerja","1","1"),"1:1, satu dosen satu ruang kerja pribadi.")+bingkai(kard("Prodi","memiliki","Mahasiswa","1","M"),"1:M, satu prodi banyak mahasiswa.")+bingkai(kard("Mahasiswa","mengambil","Mata Kuliah","M","M"),"M:M, banyak mahasiswa dan banyak mata kuliah.");
P[5].h+=bingkai(buat(contoh),"M:M ini menjadi tabel penghubung KRS berisi nim (FK), kode_mk (FK), dan nilai.");
})();
