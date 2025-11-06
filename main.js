// 1. R soniga eng yaqin yig‘indiga ega bo‘lgan qo‘shni elementlar
function func(arr, R) {
  let diff = Infinity, result = [];
  for (let i = 0; i < arr.length - 1; i++) {
    const sum = arr[i] + arr[i + 1];
    const curDiff = Math.abs(R - sum);
    if (curDiff < diff) {
      diff = curDiff;
      result = [arr[i], arr[i + 1]];
    }
  }
  return result;
}
console.log(func([21, 43, 11, 45, 4, 32, 54], 35));

// 2. har bir juft sonni birinchi uchragan juft songa orttirish
function addFirstEven(arr) {
  const firstEven = arr.find(x => x % 2 === 0);
  return arr.map(x => x % 2 === 0 ? x + firstEven : x);
}
console.log(addFirstEven([1, 4, 5, 2, 33, 1, 8, 22]));

// 3. har bir toq sonni oxirgi toq songa orttirish
function addLastOdd(arr) {
  const lastOdd = [...arr].reverse().find(x => x % 2 === 1);
  return arr.map(x => x % 2 === 1 ? x + lastOdd : x);
}
console.log(addLastOdd([2, 55, 2, 21, 44, 3]));

// 4. eng katta va eng kichik elementni o‘rnini almashtirish
function swapMinMax(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const minIndex = arr.indexOf(min);
  const maxIndex = arr.indexOf(max);
  [arr[minIndex], arr[maxIndex]] = [arr[maxIndex], arr[minIndex]];
  return arr;
}
console.log(swapMinMax([23, 43, 12, 56, 64]));

// 5. eng katta va eng kichik orasini 0 ga tengla (ularni o‘zgartirmasdan)
function zeroBetweenMinMax(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const minIndex = arr.indexOf(min);
  const maxIndex = arr.indexOf(max);
  const start = Math.min(minIndex, maxIndex);
  const end = Math.max(minIndex, maxIndex);
  for (let i = start + 1; i < end; i++) arr[i] = 0;
  return arr;
}
console.log(zeroBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));

// 6. arraydagi eng katta va eng kichik elementni orasini teskari tartibda chiqaring
function reverseBetweenMinMax(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const minIndex = arr.indexOf(min);
  const maxIndex = arr.indexOf(max);
  const start = Math.min(minIndex, maxIndex);
  const end = Math.max(minIndex, maxIndex);
  const middle = arr.slice(start + 1, end).reverse();
  return [...arr.slice(0, start + 1), ...middle, ...arr.slice(end)];
}
console.log(reverseBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));

// 7. n ta elementli array va k butun son berilgan, k-indexdagi elementni o‘chir
function removeNumber(arr, k) {
  return arr.filter((_, i) => i !== k);
}
console.log(removeNumber([54, 23, 65, 12], 1));

// 8. array elementlari orasida bir xil qo‘shni elementlarni o‘chir
function removeDuplicate(arr) {
  return arr.filter((v, i) => v !== arr[i - 1]);
}
console.log(removeDuplicate([12, 43, 23, 54, 12]));
console.log(removeDuplicate([12, 43, 43, 23, 54, 12, 23]));

// 9. 3 martadan kam uchragan elementlarni o‘chiruvchi dastur
function threeElements(arr) {
  return arr.filter(v => arr.filter(x => x === v).length >= 3);
}
console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

// 10. juft elementlarning indekslarini yig‘ing
function arrayIndexSum(arr) {
  return arr.reduce((sum, val, i) => val % 2 === 0 ? sum + i : sum, 0);
}
console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));
