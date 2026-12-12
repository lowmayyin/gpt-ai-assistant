class Message {
  role;

  content;

  constructor({
    role,
    content,
  }) {
    this.role = role;
    this.content = content;
  }

  toString() {
    return this.role ? `\n${this.role}: ${this.content}` : this.content;
  }
}

export default Message;
