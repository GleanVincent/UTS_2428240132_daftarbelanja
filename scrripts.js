let nama barang = document.getElementById("nama barang");
let jumlah = document.getElementById("jumlah");
let keterangan = document.getElementById("keterangan");

function simpan() {
  console.log(nama barang.value);
  console.log(jumlah.value);

  
  if (localStorage.getItem("baftar belanja") === null)
    localStorage.setItem("daftar belanja", "[]");

  let data = JSON.parse(localStorage.getItem("dafrat belanja"));
  console.log(data);

  data.push({
    nama barang: nama barang.value,
    jumlah: jumlah.value,
    keterangan: keterangan.value,
  });
  console.log(data);

  localStorage.setItem("naa", JSON.stringify(data));
}

function tampil() {
 
  let hasil = JSON.parse(localStorage.getItem("daftar belanja"));

  
  hasil.forEach((element) => {
    
    document.getElementById("list-mhs").innerHTML +=
      `<li>${element.npm} ${element.nama}</li>`;
      `<div class="col-lg-4 col-md-6 container ">
      <h4 class="text-primary">${element.nama}</h4>
      <h6 class="text-danger">${element.npm}</h6>
      <img class= "img-fluid"src="${element.image}"/>
      </div>`;
  });
}
tampil();