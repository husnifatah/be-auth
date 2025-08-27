// In-memory storage for users (in a real application, you would use a database)
let users = [];

class User {
  constructor(id, username, email, password) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password;
  }

  // Save user to in-memory storage
  save() {
    users.push(this);
    return this;
  }

  // Find user by ID
  static findById(id) {
    return users.find(user => user.id === id);
  }

  // Find user by email
  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  // Find user by username
  static findByUsername(username) {
    return users.find(user => user.username === username);
  }

  // Get all users
  static findAll() {
    return users;
  }

  // Clear all users (useful for testing)
  static clear() {
    users = [];
  }
}

module.exports = User;