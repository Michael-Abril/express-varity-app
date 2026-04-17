import { db } from '@varity-labs/sdk';
import type {Client, Order} from '../types';

export { db };
export const clients = () => db.collection<Client>('clients');
export const orders = () => db.collection<Order>('orders');
