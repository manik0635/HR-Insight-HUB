import bcrypt from 'bcryptjs';

async function run() {
  const hash = '$2a$10$tg5HfGz6QmKhZH2tu2CkluS4sml1hxlB6tJjhU7VRbEt5dGhpHn5m';
  const plain = 'password123';
  const match = await bcrypt.compare(plain, hash);
  console.log(`Bcrypt compare results: plain="${plain}" hash="${hash}" Match=${match}`);
}

run().catch(console.error);
