function danhGia(a){
    console.log("Điểm: " + a);
    let diem = a;
    // if (diem >= 5) {
    //     console.log("Điểm "+diem+" Đạt");
    // } else if(diem < 5 && diem >= 0){ // Những trường hợp khác
    //     console.log("Điểm "+ diem +" Không Đạt");
    // } else if(diem < 0){
    //     console.log("Điểm phải lớn hơn hoặc bằng 0");
    // }
    // else {
    //     console.log("Vui lòng nhập số");
    // }

    if(diem >= 0){
        if(diem >= 5){
            console.log("Điểm "+diem+" Đạt");
        }else{
            console.log("Điểm "+ diem +" Không Đạt");

        }
    }else{
        console.log("Vui lòng nhập số");
    }
}

danhGia("a");
// danhGia(5);
// danhGia(10);

// if thiếu
// if - else đủ
// if - else if - else

// Hôm nay là ngày gì
// Nhập vào vào thứ trong tuần => Nếu là thứ 2 -> thứ 6 => Hiển thị: Ngày đi làm
// Nếu nhập vào là t7 - cn=> Ngày nghỉ

//Số ngày trong tháng:
// p vào tháng => Hiển thị ra số ngày của tháng đó
// 1, 3, 5, 7, 8, 10, 12 có 31 ngày
// 4, 6, 9, 11 có 30 ngày
// 2 có 28 hoặc 29 ngày

// Toán tử 3 ngôi
let a = 5
if(a > 5){
    console.log("Đạt");
} else {
    console.log("Không Đạt");
}

if(a > 5)
    console.log("Đạt");
else
    console.log("Không Đạt");

a > 5 ?  console.log("Đạt") : console.log("Không Đạt");

// biểu thức ? đúng : sai

let result =  a > 5 ? "Đạt" : "Không Đạt";
// console.log(a > 5 ? "Đạt" : "Không Đạt");

let result1 = "";
if(a > 5)
    result1 = "Đạt";
else
    result1 = "Không Đạt"; 

console.log(result1);
