## 型付き配列と通常の配列の乗算速度
◆ 予想
型付き配列の方は型チェックが不要のため、実行時間が速い

◆ 結果
条件:
const [N, K, M] = [100, 200, 300];
const lhsB = new Float64Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Float64Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Float64Array(N * M).fill(0.0);
速度測定結果:
arrayMultiply: 396.6622
typedArrayMultiply: 466.05179999999996
→行列の要素が大きいと型付き配列の方が遅い
lhsB,rhsBへ要素を入れる際、型チェック、変換が必要なため遅くなる？
通常の配列はV8エンジンで最適化されているため速かった？

条件:
const [N, K, M] = [10, 20, 30];
const lhsB = new Float64Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Float64Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Float64Array(N * M).fill(0.0);

速度測定結果:
arrayMultiply: 0.745599999999996
typedArrayMultiply: 0.5777000000000001
→行列の要素が小さいと型付き配列の方が速い

条件:
const [N, K, M] = [100, 200, 300];
const lhsB = new Uint32Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Uint32Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Uint32Array(N * M).fill(0.0);

速度測定結果:
arrayMultiply: 398.0404000000001
typedArrayMultiply: 687.8906000000002
→符号なし整数型への変換により、型付き配列の方が計算に時間がかかる
