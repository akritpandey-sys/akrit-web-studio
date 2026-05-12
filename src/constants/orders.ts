import { Order } from '../types';

const CUSTOMERS = [
  'Rahul Sharma', 'Ananya Iyer', 'Vikram Patel', 'Sneha Reddy', 'Amitabh Gupta',
  'Priya Malhotra', 'Aditya Singh', 'Ishita Verma', 'Kabir Das', 'Meera Nair',
  'Rohan Mehta', 'Saira Khan', 'Arjun Kapoor', 'Zoya Ahmed', 'Karan Johar',
  'Deepika Padukone', 'Ranveer Singh', 'Priyanka Chopra', 'Nick Jonas', 'Virat Kohli'
];

const STATUSES: Order['status'][] = ['pending', 'in-progress', 'completed'];

export const MOCK_ORDERS: Order[] = Array.from({ length: 45 }).map((_, i) => {
  const createdAt = new Date();
  createdAt.setDate(createdAt.getDate() - (45 - i));
  
  return {
    id: `ord-${1000 + i}`,
    userId: `user-${i % 20}`,
    templateId: `temp-${i % 50}`,
    status: STATUSES[i % 3],
    requirements: `Project for ${CUSTOMERS[i % CUSTOMERS.length]}. Business requires premium AI features and high-speed performance.`,
    referenceFiles: [],
    totalPrice: [5000, 10000, 20000, 50000][i % 4],
    createdAt,
    updatedAt: new Date()
  };
});
