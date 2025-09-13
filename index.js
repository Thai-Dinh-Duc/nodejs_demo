
function showNameAndAge(name, age) {
  console.log(`Tên: ${name}`);
  console.log(`Tuổi: ${age}`);
}

const name = process.argv[2] || 'Người dùng';
const age = process.argv[3] || 'chưa có';

showNameAndAge(name, age);

const readline = require('readline');

function showNameAndAge(name, age) {
  console.log('--------------------------------');
  console.log(`Tên: ${name}`);
  console.log(`Tuổi: ${age}`);
  console.log('--------------------------------');
}

function calculateAgeFromBirthYear(birthYear) {
  const cur = new Date().getFullYear();
  const y = Number(birthYear);
  if (Number.isNaN(y)) return null;
  return cur - y;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Nhập tên: ', name => {
  rl.question('Nhập năm sinh (ví dụ: 1999): ', birthYear => {
    const age = calculateAgeFromBirthYear(birthYear);
    if (age === null || age < 0 || age > 150) {
      console.log('Năm sinh không hợp lệ. Vui lòng thử lại.');
    } else {
      showNameAndAge(name, age);
    }
    rl.close();
  });
});