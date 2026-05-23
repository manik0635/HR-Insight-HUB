async function run() {
  const res = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'maniktyagi79@gmail.com',
      password: 'password123',
      role: 'Employee',
      firstName: 'Manik',
      lastName: 'Tyagi',
      currentRole: 'Front-End Developer I',
      experienceYears: 1.5
    })
  });
  const data = await res.json();
  console.log('Register response:', data);
}
run().catch(console.error);
