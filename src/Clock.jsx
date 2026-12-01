import { useEffect, useState } from "react";
function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const padZero = (numbers) => {
    return (numbers < 10 ? "0" : "") + numbers;
  };
  return (
    <div className="clock">
      <span>{`${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`}</span>
    </div>
  );
}
export default Clock;
