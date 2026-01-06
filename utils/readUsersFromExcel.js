// utils/readUsersFromExcel.js
const path = require('path');
const xlsx = require('xlsx');

function readUsersFromExcel() {
  const filePath = path.join(__dirname, '..', 'data', 'users.xlsx');
  const workbook = xlsx.readFile(filePath);

  const sheet = workbook.Sheets['Users'];
  if (!sheet) throw new Error('Sheet name must be "Users"');

  const rows = xlsx.utils.sheet_to_json(sheet, { defval: '' });

  return rows.map(row => ({
    name: String(row.name).trim(),
    username: String(row.username).trim(),
    password: String(row.password).trim(),
    expected: String(row.expected).trim().toLowerCase(),
    errorMessage: String(row.errorMessage).trim(),
    searchUsername: String(row.searchUsername).trim(),
  }));
}

function orderInvalidFirst(users) {
  return [...users].sort((a, b) => (a.expected === 'error' ? 0 : 1) - (b.expected === 'error' ? 0 : 1));
}

module.exports = { readUsersFromExcel, orderInvalidFirst };