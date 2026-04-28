const bcrypt = require('bcryptjs');

async function testHash() {
  const passwords = ['password123', 'admin123', 'admin', 'password', '123456'];
  const hashedPassword = '$2a$10$X8mSpxF7D9pL6tY0UqB8P.YtE1H6z7H8Q5Xh8jL9Ue5n5H7Q5Y5q.';
  for (const password of passwords) {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log(`Password: ${password} | Match: ${isMatch}`);
  }
}

testHash();
