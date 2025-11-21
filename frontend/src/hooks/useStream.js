import { useEffect } from 'react';
import { initSockets, getAlertSocket, getLogSocket } from '../services/socket';
import useDashboardStore from '../store/useDashboardStore';
import { STREAM_EVENTS } from '../utils/constants';

const useStream = () => {
  const addLog = useDashboardStore((state) => state.addLog);
  const upsertAlert = useDashboardStore((state) => state.upsertAlert);

  useEffect(() => {
    const { logSocket, alertSocket } = initSockets();

    logSocket.on(STREAM_EVENTS.LOG, addLog);
    logSocket.on(STREAM_EVENTS.META, (meta) => console.info(meta.message));

    alertSocket.on(STREAM_EVENTS.ALERT, upsertAlert);
    alertSocket.on(STREAM_EVENTS.META, (meta) => console.info(meta.message));

    return () => {
      getLogSocket()?.off(STREAM_EVENTS.LOG, addLog);
      getLogSocket()?.off(STREAM_EVENTS.META);
      getAlertSocket()?.off(STREAM_EVENTS.ALERT, upsertAlert);
      getAlertSocket()?.off(STREAM_EVENTS.META);
    };
  }, [addLog, upsertAlert]);
};

export default useStream;

