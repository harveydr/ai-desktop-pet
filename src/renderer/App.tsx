import { useEffect, useState } from 'react';
import { FloatBall } from './components/FloatBall';
import { MainWindow } from './components/MainWindow';

function App() {
  const [isFloatBall, setIsFloatBall] = useState(false);
  const [isMainWindow, setIsMainWindow] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsFloatBall(params.get('float') === 'true');
    setIsMainWindow(params.get('main') === 'true');
  }, []);

  if (isFloatBall) {
    return <FloatBall />;
  }

  if (isMainWindow) {
    return <MainWindow />;
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900">
      <div className="text-center text-white">
        <p className="text-xl mb-2">请在Electron中运行此应用</p>
        <p className="text-gray-400">使用 npm run electron:dev 启动开发模式</p>
      </div>
    </div>
  );
}

export default App;
