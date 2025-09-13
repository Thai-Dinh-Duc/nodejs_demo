
function showNameAndAge(name, age) {
  console.log(`Tên: ${name}`);
  console.log(`Tuổi: ${age}`);
}

const name = process.argv[2] || 'Người dùng';
const age = process.argv[3] || 'chưa có';

showNameAndAge(name, age);
