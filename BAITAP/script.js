let mducs = JSON.parse(localStorage.getItem("mducs")) || [];

hienThiBaiHat(mducs);

function handleSubmit() {
  let title = document.getElementById("title").value.trim();
  let artist = document.getElementById("artist").value.trim();
  if (title === "" || artist === "") {
    alert("m dua vs bn mduc t a, nhap lai ngayyy");
    return;
  }
  let mduc = {
    id: mducs.length + 1,
    title: title,
    artist: artist,
  };
  mducs.push(mduc);
  localStorage.setItem("mducs", JSON.stringify(mducs));
  hienThiBaiHat(mducs);
  document.getElementById("title").value = "";
  document.getElementById("artist").value = "";
}

function hienThiBaiHat(list) {
  let str = ``;
  for (let i = 0; i < list.length; i++) {
    str += `
        <tr>
            <td>${list[i].id}</td>
            <td>${list[i].title}</td>
            <td>${list[i].artist}</td>
            <td><button onclick="updateBinhThuongDi(${i})">Sửa</button> <button onclick="xoaBinhThuongDi(${i})">Xóa</button></td>
        </tr>
        `;
  }
  document.querySelector("#songTable").innerHTML = str;
}

function updateBinhThuongDi(i) {
  document.getElementById("title").value = mducs[i].title;
  document.getElementById("artist").value = mducs[i].artist;
  document.getElementById("submitBtn").textContent = "Sửa";
  document.getElementById("submitBtn").onclick = function () {
    addMduc(i);
  };
}

function addMduc(i) {
  let title = document.getElementById("title").value.trim();
  let artist = document.getElementById("artist").value.trim();
  mducs[i] = {
    id: mducs[i].id,
    title: title,
    artist: artist,
  };
  localStorage.setItem("mducs", JSON.stringify(mducs));
  hienThiBaiHat(mducs);
  document.getElementById("submitBtn").textContent = "Thêm";
  document.getElementById("submitBtn").onclick = function () {
    handleSubmit();
  };
}

function xoaBinhThuongDi(i) {
  mducs.splice(i, 1);
  localStorage.setItem("mducs", JSON.stringify(mducs));
  hienThiBaiHat(mducs);
}

function searchSong() {
  let search = document.getElementById("search").value.toLowerCase();
  let filtered = mducs.filter((mduc) =>
    mduc.title.toLowerCase().includes(search),
  );
  hienThiBaiHat(filtered);
}
