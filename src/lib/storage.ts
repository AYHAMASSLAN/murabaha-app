import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({ id: 'murabaha-session' });

export const exchangeRateCache = {
  getRate(key: string) {
    const value = storage.getString(key);
    return value ? Number(value) : null;
  },
  setRate(key: string, rate: number) {
    storage.set(key, rate.toString());
  },
};
