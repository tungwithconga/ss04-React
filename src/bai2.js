"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let scores = [8, 7.5, 9, 6, 8.5, 7, 10, 5.5, 8, 9.5];
let total = scores.reduce((sum, score) => sum + score, 0);
let average = total / scores.length;
console.log("Điểm trung bình của 10 sinh viên là:", average);
//# sourceMappingURL=bai2.js.map