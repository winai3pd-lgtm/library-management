import { useEffect, useState } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className='mb-3'>
      <h4 className='fw-bold'>
        เวลาปัจจุบัน: {time.toLocaleTimeString()}
      </h4>
    </div>
  );
}

export default Clock;