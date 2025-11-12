import firebase from 'firebase/app';
import 'firebase/database';

const firebaseConfig = {
  // Thêm cấu hình Firebase của bạn ở đây
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();

export { database };