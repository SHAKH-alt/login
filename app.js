function login() {
  let l = "admin";
  let p = "admin";

  let login = document.getElementById("login").value;
  let parol = document.getElementById("parol").value;

  let message = (login === l && parol === p)? "Saytga xush kelibsiz!": "Login yoki parol xato!";

  document.getElementById("message").innerHTML = message;
}
