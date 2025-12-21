export class CreateUserDTO {
  constructor({ username, email, phone, role }) {
    this.username = username; // SỬA: name -> username
    this.email = email;
    this.phone = phone || null;
    this.role = role || 'user';
  }
}