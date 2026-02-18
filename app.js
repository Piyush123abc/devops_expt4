function login(user) {
 if (user.type === "student") {
  return "Student Portal";
 }
 return "Access Blocked";
}
module.exports = login;
function login(user) {
 if (user.role === "student") {
  return "Welcome Student";
 }
 return "Access Denied";
}
module.exports = login;
