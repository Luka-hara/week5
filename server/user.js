// Defines the shape of a User object.
// In a future week this data will come from a real database instead of
// a fixed array of objects created with this class.
class User {
  constructor(username, birthdate, age, email, password, valid) {
    this.username = username;
    this.birthdate = birthdate;
    this.age = age;
    this.email = email;
    this.password = password;
    this.valid = valid;
  }
}

module.exports = User;
