// coding implementation
document.getElementById("submit").addEventListener("click", function(event) {
    let email = document.getElementById("email").value.trim();
    let comment = document.getElementById("com").value.trim();
    let rate = document.getElementById("rate").value.trim();
    if (email === "" || comment === "" || rate === "") {
        alert("Vui lòng nhập đầy đủ Email, Comment và Rating!");
        return;
    }
    let emailPattern = /^[a-zA-Z0-9._%+-]+@gmail+\.[a-z]{2,}$/;
    if (!emailPattern.test(email)) {
        alert("Email không đúng định dạng!");
        return;
    }
    if (isNaN(rate)) {
        alert("Rating phải là số!");
        return;
    }
    alert("Gửi thành công! Cảm ơn bạn đã bình luận.");
});
// end coding implementation