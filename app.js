const login = (user) => {
 switch (user.role) {
  case "student":
   return "Welcome Student";
  default:
   return "Denied";
 }
};
module.exports = login;
function login(user) {
 if (user.role === "student") {
  return "Welcome Student";
 }
 return "Access Denied";
}
module.exports = login;
