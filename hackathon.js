let listMovie = [
  {
    id: "M001",
    title: "Baby",
    director: "Nolan",
    genre: "Action",
    year: 2010,
    rating: 5.0,
  },
  {
    id: "M002",
    title: "Chirlren",
    director: "Noba",
    genre: "Comedy",
    year: 2011,
    rating: 6.0,
  },
  {
    id: "M003",
    title: "Aldult",
    director: "Nono",
    genre: "Action",
    year: 2012,
    rating: 7.0,
  },
  {
    id: "M004",
    title: "Mother",
    director: "Noka",
    genre: "Comedy",
    year: 2013,
    rating: 8.0,
  },
  {
    id: "M005",
    title: "Father",
    director: "Noshin",
    genre: "Action",
    year: 2014,
    rating: 9.0,
  },
];
function addFilm(listMovie) {
  const newFilm = prompt("Nhập id của phim mới: ");
  if (listMovie.some(id) === newFilm) {
    console.log("ID đã tồn tại, vui lòng chọn ID khác.");
  }
  return newFilm;
}
function deleteFilm(listMovie) {
  if (listMovie.some(title)) {
    console.log(`Phim ${listMovie.title} không có trong watchlist`);
  } else {
    const askPerson = prompt("Có muốn xóa hay không (Có,Không)?");
    if (askPerson.toLocaleLowerCase === có) {
      listMovie.splice(0, 1);
      alert("Đã xóa thành công!");
    } else {
      alert("Đã hủy thao tác xóa!");
    }
  }
}
function displayFilm(listMovie) {
  if (listMovie.length === 0) {
    console.log("Không có phim này.");
    return;
  }
  listMovie.forEach((t) => {
    console.log(
      `${t.id} | ${t.title} | ${t.director} | ${t.genre} | ${t.year} | ${t.rating} |`,
    );
  });
}
function updateFilm(listMovie) {
  const updatedFilm = prompt("Nhập tên phim cần cập nhật: ");
  if (listMovie.title !== updatedFilm) {
    console.log(`Phim ${listMovie.title} không có trong watchlist`);
  } else {
    alert("Cho phép cập nhật");
  }
  if (listMovie.rating < 1.0 && listMovie.rating > 10) {
    console.log("Điểm rating phải là số từ 1.0 đến 10.0");
  }
}
function findFilm(listMovie) {
  const findedFilm = prompt("Nhập id phim cần tìm: ");
  listMovie.findIndex((findedFilm) => {
    if (findedFilm === -1) {
      console.log("Không tìm thấy phim");
    } else {
      console.log(
        `${listMovie.id} | ${listMovie.title} | ${listMovie.director} | ${listMovie.genre} | ${listMovie.year} | ${listMovie.rating} |`,
      );
    }
  });
  return findedFilm;
}
function filterFilm(listMovie) {
  const filteredFilm = prompt("Nhập thể loại cần lọc: ");
  if (filteredFilm === "kinh dị") {
    console.log("Thể loại phim không hợp lệ!");
  } else if (filteredFilm === "Comedy") {
    console.log(
      `${listMovie.id} | ${listMovie.title} | ${listMovie.director} | ${listMovie.genre} | ${listMovie.year} | ${listMovie.rating} |`,
    );
  }
}
function average(listMovie) {
  const result =
    listMovie.rating[0] +
    listMovie.rating[1] +
    listMovie.rating[2] +
    listMovie.rating[3] +
    listMovie.rating[4];
  return result;
}
function sortFilm(listMovie) {
  const sortedFilm = listMovie.sort(a, b);
  return b.year - a.year;
}
do {
  let choice = +prompt(`
        MENU CHỨC NĂNG PHIM
        1. Thêm phim mới
        2. Xóa phim theo tên phim
        3. Hiển thị danh sách phim
        4. Cập nhật phim
        5. Tìm kiếm phim
        6. Lọc phim
        7. Tính điểm tb watchlist
        8. Sắp xếp watchlist
        9. Phân tích mức độ
        10. Thoát chương trình
        `);
  switch (choice) {
    case 1:
      addFilm();
      break;
    case 2:
      deleteFilm();
      break;
    case 3:
      displayFilm(listMovie);
      break;
    case 4:
      updateFilm();
      break;
    case 5:
      findFilm(findedFilm);
      break;
    case 6:
      filterFilm();
      break;
    case 7:
      averageFilm();
      break;
    case 8:
      sortFilm();
      break;
    case 9:
      commentFilm();
      break;
    case 10:
      alert("Thoát chương trình!");
      break;
    default:
      alert("Lựa chọn không hợp lệ!");
      break;
  }
} while (choice > 10 && choice < 1);
