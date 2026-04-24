function checkDayTrongThang(month) {
    let thang = Number(month);
    if(thang == 1 || thang == 3 ||thang == 5 ||thang == 7 ||thang == 8 ||thang == 10 ||thang == 12) {
        console.log("Tháng có 31 ngày");
    } else if ( thang == 4 || thang == 6 ||thang == 9 ||thang == 11){
        console.log("Tháng có 30 ngày");
    } else if ( thang == 2){
        console.log("Tháng có 29 ngày");
    } else {
        console.log("Vui long` nhap thang'");
    }
}

// checkDayTrongThang(1);
// checkDayTrongThang(13);
// checkDayTrongThang("x");


function checkDayOfMonth(month) {
    // let month = 2;
    switch (month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            console.log("Tháng " + month + " có 31 ngày");
            break;
        case 2:
            console.log("Tháng 2 có 28 ngày");
            break;
        case 4:
        case 6:
        case 9:
        case 11:
            console.log("Tháng " + month + " có 30 ngày");
            break;
        default:
            console.log("Vui lòng nhập tháng từ 1-12");
            break;
        
        
    } 
}
checkDayOfMonth(1); //expect: 31
checkDayOfMonth(4); //expect: 30
checkDayOfMonth(2); //expect: 28