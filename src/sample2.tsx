import { useState } from "react";

export default function StateCompare() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  // パターン1: 値を直接指定（1つのイベント内で同じ値が上書きされ、1しか増えない）
  const handleNormalClick = () => {
    setCount1(count1 + 1);
    setCount1(count1 + 1);
  };

  // パターン2: 関数型で指定（最新の値を引き継ぎながら計算され、2ずつ増える）
  const handleFunctionalClick = () => {
    setCount2((prev) => prev + 1);
    setCount2((prev) => prev + 1);
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* パターン1 */}
      <div>
        <button onClick={handleNormalClick}>直接指定（+1を2回）</button>
        <p>{count1}回クリックされました</p>
      </div>

      <hr />

      {/* パターン2 */}
      <div>
        <button onClick={handleFunctionalClick}>関数型（+1を2回）</button>
        <p>{count2}回クリックされました</p>
      </div>
    </div>
  );
}