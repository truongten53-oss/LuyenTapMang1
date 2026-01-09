let x = 0;
let array = Array();
function add_elment_to_array() {
    array[x] = document.getElementById("txtValue").value;//Lay du lieu o nhap
    alert("Element : " + array[x] + "Adden at index" + x);//Hien thi du lieu
    x++;//tang so so dau la 0 so tiep theo nhap se la 1
    document.getElementById("txtValue").value = "";//don dep o da nhap de nhap cao moi
}
function display_array() {
let e = "<hr/>"
for (let i = 0 ; i < array.length ; i ++ ) {
    e += "Element" + i + "=" + array[i] + "<br/>";
}
document.getElementById("result").innerHTML = e;
}

