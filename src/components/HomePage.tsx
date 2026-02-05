import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    // 直接跳转到抽签页
    navigate('/draw/comprehensive');
  }, [navigate]);

  return null;
}
