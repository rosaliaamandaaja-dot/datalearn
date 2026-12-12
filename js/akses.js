/* Daftar akses mahasiswa TIF: angkatan 20-30, kode prodi 05903040, urut 001-200.
   Ubah angka di bawah bila perlu. Butuh js/sha.js dimuat sebelum AKSES dipakai. */
const AKSES={
  angkatan:[20,30], urut:[1,200], prodi:"05903040",
  includes(k){
    if(!this.s){this.s=new Set();
      for(let a=this.angkatan[0];a<=this.angkatan[1];a++)
        for(let i=this.urut[0];i<=this.urut[1];i++)
          this.s.add(kunci(a+this.prodi+String(i).padStart(3,"0")));}
    return this.s.has(k);
  }
};
